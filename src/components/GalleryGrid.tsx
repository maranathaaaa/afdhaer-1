"use client";

import Image from "next/image";
import { useState } from "react";

export default function GalleryGrid({ images }: { images: string[] }) {
  const [loaded, setLoaded] = useState<Record<string, boolean>>({});
  const [failed, setFailed] = useState<Record<string, boolean>>({});

  return <div className="columns-1 gap-5 sm:columns-2 lg:columns-3">
    {images.map((image, index) => <figure key={image} className={`relative mb-5 break-inside-avoid overflow-hidden rounded-3xl border border-neutral-200 bg-green-50 transition-all duration-700 ${loaded[image] || failed[image] ? "translate-y-0 opacity-100" : "translate-y-5 opacity-0"}`}>
      {!loaded[image] && !failed[image] && <div className="absolute inset-0 min-h-40 animate-pulse bg-green-100" aria-label="Loading image"/>}
      {failed[image] ? <figcaption className="flex min-h-40 items-center justify-center p-6 text-center text-sm text-neutral-600">This image is temporarily unavailable.</figcaption> : <Image src={`/godcusbo/gallery/${image}`} alt={`GODCUSBO gallery image ${index + 1}`} width={1280} height={960} loading="lazy" sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw" onLoad={() => setLoaded((current) => ({ ...current, [image]: true }))} onError={() => setFailed((current) => ({ ...current, [image]: true }))} className="h-auto w-full transition-transform duration-700 hover:scale-105"/>}
    </figure>)}
  </div>;
}
