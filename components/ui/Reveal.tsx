"use client";
import { useEffect, useRef, useState } from "react";

export function Reveal({ children, className = "", delay = 0 }: { children: React.ReactNode; className?: string; delay?: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const [shown, setShown] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver((entries) => {
      if (entries[0].isIntersecting) { setShown(true); observer.disconnect(); }
    }, { threshold: 0.12 });
    observer.observe(el);
    const fallback = window.setTimeout(() => setShown(true), 1400);
    return () => { observer.disconnect(); window.clearTimeout(fallback); };
  }, []);
  return (
    <div ref={ref} className={"reveal" + (shown ? " revealed" : "") + (className ? " " + className : "")} style={{ transitionDelay: delay + "ms" }}>
      {children}
    </div>
  );
}