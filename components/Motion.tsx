"use client";
import { useEffect, useRef } from "react";

// This marker shares the lifetime of the App Router template. No global
// selectors are used when two routes briefly coexist during navigation.
export default function Motion() {
  const marker = useRef<HTMLSpanElement>(null);
  useEffect(() => {
    const root = marker.current?.closest("main");
    if (!root) return;
    let disposed = false;
    let release: (() => void) | undefined;
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    async function load() {
      if (preference.matches || disposed || release || !root) return;
      try {
        const { mount } = await import("./motionEngine");
        if (!disposed && !release) release = mount(root);
      } catch (error) {
        console.warn("Motion unavailable. Using the static layout.", error);
      }
    }
    void load();
    preference.addEventListener("change", load);
    return () => {
      disposed = true;
      preference.removeEventListener("change", load);
      release?.();
    };
  }, []);
  return <span ref={marker} hidden />;
}
