"use client";

import { useEffect, useRef, useState } from "react";

const locations = ["Godusbo", "Jigjiga", "Godey", "Harar", "Dire Dawa", "Negele Borana", "Adama", "Addis Ababa", "Bale Robe", "Gindhir"];

export default function NetworkSlider() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const element = sectionRef.current;
    if (!element) return;
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setVisible(true);
        observer.disconnect();
      }
    }, { threshold: 0.25 });
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  return <div ref={sectionRef} className={`border-y border-neutral-200 bg-green-50 py-4 overflow-hidden ${visible ? "network-slider-visible" : ""}`}>
    <div className="network-slider-track flex w-max items-center gap-3 px-6" aria-label="GODCUSBO locations">
      {[...locations, ...locations].map((location, index) => <span key={`${location}-${index}`} className="network-location rounded-full border border-green-200 bg-white px-4 py-2 text-sm font-bold text-green-900 whitespace-nowrap">{location}</span>)}
    </div>
  </div>;
}
