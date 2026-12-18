"use client";

import { useEffect, useRef, type MutableRefObject } from "react";
import * as THREE from "three";
import { useFrame, useThree } from "@react-three/fiber";
import { EXHIBITS, type ExhibitId } from "@/data/portfolio";
import type { VisitorPose } from "./GalleryVisitor";

export const FIRST_PERSON_ZOOM_THRESHOLD = 0.78;

interface CameraRigProps {
  activeExhibitId: ExhibitId;
  readerOpen: boolean;
  visitorPosRef: MutableRefObject<VisitorPose>;
  zoomRef: MutableRefObject<number>;
  targetZoomRef: MutableRefObject<number>;
  onModeThresholdCross: (mode: "third" | "first") => void;
}

export function CameraRig({
  activeExhibitId,
  readerOpen,
  visitorPosRef,
  zoomRef,
  targetZoomRef,
  onModeThresholdCross,
}: CameraRigProps) {
  const { camera, size } = useThree();
  const pointer = useRef({ x: 0, y: 0 });
  const targetPos = useRef(new THREE.Vector3());
  const targetLook = useRef(new THREE.Vector3(0, 1.85, 0));
  const currentLook = useRef(new THREE.Vector3(0, 1.85, 0));
  const initialized = useRef(false);
  const lastReportedMode = useRef<"third" | "first">("third");

  useEffect(() => {
    const onPointerMove = (e: PointerEvent) => {
      pointer.current.x = (e.clientX / window.innerWidth) * 2 - 1;
      pointer.current.y = (e.clientY / window.innerHeight) * 2 - 1;
    };
    window.addEventListener("pointermove", onPointerMove, { passive: true });
    return () => window.removeEventListener("pointermove", onPointerMove);
  }, []);

  useFrame((_, delta) => {
    const dt = Math.min(delta, 0.05);
    const zoomSmooth = 1 - Math.exp(-6.2 * dt);

    // Pure ref-driven continuous zoom interpolation (zero React churn)
    zoomRef.current = THREE.MathUtils.lerp(
      zoomRef.current,
      targetZoomRef.current,
      zoomSmooth
    );
    const zoom = zoomRef.current;

    const nextMode: "third" | "first" =
      zoom >= FIRST_PERSON_ZOOM_THRESHOLD ? "first" : "third";
    if (nextMode !== lastReportedMode.current) {
      lastReportedMode.current = nextMode;
      onModeThresholdCross(nextMode);
    }

    const pose = visitorPosRef.current;
    const activeExhibit = EXHIBITS.find((e) => e.id === activeExhibitId) ?? EXHIBITS[0];
    const aspect = size.width / Math.max(size.height, 1);
    const isDesktop = size.width >= 1024;
    const portraitPullback = aspect < 1.1 ? (1.1 - aspect) * 4.5 : 0;

    if (zoom < FIRST_PERSON_ZOOM_THRESHOLD) {
      const t = THREE.MathUtils.clamp(zoom / FIRST_PERSON_ZOOM_THRESHOLD, 0, 1);
      const eased = 1 - Math.pow(1 - t, 2.2);

      const offsetZ = THREE.MathUtils.lerp(6.8 + portraitPullback, 1.1, eased);
      const offsetY = THREE.MathUtils.lerp(2.4, 1.88, eased);
      const offsetX = THREE.MathUtils.lerp(0.65, 0.08, eased);

      const camX = THREE.MathUtils.clamp(
        pose.x * THREE.MathUtils.lerp(0.3, 0.92, eased) +
          offsetX +
          pointer.current.x * THREE.MathUtils.lerp(0.32, 0.09, eased),
        -6.8,
        6.8
      );
      const camZ = THREE.MathUtils.clamp(pose.z + offsetZ, 2.2, 11.4);
      const camY = offsetY - pointer.current.y * THREE.MathUtils.lerp(0.12, 0.05, eased);

      targetPos.current.set(camX, camY, camZ);
      targetLook.current.set(
        THREE.MathUtils.lerp(pose.x * 0.25 - 0.22, pose.x * 0.95, eased),
        THREE.MathUtils.lerp(1.8, 1.98, eased),
        0
      );
    } else {
      const ft = THREE.MathUtils.clamp(
        (zoom - FIRST_PERSON_ZOOM_THRESHOLD) / (1 - FIRST_PERSON_ZOOM_THRESHOLD),
        0,
        1
      );
      const closeZ = isDesktop
        ? THREE.MathUtils.lerp(3.45, 2.85, ft)
        : THREE.MathUtils.lerp(4.15, 3.45, ft);
      const readerOffset = isDesktop && readerOpen ? 0.65 : 0;

      const camX = activeExhibit.x + readerOffset + pointer.current.x * 0.06;
      const camY = 1.98 - pointer.current.y * 0.04;

      targetPos.current.set(camX, camY, closeZ);
      targetLook.current.set(
        activeExhibit.x + readerOffset + pointer.current.x * 0.09,
        2.02 - pointer.current.y * 0.06,
        0
      );
    }

    if (!initialized.current) {
      camera.position.copy(targetPos.current);
      currentLook.current.copy(targetLook.current);
      camera.lookAt(currentLook.current);
      initialized.current = true;
      return;
    }

    const camSmooth = 1 - Math.exp(-4.8 * dt);
    camera.position.lerp(targetPos.current, camSmooth);
    currentLook.current.lerp(targetLook.current, camSmooth);
    camera.lookAt(currentLook.current);
  });

  return null;
}
