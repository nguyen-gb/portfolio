"use client";

import React, { useEffect, useMemo, useRef } from "react";
import * as THREE from "three";
import { useFrame, type ThreeEvent } from "@react-three/fiber";
import { ContactShadows, Sparkles } from "@react-three/drei";
import type { Theme } from "@/components/Providers";
import {
  createOakFloorTextures,
  createPlasterWallTextures,
  createSunbeamTexture,
  createWindowFloorGlowTexture,
} from "@/lib/roomTextures";

interface RealStudioRoomProps {
  walkTarget: { x: number; z: number };
  walkPulseKey: number;
  theme: Theme;
  onWalkTo: (x: number, z: number) => void;
}

const SKY_VERTEX_SHADER = `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

// Smooth real-time Day -> Golden Sunset -> Evening Night GLSL sky shader
const SKY_FRAGMENT_SHADER = `
  uniform float uNightMix;
  varying vec2 vUv;

  void main() {
    // 1. Daytime crisp sunlit sky
    vec3 dayTop = vec3(0.56, 0.78, 0.96);
    vec3 dayHorizon = vec3(1.0, 0.96, 0.86);
    vec3 dayCol = mix(dayHorizon, dayTop, smoothstep(0.08, 0.92, vUv.y));

    // 2. Golden sunset peak around uNightMix = 0.45
    vec3 sunsetTop = vec3(0.28, 0.34, 0.56);
    vec3 sunsetHorizon = vec3(0.98, 0.58, 0.28);
    vec3 sunsetCol = mix(sunsetHorizon, sunsetTop, smoothstep(0.05, 0.88, vUv.y));

    // 3. Evening twilight sky
    vec3 nightTop = vec3(0.09, 0.13, 0.24);
    vec3 nightHorizon = vec3(0.22, 0.30, 0.48);
    vec3 nightCol = mix(nightHorizon, nightTop, smoothstep(0.05, 0.9, vUv.y));

    float sunsetWeight = sin(clamp(uNightMix, 0.0, 1.0) * 3.14159265);
    vec3 baseSky = mix(dayCol, nightCol, smoothstep(0.12, 0.92, uNightMix));
    vec3 sky = mix(baseSky, sunsetCol, sunsetWeight * 0.82);

    // Moving solar disc arcing down as day transitions to evening
    vec2 sunPos = vec2(0.56, mix(0.76, 0.12, uNightMix));
    float dist = distance(vUv, sunPos);
    float sunGlow = exp(-dist * 5.2) * (1.0 - smoothstep(0.65, 1.0, uNightMix));
    vec3 sunTint = mix(vec3(1.0, 0.97, 0.86), vec3(1.0, 0.65, 0.30), sunsetWeight);
    sky += sunTint * sunGlow * 0.72;

    gl_FragColor = vec4(sky, 1.0);
  }
