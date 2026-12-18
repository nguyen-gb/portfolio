"use client";

import React, { useEffect, useMemo, useRef } from "react";
import * as THREE from "three";
import { useFrame } from "@react-three/fiber";
import { EXHIBITS, type ExhibitId, type Locale } from "@/data/portfolio";
import type { Theme } from "@/components/Providers";
import { createExhibitTexture } from "@/lib/exhibitTextures";

interface ExhibitionWallProps {
  activeExhibitId: ExhibitId;
  hoveredExhibitId: ExhibitId | null;
  locale: Locale;
  theme: Theme;
  onSelectExhibit: (id: ExhibitId) => void;
  onHoverExhibit: (id: ExhibitId | null) => void;
}

function createWallWashTexture(): THREE.CanvasTexture {
  const canvas = document.createElement("canvas");
  canvas.width = 256;
  canvas.height = 512;
  const ctx = canvas.getContext("2d")!;

  const grad = ctx.createRadialGradient(128, 120, 12, 128, 230, 210);
  grad.addColorStop(0, "rgba(255, 242, 210, 0.58)");
  grad.addColorStop(0.45, "rgba(255, 236, 198, 0.2)");
  grad.addColorStop(1, "rgba(255, 236, 198, 0)");

  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 256, 512);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.needsUpdate = true;
  return tex;
}

