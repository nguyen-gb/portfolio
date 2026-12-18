"use client";

import React, { useEffect, useMemo, useRef, type MutableRefObject } from "react";
import * as THREE from "three";
import { useFrame } from "@react-three/fiber";
import { EXHIBITS, type ExhibitId } from "@/data/portfolio";
import type { Theme } from "@/components/Providers";

export interface VisitorPose {
  x: number;
  z: number;
  yaw: number;
}

interface GalleryVisitorProps {
  walkTarget: { x: number; z: number };
  activeExhibitId: ExhibitId;
  hoveredExhibitId: ExhibitId | null;
  theme: Theme;
  visitorPosRef: MutableRefObject<VisitorPose>;
  zoomRef: MutableRefObject<number>;
}

function normalizeAngle(angle: number): number {
  let a = angle;
  while (a > Math.PI) a -= Math.PI * 2;
  while (a < -Math.PI) a += Math.PI * 2;
  return a;
}

const DAY_COAT = new THREE.Color("#2b2e35");
const NIGHT_COAT = new THREE.Color("#3c414d");

export function GalleryVisitor({
  walkTarget,
  activeExhibitId,
  hoveredExhibitId,
  theme,
  visitorPosRef,
  zoomRef,
}: GalleryVisitorProps) {
  const rootRef = useRef<THREE.Group>(null);
  const bodyRef = useRef<THREE.Group>(null);
  const torsoTwistRef = useRef<THREE.Group>(null);
  const headRef = useRef<THREE.Group>(null);

  const leftHipRef = useRef<THREE.Group>(null);
  const leftKneeRef = useRef<THREE.Group>(null);
  const rightHipRef = useRef<THREE.Group>(null);
  const rightKneeRef = useRef<THREE.Group>(null);

  const leftShoulderRef = useRef<THREE.Group>(null);
  const leftElbowRef = useRef<THREE.Group>(null);
  const rightShoulderRef = useRef<THREE.Group>(null);
  const rightElbowRef = useRef<THREE.Group>(null);

  // Tailored architectural blazer/overcoat silhouette (scaled elliptically on X/Z for natural human torso depth)
  const coatGeo = useMemo(() => {
    const pts = [
      new THREE.Vector2(0.0, 0.0),
      new THREE.Vector2(0.155, 0.0),
      new THREE.Vector2(0.145, 0.24),
      new THREE.Vector2(0.172, 0.5),
      new THREE.Vector2(0.145, 0.57),
      new THREE.Vector2(0.072, 0.6),
      new THREE.Vector2(0.0, 0.6),
    ];
    return new THREE.LatheGeometry(pts, 32);
  }, []);

  useEffect(() => {
    return () => {
      coatGeo.dispose();
    };
  }, [coatGeo]);

  const materials = useMemo(() => {
    const jacket = new THREE.MeshStandardMaterial({
      color: "#2b2e35",
      roughness: 0.72,
      metalness: 0.05,
      transparent: true,
      opacity: 1,
    });
    const shirt = new THREE.MeshStandardMaterial({
      color: "#ece8df",
      roughness: 0.85,
      metalness: 0.02,
      transparent: true,
      opacity: 1,
    });
    const trousers = new THREE.MeshStandardMaterial({
      color: "#1b1d22",
      roughness: 0.82,
      metalness: 0.04,
      transparent: true,
      opacity: 1,
    });
    const shoes = new THREE.MeshStandardMaterial({
      color: "#241d18",
      roughness: 0.55,
      metalness: 0.08,
      transparent: true,
      opacity: 1,
    });
    const sole = new THREE.MeshStandardMaterial({
      color: "#d8d3c8",
      roughness: 0.75,
      transparent: true,
      opacity: 1,
    });
    const skin = new THREE.MeshStandardMaterial({
      color: "#d8b499",
      roughness: 0.58,
      metalness: 0.02,
      transparent: true,
      opacity: 1,
    });
    const hair = new THREE.MeshStandardMaterial({
      color: "#191716",
      roughness: 0.78,
      metalness: 0.04,
      transparent: true,
      opacity: 1,
    });
    return { jacket, shirt, trousers, shoes, sole, skin, hair };
  }, []);

  const walkPhase = useRef(0);
  const currentOpacity = useRef(1);
  const nightMix = useRef(theme === "dark" ? 1 : 0);

  const activeExhibit = EXHIBITS.find((e) => e.id === activeExhibitId) ?? EXHIBITS[0];
  const lookTargetExhibit =
    EXHIBITS.find((e) => e.id === (hoveredExhibitId ?? activeExhibitId)) ?? activeExhibit;

  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.05);
    const t = state.clock.elapsedTime;
    const pose = visitorPosRef.current;

    // Smooth jacket tone transition across Day <-> Night
    nightMix.current = THREE.MathUtils.lerp(
      nightMix.current,
      theme === "dark" ? 1 : 0,
      1 - Math.exp(-2.6 * dt)
    );
    materials.jacket.color.copy(DAY_COAT).lerp(NIGHT_COAT, nightMix.current);

    // 1. Smooth click-to-walk planar kinematics
    const dx = walkTarget.x - pose.x;
    const dz = walkTarget.z - pose.z;
    const dist = Math.hypot(dx, dz);
    const isMoving = dist > 0.04;

    if (isMoving) {
      const speed = THREE.MathUtils.clamp(dist * 2.8, 1.35, 2.65);
      const step = Math.min(dist, speed * dt);
      pose.x += (dx / dist) * step;
      pose.z += (dz / dist) * step;

      const targetWalkYaw = Math.atan2(dx, dz);
      const yawDiff = normalizeAngle(targetWalkYaw - pose.yaw);
      pose.yaw = normalizeAngle(pose.yaw + yawDiff * (1 - Math.exp(-9 * dt)));

      walkPhase.current += dt * 9.5;
    } else {
      pose.x = walkTarget.x;
      pose.z = walkTarget.z;
      const wallYaw = Math.PI;
      const yawDiff = normalizeAngle(wallYaw - pose.yaw);
      pose.yaw = normalizeAngle(pose.yaw + yawDiff * (1 - Math.exp(-6.5 * dt)));
    }

    // 2. Natural human gait + counter-twist torso motion
    const strideLeft = isMoving ? Math.sin(walkPhase.current) * 0.42 : 0;
    const strideRight = isMoving ? -Math.sin(walkPhase.current) * 0.42 : 0;
    const kneeLeft = isMoving ? Math.max(0, -Math.sin(walkPhase.current)) * 0.38 : 0.025;
    const kneeRight = isMoving ? Math.max(0, Math.sin(walkPhase.current)) * 0.38 : 0.025;

    const armLeft = isMoving ? -Math.sin(walkPhase.current) * 0.28 : 0.03;
    const armRight = isMoving ? Math.sin(walkPhase.current) * 0.28 : 0.03;
    const elbowBend = isMoving ? -0.26 : -0.15;
    const torsoTwist = isMoving ? Math.sin(walkPhase.current) * 0.055 : 0;

    const bob = isMoving ? Math.abs(Math.sin(walkPhase.current)) * 0.028 : Math.sin(t * 1.6) * 0.004;

    if (rootRef.current) {
      rootRef.current.position.set(pose.x, 0, pose.z);
      rootRef.current.rotation.y = pose.yaw;
    }

    if (bodyRef.current) {
      bodyRef.current.position.y = bob;
      bodyRef.current.rotation.x = isMoving ? 0.035 : 0;
    }

    const limbLerp = 1 - Math.exp(-12 * dt);
    if (torsoTwistRef.current) {
      torsoTwistRef.current.rotation.y = THREE.MathUtils.lerp(
        torsoTwistRef.current.rotation.y,
        torsoTwist,
        limbLerp
      );
    }

    if (leftHipRef.current && rightHipRef.current && leftKneeRef.current && rightKneeRef.current) {
      leftHipRef.current.rotation.x = THREE.MathUtils.lerp(leftHipRef.current.rotation.x, strideLeft, limbLerp);
      rightHipRef.current.rotation.x = THREE.MathUtils.lerp(rightHipRef.current.rotation.x, strideRight, limbLerp);
      leftKneeRef.current.rotation.x = THREE.MathUtils.lerp(leftKneeRef.current.rotation.x, kneeLeft, limbLerp);
      rightKneeRef.current.rotation.x = THREE.MathUtils.lerp(rightKneeRef.current.rotation.x, kneeRight, limbLerp);
    }

    if (
      leftShoulderRef.current &&
      rightShoulderRef.current &&
      leftElbowRef.current &&
      rightElbowRef.current
    ) {
      leftShoulderRef.current.rotation.x = THREE.MathUtils.lerp(
        leftShoulderRef.current.rotation.x,
        armLeft,
        limbLerp
      );
      rightShoulderRef.current.rotation.x = THREE.MathUtils.lerp(
        rightShoulderRef.current.rotation.x,
        armRight,
        limbLerp
      );
      leftElbowRef.current.rotation.x = THREE.MathUtils.lerp(
        leftElbowRef.current.rotation.x,
        elbowBend,
        limbLerp
      );
      rightElbowRef.current.rotation.x = THREE.MathUtils.lerp(
        rightElbowRef.current.rotation.x,
        elbowBend,
        limbLerp
      );
    }

    // 3. Natural head glance toward hovered/active wall exhibit when standing
    if (headRef.current) {
      let targetHeadYaw = 0;
      if (!isMoving) {
        const exDx = lookTargetExhibit.x - pose.x;
        targetHeadYaw = THREE.MathUtils.clamp(-exDx * 0.16, -0.5, 0.5);
      }
      const targetHeadPitch = isMoving ? 0.02 : -0.06 + Math.sin(t * 0.9) * 0.012;
      headRef.current.rotation.y = THREE.MathUtils.lerp(
        headRef.current.rotation.y,
        targetHeadYaw,
        1 - Math.exp(-6 * dt)
      );
      headRef.current.rotation.x = THREE.MathUtils.lerp(
        headRef.current.rotation.x,
        targetHeadPitch,
        1 - Math.exp(-6 * dt)
      );
    }

    // 4. Seamless zoom fade as camera enters 1st-Person POV (zoom >= 0.78)
    const zoom = zoomRef.current;
    const targetOpacity = THREE.MathUtils.clamp((0.76 - zoom) / 0.18, 0, 1);
    currentOpacity.current = THREE.MathUtils.lerp(
      currentOpacity.current,
      targetOpacity,
      1 - Math.exp(-12 * dt)
    );

    Object.values(materials).forEach((mat) => {
      mat.opacity = currentOpacity.current;
      mat.depthWrite = currentOpacity.current > 0.75;
    });

    if (rootRef.current) {
      rootRef.current.visible = currentOpacity.current > 0.02;
    }
  });

  return (
    <group ref={rootRef} position={[0, 0, 2.65]} rotation={[0, Math.PI, 0]}>
      <group ref={bodyRef}>
        {/* Left Tapered Trouser Leg + Low-Profile Derby/Sneaker */}
        <group ref={leftHipRef} position={[-0.086, 0.84, 0]}>
          <mesh material={materials.trousers}>
            <sphereGeometry args={[0.056, 14, 14]} />
          </mesh>
          <mesh position={[0, -0.2, 0]} castShadow material={materials.trousers}>
            <capsuleGeometry args={[0.054, 0.34, 10, 16]} />
          </mesh>
          <group ref={leftKneeRef} position={[0, -0.4, 0]}>
            <mesh material={materials.trousers}>
              <sphereGeometry args={[0.05, 14, 14]} />
            </mesh>
            <mesh position={[0, -0.19, 0]} castShadow material={materials.trousers}>
              <capsuleGeometry args={[0.044, 0.34, 10, 16]} />
            </mesh>
            <mesh
              position={[0, -0.395, 0.042]}
              rotation={[Math.PI / 2, 0, 0]}
              scale={[1, 1, 0.75]}
              castShadow
              material={materials.shoes}
            >
              <capsuleGeometry args={[0.042, 0.13, 8, 14]} />
            </mesh>
            <mesh position={[0, -0.422, 0.042]} material={materials.sole}>
              <boxGeometry args={[0.072, 0.015, 0.18]} />
            </mesh>
          </group>
        </group>

        {/* Right Tapered Trouser Leg */}
        <group ref={rightHipRef} position={[0.086, 0.84, 0]}>
          <mesh material={materials.trousers}>
            <sphereGeometry args={[0.056, 14, 14]} />
          </mesh>
          <mesh position={[0, -0.2, 0]} castShadow material={materials.trousers}>
            <capsuleGeometry args={[0.054, 0.34, 10, 16]} />
          </mesh>
          <group ref={rightKneeRef} position={[0, -0.4, 0]}>
            <mesh material={materials.trousers}>
              <sphereGeometry args={[0.05, 14, 14]} />
            </mesh>
            <mesh position={[0, -0.19, 0]} castShadow material={materials.trousers}>
              <capsuleGeometry args={[0.044, 0.34, 10, 16]} />
            </mesh>
            <mesh
              position={[0, -0.395, 0.042]}
              rotation={[Math.PI / 2, 0, 0]}
              scale={[1, 1, 0.75]}
              castShadow
              material={materials.shoes}
            >
              <capsuleGeometry args={[0.042, 0.13, 8, 14]} />
            </mesh>
            <mesh position={[0, -0.422, 0.042]} material={materials.sole}>
              <boxGeometry args={[0.072, 0.015, 0.18]} />
            </mesh>
          </group>
        </group>

        {/* Upper Body Group (counter-twists smoothly while walking) */}
        <group ref={torsoTwistRef}>
          {/* Anatomically Proportioned Elliptical Tailored Coat */}
          <mesh
            geometry={coatGeo}
            position={[0, 0.79, 0]}
            scale={[1.18, 1, 0.68]}
            castShadow
            material={materials.jacket}
          />

          {/* Natural Sloped Shoulder Yoke & Crisp Inner Knit Collar */}
          <mesh
            position={[0, 1.32, 0]}
            scale={[1, 0.75, 0.72]}
            castShadow
            material={materials.jacket}
          >
            <capsuleGeometry args={[0.088, 0.21, 10, 16]} />
          </mesh>
          <mesh position={[0, 1.385, 0]} castShadow material={materials.shirt}>
            <cylinderGeometry args={[0.056, 0.068, 0.06, 16]} />
          </mesh>

          {/* Left Natural Arm (blended inside shoulder slope) */}
          <group ref={leftShoulderRef} position={[-0.175, 1.32, 0]}>
            <mesh scale={[0.9, 1, 0.85]} material={materials.jacket}>
              <sphereGeometry args={[0.046, 14, 14]} />
            </mesh>
            <mesh
              position={[-0.012, -0.13, 0]}
              rotation={[0, 0, -0.05]}
              castShadow
              material={materials.jacket}
            >
              <capsuleGeometry args={[0.043, 0.22, 10, 14]} />
            </mesh>
            <group ref={leftElbowRef} position={[-0.022, -0.26, 0]}>
              <mesh material={materials.jacket}>
                <sphereGeometry args={[0.04, 12, 12]} />
              </mesh>
              <mesh position={[0, -0.125, 0]} castShadow material={materials.jacket}>
                <capsuleGeometry args={[0.036, 0.21, 10, 14]} />
              </mesh>
              <mesh position={[0, -0.265, 0.01]} scale={[0.85, 1.15, 0.75]} material={materials.skin}>
                <sphereGeometry args={[0.034, 12, 12]} />
              </mesh>
            </group>
          </group>

          {/* Right Natural Arm */}
          <group ref={rightShoulderRef} position={[0.175, 1.32, 0]}>
            <mesh scale={[0.9, 1, 0.85]} material={materials.jacket}>
              <sphereGeometry args={[0.046, 14, 14]} />
            </mesh>
            <mesh
              position={[0.012, -0.13, 0]}
              rotation={[0, 0, 0.05]}
              castShadow
              material={materials.jacket}
            >
              <capsuleGeometry args={[0.043, 0.22, 10, 14]} />
            </mesh>
            <group ref={rightElbowRef} position={[0.022, -0.26, 0]}>
              <mesh material={materials.jacket}>
                <sphereGeometry args={[0.04, 12, 12]} />
              </mesh>
              <mesh position={[0, -0.125, 0]} castShadow material={materials.jacket}>
                <capsuleGeometry args={[0.036, 0.21, 10, 14]} />
              </mesh>
              <mesh position={[0, -0.265, 0.01]} scale={[0.85, 1.15, 0.75]} material={materials.skin}>
                <sphereGeometry args={[0.034, 12, 12]} />
              </mesh>
            </group>
          </group>

          {/* Neck, Oval Human Head & Layered Modern Hairstyle */}
          <group ref={headRef} position={[0, 1.42, 0]}>
            <mesh position={[0, 0.02, 0]} material={materials.skin}>
              <cylinderGeometry args={[0.038, 0.045, 0.095, 16]} />
            </mesh>
            {/* Oval Cranium */}
            <mesh position={[0, 0.145, 0.006]} scale={[0.92, 1.08, 0.98]} castShadow material={materials.skin}>
              <sphereGeometry args={[0.098, 24, 24]} />
            </mesh>
            {/* Subtle Jawline */}
            <mesh position={[0, 0.092, 0.028]} scale={[0.86, 0.92, 0.95]} castShadow material={materials.skin}>
              <sphereGeometry args={[0.068, 18, 18]} />
            </mesh>
            {/* Subtle Left & Right Ears */}
            <mesh position={[-0.088, 0.135, 0]} scale={[0.5, 1, 0.7]} material={materials.skin}>
              <sphereGeometry args={[0.02, 10, 10]} />
            </mesh>
            <mesh position={[0.088, 0.135, 0]} scale={[0.5, 1, 0.7]} material={materials.skin}>
              <sphereGeometry args={[0.02, 10, 10]} />
            </mesh>
            {/* Layered Modern Hair Volume (Crown + Tapered Back Fade) */}
            <mesh position={[0, 0.195, 0.008]} scale={[0.96, 0.78, 1.04]} castShadow material={materials.hair}>
              <sphereGeometry args={[0.102, 24, 24, 0, Math.PI * 2, 0, Math.PI * 0.56]} />
            </mesh>
            <mesh position={[0, 0.145, -0.028]} scale={[0.9, 1.02, 0.85]} castShadow material={materials.hair}>
              <sphereGeometry args={[0.092, 20, 20]} />
            </mesh>
          </group>
        </group>
      </group>
    </group>
  );
}