`;

const DAY_BG = new THREE.Color("#d8d4cb");
const NIGHT_BG = new THREE.Color("#1b1d24");

const DAY_WALL = new THREE.Color("#ffffff");
const NIGHT_WALL = new THREE.Color("#4a4f5c");

const DAY_FLOOR = new THREE.Color("#ffffff");
const NIGHT_FLOOR = new THREE.Color("#aa8e72");

const DAY_CEIL = new THREE.Color("#ece9e1");
const NIGHT_CEIL = new THREE.Color("#363945");

const DAY_SOFFIT = new THREE.Color("#dedad0");
const NIGHT_SOFFIT = new THREE.Color("#292c36");

const DAY_SLAT = new THREE.Color("#9c7853");
const NIGHT_SLAT = new THREE.Color("#73563f");

const DAY_SUN_COLOR = new THREE.Color("#fff3dc");
const SUNSET_SUN_COLOR = new THREE.Color("#ff9d52");
const NIGHT_SUN_COLOR = new THREE.Color("#b4cdf0");

const DAY_BEAM_COLOR = new THREE.Color("#fff5dc");
const SUNSET_BEAM_COLOR = new THREE.Color("#ffb56b");

const DAY_AMBIENT_COLOR = new THREE.Color("#faf4ea");
const NIGHT_AMBIENT_COLOR = new THREE.Color("#e6dfd4");

const DAY_COVE_COLOR = new THREE.Color("#fff7e8");
const NIGHT_COVE_COLOR = new THREE.Color("#ffdfa8");

export function RealStudioRoom({
  walkTarget,
  walkPulseKey,
  theme,
  onWalkTo,
}: RealStudioRoomProps) {
  const oakTextures = useMemo(() => createOakFloorTextures(), []);
  const plasterTextures = useMemo(() => createPlasterWallTextures(), []);
  const sunbeamTexture = useMemo(() => createSunbeamTexture(), []);
  const floorGlowTexture = useMemo(() => createWindowFloorGlowTexture(), []);

  const skyShaderMat = useMemo(
    () =>
      new THREE.ShaderMaterial({
        uniforms: { uNightMix: { value: theme === "dark" ? 1 : 0 } },
        vertexShader: SKY_VERTEX_SHADER,
        fragmentShader: SKY_FRAGMENT_SHADER,
      }),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    []
  );

  const slatMaterial = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        color: "#9c7853",
        roughness: 0.62,
        metalness: 0.04,
      }),
    []
  );

  // Fluted vertical architectural wood slat positions flanking the 5-exhibit wall
  const slatPositions = useMemo(() => {
    const left: number[] = [];
    const right: number[] = [];
    for (let i = 0; i < 14; i++) {
      left.push(-7.38 + i * 0.125);
      right.push(5.75 + i * 0.125);
    }
    return [...left, ...right];
  }, []);

  useEffect(() => {
    return () => {
      oakTextures.map.dispose();
      oakTextures.bumpMap.dispose();
      oakTextures.roughnessMap.dispose();
      plasterTextures.map.dispose();
      plasterTextures.bumpMap.dispose();
      sunbeamTexture.dispose();
      floorGlowTexture.dispose();
      skyShaderMat.dispose();
      slatMaterial.dispose();
    };
  }, [oakTextures, plasterTextures, sunbeamTexture, floorGlowTexture, skyShaderMat, slatMaterial]);

  // Continuous Day <-> Sunset <-> Night animation refs
  const nightMixRef = useRef(theme === "dark" ? 1 : 0);
  const bgColorRef = useRef<THREE.Color>(null);
  const fogRef = useRef<THREE.Fog>(null);
  const ambientRef = useRef<THREE.AmbientLight>(null);
  const hemiRef = useRef<THREE.HemisphereLight>(null);
  const sunLightRef = useRef<THREE.DirectionalLight>(null);
  const fillLightRef = useRef<THREE.DirectionalLight>(null);

  const overhead1Ref = useRef<THREE.PointLight>(null);
  const overhead2Ref = useRef<THREE.PointLight>(null);
  const overhead3Ref = useRef<THREE.PointLight>(null);

  const floorMatRef = useRef<THREE.MeshStandardMaterial>(null);
  const frontWallMatRef = useRef<THREE.MeshStandardMaterial>(null);
  const rightWallMatRef = useRef<THREE.MeshStandardMaterial>(null);
  const backWallMatRef = useRef<THREE.MeshStandardMaterial>(null);
  const leftPier1MatRef = useRef<THREE.MeshStandardMaterial>(null);
  const leftPier2MatRef = useRef<THREE.MeshStandardMaterial>(null);
  const leftHeadMatRef = useRef<THREE.MeshStandardMaterial>(null);
  const ceilMatRef = useRef<THREE.MeshStandardMaterial>(null);
  const soffitMatRef = useRef<THREE.MeshStandardMaterial>(null);
  const coveMatRef = useRef<THREE.MeshBasicMaterial>(null);

  const beam1MatRef = useRef<THREE.MeshBasicMaterial>(null);
  const beam2MatRef = useRef<THREE.MeshBasicMaterial>(null);
  const floorGlowMatRef = useRef<THREE.MeshBasicMaterial>(null);
  const dustGroupRef = useRef<THREE.Group>(null);

  // Animated floor destination click ring
  const ringRef = useRef<THREE.Mesh>(null);
  const ringMatRef = useRef<THREE.MeshBasicMaterial>(null);
  const pulseProgress = useRef(1);

  useEffect(() => {
    if (walkPulseKey > 0) {
      pulseProgress.current = 0;
    }
  }, [walkPulseKey]);

  const tmpColor = useMemo(() => new THREE.Color(), []);

  useFrame((_, delta) => {
    const dt = Math.min(delta, 0.05);

    // 1. Animate floor click destination pulse
    if (pulseProgress.current < 1) {
      pulseProgress.current = Math.min(1, pulseProgress.current + dt * 1.35);
    }
    if (ringRef.current && ringMatRef.current) {
      const p = pulseProgress.current;
      const scale = 0.55 + p * 0.9;
      ringRef.current.scale.set(scale, scale, 1);
      ringMatRef.current.opacity = (1 - p) * 0.72;
      ringRef.current.visible = p < 0.99;
    }

    // 2. Smoothly transition Day (0) <-> Sunset (0.45) <-> Night (1)
    const targetMix = theme === "dark" ? 1 : 0;
    const smooth = 1 - Math.exp(-2.6 * dt);
    nightMixRef.current = THREE.MathUtils.lerp(nightMixRef.current, targetMix, smooth);
    const m = nightMixRef.current;
    const sunsetWeight = Math.sin(m * Math.PI); // peaks at 1.0 during sunset midpoint
    const eveningLights = THREE.MathUtils.smoothstep(m, 0.32, 0.92);

    skyShaderMat.uniforms.uNightMix.value = m;

    // Background & Fog
    if (bgColorRef.current) {
      bgColorRef.current.copy(DAY_BG).lerp(NIGHT_BG, m);
    }
    if (fogRef.current) {
      fogRef.current.color.copy(DAY_BG).lerp(NIGHT_BG, m);
    }

    // Sun directional arc & color: bright daylight -> warm sunset -> soft evening
    if (sunLightRef.current) {
      sunLightRef.current.position.set(-7.6, THREE.MathUtils.lerp(5.8, 3.2, m), 3.6);
      tmpColor.copy(DAY_SUN_COLOR).lerp(NIGHT_SUN_COLOR, m).lerp(SUNSET_SUN_COLOR, sunsetWeight * 0.85);
      sunLightRef.current.color.copy(tmpColor);
      sunLightRef.current.intensity = THREE.MathUtils.lerp(1.75, 1.05, m) + sunsetWeight * 0.25;
    }

    if (fillLightRef.current) {
      fillLightRef.current.intensity = THREE.MathUtils.lerp(0.42, 0.78, m);
    }

    if (ambientRef.current) {
      ambientRef.current.color.copy(DAY_AMBIENT_COLOR).lerp(NIGHT_AMBIENT_COLOR, m);
      ambientRef.current.intensity = THREE.MathUtils.lerp(0.54, 0.82, m);
    }

    if (hemiRef.current) {
      hemiRef.current.intensity = THREE.MathUtils.lerp(0.62, 0.88, m);
    }

    // 3 Indoor Overhead Gallery Lights smoothly brighten as dusk arrives
    const overheadIntensity = eveningLights * 2.9;
    if (overhead1Ref.current) overhead1Ref.current.intensity = overheadIntensity;
    if (overhead2Ref.current) overhead2Ref.current.intensity = overheadIntensity;
    if (overhead3Ref.current) overhead3Ref.current.intensity = overheadIntensity;

    // Daytime window sunbeams & floor sunlight glow (turn golden at sunset, fade out at night)
    const beamStrength = 1 - THREE.MathUtils.smoothstep(m, 0.45, 0.92);
    tmpColor.copy(DAY_BEAM_COLOR).lerp(SUNSET_BEAM_COLOR, sunsetWeight);
    if (beam1MatRef.current) {
      beam1MatRef.current.color.copy(tmpColor);
      beam1MatRef.current.opacity = 0.22 * beamStrength;
    }
    if (beam2MatRef.current) {
      beam2MatRef.current.color.copy(tmpColor);
      beam2MatRef.current.opacity = 0.16 * beamStrength;
    }
    if (floorGlowMatRef.current) {
      floorGlowMatRef.current.color.copy(tmpColor);
      floorGlowMatRef.current.opacity = 0.34 * beamStrength;
    }
    if (dustGroupRef.current) {
      dustGroupRef.current.visible = beamStrength > 0.08;
    }

    // Architectural room material tints
    if (floorMatRef.current) {
      floorMatRef.current.color.copy(DAY_FLOOR).lerp(NIGHT_FLOOR, m);
      floorMatRef.current.roughness = THREE.MathUtils.lerp(0.44, 0.36, m);
    }
    tmpColor.copy(DAY_WALL).lerp(NIGHT_WALL, m);
    if (frontWallMatRef.current) frontWallMatRef.current.color.copy(tmpColor);
    if (rightWallMatRef.current) rightWallMatRef.current.color.copy(tmpColor);
    if (backWallMatRef.current) backWallMatRef.current.color.copy(tmpColor);
    if (leftPier1MatRef.current) leftPier1MatRef.current.color.copy(tmpColor);
    if (leftPier2MatRef.current) leftPier2MatRef.current.color.copy(tmpColor);
    if (leftHeadMatRef.current) leftHeadMatRef.current.color.copy(tmpColor);

    if (ceilMatRef.current) ceilMatRef.current.color.copy(DAY_CEIL).lerp(NIGHT_CEIL, m);
    if (soffitMatRef.current) soffitMatRef.current.color.copy(DAY_SOFFIT).lerp(NIGHT_SOFFIT, m);
    slatMaterial.color.copy(DAY_SLAT).lerp(NIGHT_SLAT, m);
    if (coveMatRef.current) coveMatRef.current.color.copy(DAY_COVE_COLOR).lerp(NIGHT_COVE_COLOR, m);
  });

  const handleFloorClick = (e: ThreeEvent<MouseEvent>) => {
    if (e.delta > 6) return;
    e.stopPropagation();
    const clampedX = THREE.MathUtils.clamp(e.point.x, -5.2, 5.2);
    const clampedZ = THREE.MathUtils.clamp(e.point.z, 1.85, 4.35);
    onWalkTo(clampedX, clampedZ);
  };

  return (
    <group>
      <color ref={bgColorRef} attach="background" args={["#d8d4cb"]} />
      <fog ref={fogRef} attach="fog" args={["#d8d4cb", 16, 32]} />

      {/* Natural Studio + Evening Museum Lighting */}
      <ambientLight ref={ambientRef} intensity={0.54} color="#faf4ea" />
      <hemisphereLight ref={hemiRef} args={["#fffaf2", "#9e8870", 0.62]} />

      {/* Moving Solar Directional Light entering from left window */}
      <directionalLight
        ref={sunLightRef}
        position={[-7.6, 5.8, 3.6]}
        intensity={1.75}
        color="#fff3dc"
        castShadow
        shadow-mapSize={[1024, 1024]}
        shadow-bias={-0.0004}
        shadow-camera-near={1}
        shadow-camera-far={24}
        shadow-camera-left={-9}
        shadow-camera-right={9}
        shadow-camera-top={6}
        shadow-camera-bottom={-4}
      />

      {/* Soft opposing fill */}
      <directionalLight ref={fillLightRef} position={[3, 4.2, 5]} intensity={0.42} color="#dce8fa" />

      {/* 3 Warm Overhead Gallery Lights (dim smoothly up at dusk/night) */}
      <pointLight ref={overhead1Ref} position={[-4.4, 3.65, 2.2]} intensity={0} distance={11} color="#ffe4be" />
      <pointLight ref={overhead2Ref} position={[0, 3.65, 2.2]} intensity={0} distance={11} color="#ffe4be" />
      <pointLight ref={overhead3Ref} position={[4.4, 3.65, 2.2]} intensity={0} distance={11} color="#ffe4be" />

      {/* ================= WALKABLE EUROPEAN OAK FLOOR ================= */}
      <mesh
        rotation={[-Math.PI / 2, 0, 0]}
        position={[0, 0, 6.1]}
        receiveShadow
        onClick={handleFloorClick}
        onPointerOver={() => {
          document.body.style.cursor = "pointer";
        }}
        onPointerOut={() => {
          document.body.style.cursor = "auto";
        }}
      >
        <planeGeometry args={[16.4, 13.0]} />
        <meshStandardMaterial
          ref={floorMatRef}
          map={oakTextures.map}
          bumpMap={oakTextures.bumpMap}
          bumpScale={0.014}
          roughnessMap={oakTextures.roughnessMap}
          color="#ffffff"
          roughness={0.44}
          metalness={0.04}
        />
      </mesh>

      {/* Soft Contact Shadows */}
      <ContactShadows
        position={[0, 0.004, 3.2]}
        opacity={0.46}
        scale={18}
        blur={2.2}
        far={3.5}
        resolution={512}
        color="#241a10"
      />

      {/* Realistic 3-Pane Sunlit Window Projection across Oak Floor */}
      <mesh rotation={[-Math.PI / 2, 0, -0.18]} position={[-3.3, 0.005, 3.05]}>
        <planeGeometry args={[5.4, 4.1]} />
        <meshBasicMaterial
          ref={floorGlowMatRef}
          map={floorGlowTexture}
          color="#fff5dc"
          transparent
          opacity={0.34}
          depthWrite={false}
          blending={THREE.AdditiveBlending}
        />
      </mesh>

      {/* Soft Angled Volumetric Sunbeam Shafts streaming from the Left Window */}
      <mesh position={[-5.1, 2.05, 2.1]} rotation={[0.18, 0.25, -0.68]}>
        <planeGeometry args={[4.6, 5.2]} />
        <meshBasicMaterial
          ref={beam1MatRef}
          map={sunbeamTexture}
          color="#fff5dc"
          transparent
          opacity={0.22}
          side={THREE.DoubleSide}
          depthWrite={false}
          blending={THREE.AdditiveBlending}
        />
      </mesh>
      <mesh position={[-4.6, 1.85, 3.7]} rotation={[0.12, 0.35, -0.65]}>
        <planeGeometry args={[4.2, 4.8]} />
        <meshBasicMaterial
          ref={beam2MatRef}
          map={sunbeamTexture}
          color="#fff5dc"
          transparent
          opacity={0.16}
          side={THREE.DoubleSide}
          depthWrite={false}
          blending={THREE.AdditiveBlending}
        />
      </mesh>

      {/* Subtle Floating Dust Motes in Daytime Sunbeams */}
      <group ref={dustGroupRef}>
        <Sparkles
          count={28}
          scale={[4.5, 2.6, 3.8]}
          position={[-4.8, 1.75, 2.8]}
          size={1.2}
          speed={0.15}
          opacity={0.32}
          color="#fff2d2"
        />
      </group>

      {/* Click-to-Walk Destination Ring Marker */}
      <mesh
        ref={ringRef}
        rotation={[-Math.PI / 2, 0, 0]}
        position={[walkTarget.x, 0.012, walkTarget.z]}
        visible={false}
      >
        <ringGeometry args={[0.18, 0.25, 32]} />
        <meshBasicMaterial
          ref={ringMatRef}
          color="#c84b31"
          transparent
          opacity={0}
          depthWrite={false}
        />
      </mesh>

      {/* ================= 4 ARCHITECTURAL ROOM WALLS & CEILING ================= */}
      {/* 1. Front Venetian Plaster Exhibition Wall */}
      <mesh position={[0, 2.25, -0.25]} receiveShadow>
        <boxGeometry args={[16.2, 4.5, 0.36]} />
        <meshStandardMaterial
          ref={frontWallMatRef}
          map={plasterTextures.map}
          bumpMap={plasterTextures.bumpMap}
          bumpScale={0.01}
          color="#ffffff"
          roughness={0.86}
        />
      </mesh>

      {/* Symmetrical Luxury Fluted Vertical Wood Slats */}
      {slatPositions.map((sx) => (
        <mesh key={sx} position={[sx, 2.2, -0.04]} castShadow receiveShadow material={slatMaterial}>
          <boxGeometry args={[0.055, 4.28, 0.06]} />
        </mesh>
      ))}

      {/* Recessed Shadow-Gap Baseboard Skirting */}
      <mesh position={[0, 0.05, -0.055]} receiveShadow>
        <boxGeometry args={[15.9, 0.1, 0.04]} />
        <meshStandardMaterial color="#211e1b" roughness={0.7} />
      </mesh>

      {/* 2. Left Architectural Daylight Window Wall (x = -7.65) */}
      <mesh
        position={[-8.15, 2.25, 3.8]}
        rotation={[0, Math.PI / 2, 0]}
        material={skyShaderMat}
      >
        <planeGeometry args={[9.2, 4.5]} />
      </mesh>

      <mesh position={[-7.65, 2.25, 0.32]} receiveShadow>
        <boxGeometry args={[0.3, 4.5, 1.1]} />
        <meshStandardMaterial ref={leftPier1MatRef} map={plasterTextures.map} roughness={0.88} />
      </mesh>
      <mesh position={[-7.65, 2.25, 8.9]} receiveShadow>
        <boxGeometry args={[0.3, 4.5, 6.6]} />
        <meshStandardMaterial ref={leftPier2MatRef} map={plasterTextures.map} roughness={0.88} />
      </mesh>
      <mesh position={[-7.65, 4.18, 3.25]}>
        <boxGeometry args={[0.3, 0.65, 5.2]} />
        <meshStandardMaterial ref={leftHeadMatRef} map={plasterTextures.map} roughness={0.88} />
      </mesh>
      <mesh position={[-7.65, 0.12, 3.25]}>
        <boxGeometry args={[0.32, 0.24, 5.2]} />
        <meshStandardMaterial color="#211e1b" roughness={0.65} />
      </mesh>

      {/* Slender Dark-Bronze Window Mullions */}
      {[0.95, 2.48, 4.02, 5.55].map((mz) => (
        <mesh key={mz} position={[-7.62, 2.1, mz]}>
          <boxGeometry args={[0.06, 3.65, 0.05]} />
          <meshStandardMaterial color="#23201d" roughness={0.45} metalness={0.55} />
        </mesh>
      ))}
      <mesh position={[-7.64, 2.1, 3.25]} rotation={[0, Math.PI / 2, 0]}>
        <planeGeometry args={[4.6, 3.58]} />
        <meshPhysicalMaterial
          color="#ffffff"
          transparent
          opacity={0.09}
          roughness={0.05}
          metalness={0.1}
        />
      </mesh>

      {/* 3. Right Plaster Wall (x = +7.85) */}
      <mesh position={[7.85, 2.25, 6.1]} rotation={[0, -Math.PI / 2, 0]} receiveShadow>
        <planeGeometry args={[13.0, 4.5]} />
        <meshStandardMaterial
          ref={rightWallMatRef}
          map={plasterTextures.map}
          bumpMap={plasterTextures.bumpMap}
          bumpScale={0.01}
          roughness={0.88}
        />
      </mesh>
      <mesh position={[7.79, 0.05, 6.1]}>
        <boxGeometry args={[0.04, 0.1, 12.6]} />
        <meshStandardMaterial color="#211e1b" roughness={0.7} />
      </mesh>

      {/* 4. Back Wall Enclosure (z = 12.4) */}
      <mesh position={[0, 2.25, 12.4]} rotation={[0, Math.PI, 0]} receiveShadow>
        <planeGeometry args={[16.2, 4.5]} />
        <meshStandardMaterial ref={backWallMatRef} map={plasterTextures.map} roughness={0.88} />
      </mesh>

      {/* 5. Coffered Architectural Ceiling (y = 4.42) + Linear Cove LED Wash */}
      <mesh position={[0, 4.42, 6.1]} rotation={[Math.PI / 2, 0, 0]}>
        <planeGeometry args={[16.2, 13.0]} />
        <meshStandardMaterial ref={ceilMatRef} color="#ece9e1" roughness={0.9} />
      </mesh>
      <mesh position={[0, 4.38, 0.35]}>
        <boxGeometry args={[14.8, 0.04, 0.6]} />
        <meshStandardMaterial ref={soffitMatRef} color="#dedad0" roughness={0.9} />
      </mesh>
      <mesh position={[0, 4.355, 0.08]}>
        <boxGeometry args={[11.6, 0.015, 0.03]} />
        <meshBasicMaterial ref={coveMatRef} color="#fff7e8" />
      </mesh>
    </group>
  );
}
