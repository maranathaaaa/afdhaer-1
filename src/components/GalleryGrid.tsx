"use client";

import Image from "next/image";
import { useState } from "react";

export default function GalleryGrid({ images }: { images: string[] }) {
  const [loaded, setLoaded] = useState<Record<string, boolean>>({});

  return <div className="columns-1 gap-5 sm:columns-2 lg:columns-3">
    {images.map((image, index) => <figure key={image} className={`mb-5 break-inside-avoid overflow-hidden rounded-3xl border border-neutral-200 bg-green-50 transition-all duration-700 ${loaded[image] ? "translate-y-0 opacity-100" : "translate-y-5 opacity-0"}`}>
      <Image src={`/godcusbo/gallery/${image}`} alt={`GODCUSBO gallery image ${index + 1}`} width={1280} height={960} loading="lazy" onLoad={() => setLoaded((current) => ({ ...current, [image]: true }))} className="h-auto w-full transition-transform duration-700 hover:scale-105"/>
    </figure>)}
  </div>;
}