function ExhibitFrame({
  exhibitId,
  x,
  locale,
  theme,
  isActive,
  isHovered,
  washTexture,
  onSelect,
  onHover,
}: {
  exhibitId: ExhibitId;
  x: number;
  locale: Locale;
  theme: Theme;
  isActive: boolean;
  isHovered: boolean;
  washTexture: THREE.CanvasTexture;
  onSelect: () => void;
  onHover: (hovered: boolean) => void;
}) {
  const isDark = theme === "dark";

  const texture = useMemo(
    () => createExhibitTexture(exhibitId, locale, theme, isActive),
    [exhibitId, locale, theme, isActive]
  );

  useEffect(() => {
    return () => {
      texture.dispose();
    };
  }, [texture]);

  const washMatRef = useRef<THREE.MeshBasicMaterial>(null);
  const trimMatRef = useRef<THREE.MeshStandardMaterial>(null);

  useFrame((_, delta) => {
    const dt = Math.min(delta, 0.05);
    const smooth = 1 - Math.exp(-8 * dt);
    if (washMatRef.current) {
      const base = isDark ? 0.35 : 0.22;
      const targetOpacity = isActive ? (isDark ? 0.95 : 0.85) : isHovered ? 0.6 : base;
      washMatRef.current.opacity = THREE.MathUtils.lerp(
        washMatRef.current.opacity,
        targetOpacity,
        smooth
      );
    }
    if (trimMatRef.current) {
      const targetEmissive = isActive ? 0.32 : isHovered ? 0.16 : 0.02;
      trimMatRef.current.emissiveIntensity = THREE.MathUtils.lerp(
        trimMatRef.current.emissiveIntensity,
        targetEmissive,
        smooth
      );
    }
  });

  return (
    <group position={[x, 2.02, -0.04]}>
      {/* Soft radial wall-wash glow behind & above frame */}
      <mesh position={[0, 0.38, -0.018]}>
        <planeGeometry args={[2.35, 3.6]} />
        <meshBasicMaterial
          ref={washMatRef}
          map={washTexture}
          transparent
          opacity={0.35}
          depthWrite={false}
          blending={THREE.AdditiveBlending}
        />
      </mesh>

      {/* Flush Recessed Ceiling Downlight Emitter */}
      <mesh position={[0, 2.34, 0.44]} rotation={[Math.PI / 2, 0, 0]}>
        <circleGeometry args={[0.06, 20]} />
        <meshBasicMaterial color="#fff4dc" />
      </mesh>

      {/* Slender Brushed-Brass Gallery Picture Light mounted above the frame */}
      <group position={[0, 1.38, 0.16]}>
        {/* Two minimal wall-mounted brass arms */}
        <mesh position={[-0.36, -0.02, -0.08]} rotation={[0.18, 0, 0]}>
          <cylinderGeometry args={[0.009, 0.009, 0.22, 8]} />
          <meshStandardMaterial color="#b89b6a" roughness={0.32} metalness={0.78} />
        </mesh>
        <mesh position={[0.36, -0.02, -0.08]} rotation={[0.18, 0, 0]}>
          <cylinderGeometry args={[0.009, 0.009, 0.22, 8]} />
          <meshStandardMaterial color="#b89b6a" roughness={0.32} metalness={0.78} />
        </mesh>
        {/* Horizontal cylindrical brass light bar */}
        <mesh position={[0, 0.02, 0.04]} rotation={[0, 0, Math.PI / 2]} castShadow>
          <cylinderGeometry args={[0.018, 0.018, 0.94, 16]} />
          <meshStandardMaterial color="#b89b6a" roughness={0.3} metalness={0.82} />
        </mesh>
        {/* Warm downward LED diffuser strip */}
        <mesh position={[0, 0.004, 0.035]} rotation={[Math.PI / 2, 0, 0]}>
          <planeGeometry args={[0.88, 0.018]} />
          <meshBasicMaterial color="#ffebc4" />
        </mesh>
      </group>

      {/* Outer Dark Walnut / Ebony Frame */}
      <mesh position={[0, 0, 0.01]} castShadow receiveShadow>
        <boxGeometry args={[1.94, 2.52, 0.08]} />
        <meshStandardMaterial
          color={isDark ? "#1a1816" : "#3a281b"}
          roughness={0.5}
          metalness={0.08}
        />
      </mesh>

      {/* Recessed Passe-Partout Mat Bevel */}
      <mesh position={[0, 0, 0.034]}>
        <boxGeometry args={[1.83, 2.41, 0.04]} />
        <meshStandardMaterial
          ref={trimMatRef}
          color={isActive ? (isDark ? "#e06a4e" : "#c84b31") : isDark ? "#6f624d" : "#a38d6d"}
          emissive={isActive ? "#c84b31" : "#ffffff"}
          emissiveIntensity={0.02}
          roughness={0.42}
          metalness={0.45}
        />
      </mesh>

      {/* Archival Museum Poster Surface */}
      <mesh
        position={[0, 0, 0.064]}
        onClick={(e) => {
          if (e.delta > 6) return;
          e.stopPropagation();
          onSelect();
        }}
        onPointerOver={(e) => {
          e.stopPropagation();
          document.body.style.cursor = "pointer";
          onHover(true);
        }}
        onPointerOut={(e) => {
          e.stopPropagation();
          document.body.style.cursor = "auto";
          onHover(false);
        }}
      >
        <planeGeometry args={[1.74, 2.32]} />
        <meshStandardMaterial
          key={`${exhibitId}-${locale}-${theme}-${isActive}`}
          map={texture}
          color="#ffffff"
          roughness={isDark ? 0.68 : 0.88}
          metalness={0.02}
          emissive="#ffffff"
          emissiveMap={texture}
          emissiveIntensity={isDark ? (isActive ? 0.36 : 0.24) : 0}
        />
      </mesh>
    </group>
  );
}

export function ExhibitionWall({
  activeExhibitId,
  hoveredExhibitId,
  locale,
  theme,
  onSelectExhibit,
  onHoverExhibit,
}: ExhibitionWallProps) {
  const washTexture = useMemo(() => createWallWashTexture(), []);

  useEffect(() => {
    return () => {
      washTexture.dispose();
    };
  }, [washTexture]);

  return (
    <group>
      {EXHIBITS.map((exhibit) => (
        <ExhibitFrame
          key={exhibit.id}
          exhibitId={exhibit.id}
          x={exhibit.x}
          locale={locale}
          theme={theme}
          isActive={activeExhibitId === exhibit.id}
          isHovered={hoveredExhibitId === exhibit.id}
          washTexture={washTexture}
          onSelect={() => onSelectExhibit(exhibit.id)}
          onHover={(hovered) => onHoverExhibit(hovered ? exhibit.id : null)}
        />
      ))}
    </group>
  );
}
