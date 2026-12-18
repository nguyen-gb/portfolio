"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import { EXHIBITS, type ExhibitId } from "@/data/portfolio";
import { useApp } from "@/components/Providers";
import { GalleryScene } from "./GalleryScene";
import { GalleryHUD } from "./GalleryHUD";
import { FIRST_PERSON_ZOOM_THRESHOLD } from "./CameraRig";
import type { VisitorPose } from "./GalleryVisitor";

function findNearestExhibit(x: number): ExhibitId {
  let best = EXHIBITS[0];
  let bestDist = Infinity;
  for (const ex of EXHIBITS) {
    const d = Math.abs(ex.x - x);
    if (d < bestDist) {
      bestDist = d;
      best = ex;
    }
  }
  return best.id;
}

export function GalleryPortfolio() {
  const { locale, theme } = useApp();
  const [activeExhibitId, setActiveExhibitId] = useState<ExhibitId>("products");
  const [hoveredExhibitId, setHoveredExhibitId] = useState<ExhibitId | null>(null);
  const [viewMode, setViewMode] = useState<"third" | "first">("third");
  const [readerOpen, setReaderOpen] = useState(true);

  const [walkTarget, setWalkTarget] = useState<{ x: number; z: number }>({ x: 0, z: 2.65 });
  const [walkPulseKey, setWalkPulseKey] = useState(0);

  const visitorPosRef = useRef<VisitorPose>({ x: 0, z: 2.65, yaw: Math.PI });
  const zoomRef = useRef(0);
  const targetZoomRef = useRef(0);

  const clampZoom = (z: number) => Math.min(1, Math.max(0, z));

  const handleWalkTo = useCallback((x: number, z: number) => {
    setWalkTarget({ x, z });
    setWalkPulseKey((k) => k + 1);
    setActiveExhibitId(findNearestExhibit(x));
  }, []);

  const handleSelectExhibit = useCallback(
    (id: ExhibitId, enterFirstPerson?: boolean) => {
      const target = EXHIBITS.find((e) => e.id === id) ?? EXHIBITS[0];
      const alreadyNearExhibit =
        Math.abs(visitorPosRef.current.x - target.x) < 0.75 &&
        visitorPosRef.current.z < 2.95;

      setActiveExhibitId(id);
      setWalkTarget({ x: target.x, z: 2.35 });
      setWalkPulseKey((k) => k + 1);

      if (enterFirstPerson === true) {
        if (targetZoomRef.current < FIRST_PERSON_ZOOM_THRESHOLD) {
          targetZoomRef.current = 0.88;
        }
        setReaderOpen(true);
      } else if (enterFirstPerson === undefined && alreadyNearExhibit) {
        targetZoomRef.current = 0.88;
        setReaderOpen(true);
      }
    },
    []
  );

  const handleChangeViewMode = useCallback(
    (mode: "third" | "first") => {
      if (mode === "first") {
        // Respect currently active exhibit rather than snapping back while walking
        const ex = EXHIBITS.find((e) => e.id === activeExhibitId) ?? EXHIBITS[0];
        setWalkTarget({ x: ex.x, z: 2.35 });
        targetZoomRef.current = 0.88;
        setReaderOpen(true);
      } else {
        targetZoomRef.current = 0;
      }
    },
    [activeExhibitId]
  );

  const handleModeThresholdCross = useCallback((mode: "third" | "first") => {
    setViewMode(mode);
    if (mode === "first") {
      setReaderOpen(true);
    }
  }, []);

  // Mouse-wheel continuous zoom (3rd-Person <-> 1st-Person), ignored inside ExhibitReader scroll area
  useEffect(() => {
    const onWheel = (e: WheelEvent) => {
      const target = e.target as HTMLElement | null;
      if (target?.closest("[data-reader-panel='true']")) return;
      e.preventDefault();

      const step =
        Math.sign(-e.deltaY) *
        Math.min(0.14, Math.max(0.06, Math.abs(e.deltaY) * 0.0011));
      if (step !== 0) {
        const prev = targetZoomRef.current;
        const next = clampZoom(prev + step);
        targetZoomRef.current = next;
        if (prev < FIRST_PERSON_ZOOM_THRESHOLD && next >= FIRST_PERSON_ZOOM_THRESHOLD) {
          const nearest = findNearestExhibit(visitorPosRef.current.x);
          const ex = EXHIBITS.find((it) => it.id === nearest) ?? EXHIBITS[0];
          setActiveExhibitId(nearest);
          setWalkTarget({ x: ex.x, z: 2.35 });
        }
      }
    };

    window.addEventListener("wheel", onWheel, { passive: false });
    return () => window.removeEventListener("wheel", onWheel);
  }, []);

  // Keyboard shortcuts: Left/Right, 1-5, V toggle POV, +/- zoom, ESC back to 3rd-person
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        targetZoomRef.current = 0;
        return;
      }
      if (e.key.toLowerCase() === "v") {
        handleChangeViewMode(viewMode === "third" ? "first" : "third");
        return;
      }
      if (e.key === "+" || e.key === "=") {
        targetZoomRef.current = clampZoom(targetZoomRef.current + 0.14);
        return;
      }
      if (e.key === "-" || e.key === "_") {
        targetZoomRef.current = clampZoom(targetZoomRef.current - 0.14);
        return;
      }
      if (e.key === "ArrowRight") {
        const idx = EXHIBITS.findIndex((ex) => ex.id === activeExhibitId);
        const next = EXHIBITS[(idx + 1) % EXHIBITS.length];
        handleSelectExhibit(next.id, viewMode === "first");
        return;
      }
      if (e.key === "ArrowLeft") {
        const idx = EXHIBITS.findIndex((ex) => ex.id === activeExhibitId);
        const prev = EXHIBITS[(idx - 1 + EXHIBITS.length) % EXHIBITS.length];
        handleSelectExhibit(prev.id, viewMode === "first");
        return;
      }
      const num = Number(e.key);
      if (num >= 1 && num <= EXHIBITS.length) {
        handleSelectExhibit(EXHIBITS[num - 1].id, viewMode === "first");
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [activeExhibitId, handleChangeViewMode, handleSelectExhibit, viewMode]);

  return (
    <main
      className={`relative h-[100dvh] w-screen overflow-hidden select-none transition-colors duration-300 ${
        theme === "dark" ? "bg-[#0d0e12]" : "bg-[#d8d4cb]"
      }`}
    >
      <GalleryScene
        activeExhibitId={activeExhibitId}
        hoveredExhibitId={hoveredExhibitId}
        walkTarget={walkTarget}
        walkPulseKey={walkPulseKey}
        readerOpen={readerOpen}
        locale={locale}
        theme={theme}
        visitorPosRef={visitorPosRef}
        zoomRef={zoomRef}
        targetZoomRef={targetZoomRef}
        onWalkTo={handleWalkTo}
        onClickExhibit={(id) => handleSelectExhibit(id)}
        onHoverExhibit={setHoveredExhibitId}
        onModeThresholdCross={handleModeThresholdCross}
      />

      <GalleryHUD
        activeExhibitId={activeExhibitId}
        viewMode={viewMode}
        readerOpen={readerOpen}
        onChangeViewMode={handleChangeViewMode}
        onSelectExhibit={handleSelectExhibit}
        onToggleReader={() => setReaderOpen((prev) => !prev)}
      />
    </main>
  );
}
