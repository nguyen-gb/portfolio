"use client";

import React, { Component, useRef, type MutableRefObject, type ReactNode } from "react";
import * as THREE from "three";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Environment, Lightformer } from "@react-three/drei";

function ExposureRig({ theme }: { theme: Theme }) {
  const { gl } = useThree();
  const expRef = useRef(theme === "dark" ? 1.18 : 1.02);

  useFrame((_, delta) => {
    const dt = Math.min(delta, 0.05);
    const target = theme === "dark" ? 1.18 : 1.02;
    expRef.current = THREE.MathUtils.lerp(expRef.current, target, 1 - Math.exp(-2.6 * dt));
    gl.toneMappingExposure = expRef.current;
  });

  return null;
}
import type { ExhibitId, Locale } from "@/data/portfolio";
import type { Theme } from "@/components/Providers";
import { RealStudioRoom } from "./RealStudioRoom";
import { ExhibitionWall } from "./ExhibitionWall";
import { GalleryVisitor, type VisitorPose } from "./GalleryVisitor";
import { CameraRig } from "./CameraRig";

interface GallerySceneProps {
  activeExhibitId: ExhibitId;
  hoveredExhibitId: ExhibitId | null;
  walkTarget: { x: number; z: number };
  walkPulseKey: number;
  readerOpen: boolean;
  locale: Locale;
  theme: Theme;
  visitorPosRef: MutableRefObject<VisitorPose>;
  zoomRef: MutableRefObject<number>;
  targetZoomRef: MutableRefObject<number>;
  onWalkTo: (x: number, z: number) => void;
  onClickExhibit: (id: ExhibitId) => void;
  onHoverExhibit: (id: ExhibitId | null) => void;
  onModeThresholdCross: (mode: "third" | "first") => void;
}

class WebGLErrorBoundary extends Component<
  { children: ReactNode; fallback: ReactNode },
  { hasError: boolean }
> {
  constructor(props: { children: ReactNode; fallback: ReactNode }) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  render() {
    if (this.state.hasError) {
      return this.props.fallback;
    }
    return this.props.children;
  }
}

export function GalleryScene({
  activeExhibitId,
  hoveredExhibitId,
  walkTarget,
  walkPulseKey,
  readerOpen,
  locale,
  theme,
  visitorPosRef,
  zoomRef,
  targetZoomRef,
  onWalkTo,
  onClickExhibit,
  onHoverExhibit,
  onModeThresholdCross,
}: GallerySceneProps) {
  const isDark = theme === "dark";

  return (
    <WebGLErrorBoundary
      fallback={
        <div
          className={`flex h-full w-full items-center justify-center px-6 text-center text-sm ${
            isDark ? "bg-[#0e0f13] text-[#f5f3ee]" : "bg-[#d8d4cb] text-[#111111]"
          }`}
        >
          WebGL 3D view is unavailable in this browser. Use the exhibit selector below to read all
          portfolio details.
        </div>
      }
    >
      <Canvas
        shadows
        dpr={[1, 2]}
        camera={{ fov: 50, near: 0.1, far: 60, position: [0.65, 2.4, 9.45] }}
        gl={{
          antialias: true,
          powerPreference: "high-performance",
          toneMapping: THREE.ACESFilmicToneMapping,
          toneMappingExposure: isDark ? 1.18 : 1.02,
        }}
        onPointerMissed={() => onHoverExhibit(null)}
      >
        <ExposureRig theme={theme} />
        <Environment resolution={256}>
          <Lightformer
            form="rect"
            intensity={isDark ? 1.9 : 2.9}
            color={isDark ? "#aec6ed" : "#fff4e0"}
            position={[-9, 2.2, 3]}
            rotation={[0, Math.PI / 2, 0]}
            scale={[6, 4, 1]}
          />
          <Lightformer
            form="rect"
            intensity={isDark ? 2.2 : 1.7}
            color={isDark ? "#ffecd0" : "#ffffff"}
            position={[0, 5.2, 1.5]}
            rotation={[Math.PI / 2, 0, 0]}
            scale={[12, 2.5, 1]}
          />
          <Lightformer
            form="rect"
            intensity={isDark ? 0.95 : 0.7}
            color={isDark ? "#7a624a" : "#b38e63"}
            position={[0, -3, 2.5]}
            rotation={[-Math.PI / 2, 0, 0]}
            scale={[14, 10, 1]}
          />
          <Lightformer
            form="circle"
            intensity={isDark ? 2.8 : 1.2}
            color={isDark ? "#ffc578" : "#ffdca8"}
            position={[8, 2.2, 1.5]}
            rotation={[0, -Math.PI / 2, 0]}
            scale={3}
          />
        </Environment>

        <RealStudioRoom
          walkTarget={walkTarget}
          walkPulseKey={walkPulseKey}
          theme={theme}
          onWalkTo={onWalkTo}
        />
        <ExhibitionWall
          activeExhibitId={activeExhibitId}
          hoveredExhibitId={hoveredExhibitId}
          locale={locale}
          theme={theme}
          onSelectExhibit={onClickExhibit}
          onHoverExhibit={onHoverExhibit}
        />
        <GalleryVisitor
          walkTarget={walkTarget}
          activeExhibitId={activeExhibitId}
          hoveredExhibitId={hoveredExhibitId}
          theme={theme}
          visitorPosRef={visitorPosRef}
          zoomRef={zoomRef}
        />
        <CameraRig
          activeExhibitId={activeExhibitId}
          readerOpen={readerOpen}
          visitorPosRef={visitorPosRef}
          zoomRef={zoomRef}
          targetZoomRef={targetZoomRef}
          onModeThresholdCross={onModeThresholdCross}
        />
      </Canvas>
    </WebGLErrorBoundary>
  );
}
