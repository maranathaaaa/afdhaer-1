"use client";

import Image from "next/image";
import { ChevronLeft, ChevronRight, Pause, Play } from "lucide-react";
import { useCallback, useEffect, useState } from "react";
import { godcusboImages } from "@/lib/godcusbo-images";
import { usePrefersReducedMotion } from "@/hooks/use-prefers-reduced-motion";

export default function ImageSlider({ images = godcusboImages, alt = "GODCUSBO salt cooperative", compact = false }: { images?: string[]; alt?: string; compact?: boolean }) {
  const [current, setCurrent] = useState(0);
  const [paused, setPaused] = useState(false);
  const [playing, setPlaying] = useState(true);
  const [touchStart, setTouchStart] = useState<number | null>(null);
  const [imageRatio, setImageRatio] = useState<number | null>(null);
  const prefersReducedMotion = usePrefersReducedMotion();
  const next = useCallback(() => setCurrent((value) => (value + 1) % images.length), [images.length]);
  const previous = useCallback(() => setCurrent((value) => (value - 1 + images.length) % images.length), [images.length]);

  useEffect(() => {
    setImageRatio(null);
  }, [current]);

  useEffect(() => {
    if (paused || !playing || prefersReducedMotion || images.length < 2) return;
    const timer = window.setInterval(next, 4200);
    return () => window.clearInterval(timer);
  }, [next, paused, playing, prefersReducedMotion, images.length]);

  useEffect(() => {
    const onVisibilityChange = () => setPlaying(!document.hidden);
    document.addEventListener("visibilitychange", onVisibilityChange);
    return () => document.removeEventListener("visibilitychange", onVisibilityChange);
  }, []);

  return <div className={`relative mx-auto overflow-hidden rounded-[1.5rem] ${compact ? "max-w-4xl" : ""}`} onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)} onFocus={() => setPaused(true)} onBlur={() => setPaused(false)} onTouchStart={(event) => setTouchStart(event.touches[0].clientX)} onTouchEnd={(event) => { if (touchStart === null) return; const distance = touchStart - event.changedTouches[0].clientX; if (Math.abs(distance) > 45) { if (distance > 0) next(); else previous(); } setTouchStart(null); }}>
    <div className="relative w-full bg-green-100 cursor-grab active:cursor-grabbing" style={{ aspectRatio: imageRatio ?? (compact ? "16 / 8" : "16 / 10") }}>
      <Image key={images[current]} src={`/godcusbo/gallery/${images[current]}`} alt={`${alt} ${current + 1}`} fill sizes="(max-width: 768px) 100vw, 50vw" onLoad={(event) => { const image = event.currentTarget; if (image.naturalWidth && image.naturalHeight) setImageRatio(image.naturalWidth / image.naturalHeight); }} className="slider-image object-contain" priority={current === 0}/>
    </div>
    <button type="button" onClick={previous} aria-label="Previous image" className="button-polish absolute left-4 top-1/2 -translate-y-1/2 rounded-full bg-white/90 p-3 text-green-900 hover:bg-green-800 hover:text-white"><ChevronLeft size={20}/></button>
    <button type="button" onClick={next} aria-label="Next image" className="button-polish absolute right-4 top-1/2 -translate-y-1/2 rounded-full bg-white/90 p-3 text-green-900 hover:bg-green-800 hover:text-white"><ChevronRight size={20}/></button>
    <button type="button" onClick={() => setPlaying((value) => !value)} aria-label={playing ? "Pause slideshow" : "Play slideshow"} className="button-polish absolute right-4 bottom-4 rounded-full border border-white/70 bg-black/35 p-2 text-white hover:bg-green-800">{playing ? <Pause size={16}/> : <Play size={16}/>}</button>
    <div className="absolute bottom-4 left-1/2 flex max-w-[80%] -translate-x-1/2 gap-1.5 overflow-hidden rounded-full bg-black/25 px-3 py-2">{images.map((image, index) => <button type="button" key={image} onClick={() => setCurrent(index)} aria-label={`Show image ${index + 1}`} className={`h-2 rounded-full transition-all ${index === current ? "w-6 bg-white" : "w-2 bg-white/60"}`}/>)}</div>
  </div>;
}
