"use client";
import { useEffect, useState } from "react";
import { GalleryCanvas } from "./scene/GalleryCanvas";
import { RoomCaption } from "./ui/RoomCaption";
import { InspectOverlay } from "./ui/InspectOverlay";
import { Minimap } from "./ui/Minimap";
import { JourneyIndex } from "./ui/JourneyIndex";
import { WebGLFallback } from "./WebGLFallback";
import { useGallery } from "@/lib/store";
import { useReducedMotion } from "@/lib/useReducedMotion";

const MOVEMENT_KEYS = new Set(["KeyW", "KeyA", "KeyS", "KeyD", "ArrowUp", "ArrowDown", "ArrowLeft", "ArrowRight"]);

export function GalleryExperience() {
  useReducedMotion();
  const [webgl, setWebgl] = useState<boolean | null>(null);
  const mode = useGallery((s) => s.mode);

  useEffect(() => {
    try {
      const c = document.createElement("canvas");
      setWebgl(!!(c.getContext("webgl2") || c.getContext("webgl")));
    } catch { setWebgl(false); }
    return () => {
      document.body.classList.remove("journey-mode");
    };
  }, []);

  useEffect(() => {
    document.body.classList.toggle("journey-mode", mode === "journey");
  }, [mode]);

  useEffect(() => {
    const down = (e: KeyboardEvent) => {
      const s = useGallery.getState();
      if (s.mode === "journey") {
        if (MOVEMENT_KEYS.has(e.code)) {
          e.preventDefault();
          s.setKey(e.code, true);
        }
      }
      if (e.key === "Escape") {
        if (document.pointerLockElement) document.exitPointerLock?.();
        if (s.menuOpen) s.setMenuOpen(false);
        else if (s.inspectedId) s.closeInspect();
      }
    };
    const up = (e: KeyboardEvent) => {
      if (MOVEMENT_KEYS.has(e.code)) useGallery.getState().setKey(e.code, false);
    };
    const blur = () => {
      for (const key of MOVEMENT_KEYS) useGallery.getState().setKey(key, false);
    };
    window.addEventListener("keydown", down);
    window.addEventListener("keyup", up);
    window.addEventListener("blur", blur);
    return () => {
      window.removeEventListener("keydown", down);
      window.removeEventListener("keyup", up);
      window.removeEventListener("blur", blur);
    };
  }, []);

  if (webgl === false) return <WebGLFallback />;

  return (
    <div className="experience">
      <JourneyIndex />
      {mode === "journey" && (
        <div className="stage">
          <GalleryCanvas />
          <RoomCaption />
          <InspectOverlay />
          <Minimap />
          <p className="controls-hint" aria-live="polite">
            W A S D TO WALK · DRAG OR ARROWS TO TURN · DOUBLE-CLICK FOR MOUSE LOOK · SCROLL TO MOVE
          </p>
        </div>
      )}
    </div>
  );
}