"use client";

import { useEffect, useRef } from "react";
import { usePrefersReducedMotion } from "@/hooks/use-prefers-reduced-motion";

export default function StatCounter({ value, label }: { value: number; label: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = usePrefersReducedMotion();

  useEffect(() => {
    const element = ref.current;
    if (!element) return;
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      if (prefersReducedMotion) {
        element.dataset.value = value.toLocaleString();
        element.textContent = element.dataset.value;
        observer.disconnect();
        return;
      }
      const startTime = performance.now();
      const duration = 1500;
      const animate = (now: number) => {
        const progress = Math.min((now - startTime) / duration, 1);
        const eased = 1 - Math.pow(1 - progress, 3);
        element.textContent = Math.round(value * eased).toLocaleString();
        if (progress < 1) requestAnimationFrame(animate);
      };
      requestAnimationFrame(animate);
      observer.disconnect();
    }, { threshold: 0.35 });
    observer.observe(element);
    return () => observer.disconnect();
  }, [prefersReducedMotion, value]);

  return <div><div aria-label={value.toLocaleString()} aria-live="off" className="text-3xl md:text-4xl font-extrabold text-green-950 tabular-nums min-w-[5ch]"><span ref={ref} aria-hidden="true">0</span></div><p className="text-sm text-green-900/70 mt-2">{label}</p></div>;
}
