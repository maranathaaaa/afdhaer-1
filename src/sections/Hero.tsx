"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Button from "@/components/Button";
import { ChevronLeft, ChevronRight, Leaf } from "lucide-react";
import { Link as ScrollLink } from "react-scroll";

const images = [
  "/pics/new_event1.jpeg",
  "/pics/photo_2026-01-24_10-50-09.jpg",
  "/pics/1.jpg",
  "/pics/2.jpg",
  "/pics/3.jpg",
  "/pics/4.jpg",
  "/pics/5.jpg",
  "/pics/6.jpg",
  "/pics/7.jpg",
  "/pics/8.jpg",
  "/pics/afa.jpg",
  "/pics/erer.jpg",
  "/pics/new.jpg",
  "/pics/photo_2026-02-04_17-23-19.jpg",
  "/pics/photo_2026-02-04_17-23-19 (2).jpg",
  "/pics/photo_2026-02-04_17-23-20.jpg",
  "/pics/photo_2026-02-04_17-23-20 (2).jpg",
  "/pics/photo_2026-02-04_17-23-21.jpg",
  "/pics/photo_2026-02-04_17-23-21 (2).jpg",
  "/pics/photo_2026-02-04_18-23-28.jpg",
  "/pics/a.jpeg",
  "/pics/b.jpeg",
  "/pics/c.jpeg",
  "/pics/d.jpeg",
  "/pics/f.jpeg",
  "/pics/t.jpeg",
  "/pics/z.jpeg",
];

export default function Hero() {
  const [current, setCurrent] = useState(0);
  const [paused, setPaused] = useState(false);
  const touchStartX = useRef<number | null>(null);

  const nextSlide = () => {
    setCurrent((prev) => (prev + 1) % images.length);
  };

  const prevSlide = () => {
    setCurrent((prev) => (prev - 1 + images.length) % images.length);
  };

  useEffect(() => {
    if (paused) return;
    const interval = setInterval(nextSlide, 4000);
    return () => clearInterval(interval);
  }, [paused]);

  const onTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0].clientX;
  };

  const onTouchEnd = (e: React.TouchEvent) => {
    if (touchStartX.current === null) return;
    const diff = touchStartX.current - e.changedTouches[0].clientX;
    if (diff > 50) nextSlide();
    if (diff < -50) prevSlide();
    touchStartX.current = null;
  };

  return (
    <section className="relative md:pt-40 pt-32 pb-16 px-4 overflow-hidden bg-[#f8fafc]">
      {/* Background Aesthetic Blobs */}
      <div className="absolute -left-20 top-20 h-96 w-96 rounded-full bg-green-200/30 blur-[120px]" />
      <div className="absolute -right-20 top-40 h-[500px] w-[500px] rounded-full bg-green-100/40 blur-[130px]" />

      <div className="relative z-10">
        {/* Notification Badge */}
        <div className="group rounded-full bg-white border border-green-100 pr-5 pl-2 py-1.5 mx-auto flex gap-3 items-center justify-center w-fit shadow-sm hover:shadow-md transition-all cursor-pointer">
          <span className="bg-green-800 text-white text-[10px] uppercase tracking-wider px-2.5 py-1 rounded-full font-bold">
            New
          </span>
          <span className="flex items-center text-sm md:text-base text-neutral-700 font-semibold">
                  Discover GODCUSBO salt production and trading
            <ChevronRight
              size={16}
              className="ml-1 group-hover:translate-x-1 transition-transform"
            />
          </span>
        </div>

        {/* Hero Text */}
        <div className="flex flex-col items-center text-center mt-10 mx-auto max-w-5xl">
          <h1 className="md:text-7xl lg:text-8xl text-5xl font-extrabold leading-[1.1] tracking-tight text-neutral-900">
            GODCUSBO <br />
            <span className="bg-gradient-to-r from-green-700 via-green-800 to-green-950 bg-clip-text text-transparent">
              & Trading PLC.
            </span>
          </h1>

          <p className="md:text-2xl text-xl mt-8 text-neutral-600 max-w-4xl font-medium leading-relaxed">
            At the forefront of agricultural transformation: Scaling{" "}
            <span className="text-green-800 font-bold">
              climate-resilient agro-processing
            </span>{" "}
            and modern farming solutions for a high-performing future.
          </p>

          <div className="flex gap-5 mt-12 flex-wrap justify-center">
            <ScrollLink
              to="about-us"
              smooth={true}
              duration={800}
              offset={-120}
            >
              <Button
                variant="primary"
                size="large"
                className="!bg-green-800 !text-white shadow-xl shadow-green-900/20 hover:!bg-green-900 transition-all hover:scale-105"
              >
                Read More
              </Button>
            </ScrollLink>

            <ScrollLink
              to="contact"
              smooth={true}
              duration={1000}
              offset={-120}
            >
              <Button
                variant="secondary"
                size="large"
                className="border-2 border-green-800/20 text-green-900 bg-white hover:bg-green-50 transition-all hover:scale-105"
              >
                Talk to Us
              </Button>
            </ScrollLink>
          </div>
        </div>

        {/* Slideshow with Floating Glass Effect */}
        <div className="mt-24 mx-auto max-w-7xl relative px-4">
          {/* The Glass Wrapper */}
          <div
            className="relative rounded-[2.5rem] p-4 md:p-8 bg-white/40 backdrop-blur-xl border border-white/60 shadow-[0_32px_64px_-16px_rgba(20,83,45,0.1)] animate-float"
            onMouseEnter={() => setPaused(true)}
            onMouseLeave={() => setPaused(false)}
            onTouchStart={onTouchStart}
            onTouchEnd={onTouchEnd}
          >
            <div className="relative aspect-video overflow-hidden rounded-[1.5rem] shadow-inner">
              <Image
                src={images[current]}
                alt="GODCUSBO salt production showcase"
                fill
                className="object-cover transition-transform duration-1000 scale-100 group-hover:scale-105"
                priority
              />
              {/* Gradient Overlay for better UI depth */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent pointer-events-none" />
            </div>

            {/* Navigation Controls */}
            <button
              onClick={prevSlide}
              className="absolute left-8 top-1/2 -translate-y-1/2 bg-white/90 text-green-900 p-4 rounded-full shadow-lg hover:bg-green-800 hover:text-white transition-all backdrop-blur-md z-20"
            >
              <ChevronLeft size={24} />
            </button>

            <button
              onClick={nextSlide}
              className="absolute right-8 top-1/2 -translate-y-1/2 bg-white/90 text-green-900 p-4 rounded-full shadow-lg hover:bg-green-800 hover:text-white transition-all backdrop-blur-md z-20"
            >
              <ChevronRight size={24} />
            </button>

            {/* Pagination Indicators */}
            <div className="flex justify-center gap-2.5 mt-8">
              {images.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setCurrent(i)}
                  // Limit dots visibility if there are too many, or keep them small
                  className={`h-1.5 rounded-full transition-all duration-500 ${
                    i === current ? "w-8 bg-green-800" : "w-2 bg-green-200"
                  }`}
                />
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Global CSS for the floating animation */}
      <style jsx global>{`
        @keyframes float {
          0% {
            transform: translateY(0px);
          }
          50% {
            transform: translateY(-10px);
          }
          100% {
            transform: translateY(0px);
          }
        }
        .animate-float {
          animation: float 6s ease-in-out infinite;
        }
      `}</style>
    </section>
  );
}
