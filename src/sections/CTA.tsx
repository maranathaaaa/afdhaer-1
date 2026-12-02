"use client";

import Button from "@/components/Button";
import Image from "next/image";
import Image1 from "@/assets/CTA/Logo1.svg";
import Image2 from "@/assets/CTA/Logo2.svg";
import Image3 from "@/assets/CTA/Logo3.svg";
import Image4 from "@/assets/CTA/Logo4.svg";
import { ArrowUpRight, MessageSquare, ShieldCheck } from "lucide-react";
import { motion } from "framer-motion";

const logos = [
  { src: Image1, alt: "Global Partner 1" },
  { src: Image2, alt: "Global Partner 2" },
  { src: Image3, alt: "Global Partner 3" },
  { src: Image4, alt: "Global Partner 4" },
];

export default function CTA() {
  const scrollToFooter = () => {
    const footer = document.getElementById("contact");
    if (footer) {
      footer.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section className="py-32 px-6 md:px-20 lg:px-32 bg-[#020617] overflow-hidden">
      <div className="max-w-7xl mx-auto relative">
        {/* Architectural Framing Elements */}
        <div className="absolute -top-10 -left-10 w-20 h-20 border-t-2 border-l-2 border-green-500/30 rounded-tl-3xl hidden md:block" />
        <div className="absolute -bottom-10 -right-10 w-20 h-20 border-b-2 border-r-2 border-green-500/30 rounded-br-3xl hidden md:block" />

        <div className="relative w-full rounded-[3rem] border border-white/5 bg-gradient-to-br from-neutral-900/80 to-transparent backdrop-blur-xl overflow-hidden shadow-2xl">
          {/* Subtle Grid Overlay */}
          <div className="absolute inset-0 opacity-[0.03] pointer-events-none bg-[url('https://grainy-gradients.vercel.app/noise.svg')] mix-blend-overlay" />

          <div className="grid grid-cols-1 lg:grid-cols-2">
            {/* Left Column: The Pitch */}
            <div className="p-10 md:p-16 lg:p-20 flex flex-col justify-center">
              <div className="flex items-center gap-2 mb-8">
                <ShieldCheck className="text-green-500" size={18} />
                <span className="text-green-500 font-bold tracking-[0.4em] text-[10px] uppercase">
                  Institutional Excellence
                </span>
              </div>

              <h2 className="text-4xl md:text-6xl font-light text-white leading-tight mb-8">
                Invest with <br />
                <span className="font-serif italic text-green-500">
                  GODCUSBO
                </span>
              </h2>

              <p className="text-neutral-400 text-lg md:text-xl mb-10 leading-relaxed max-w-md">
                Secure your footprint in Ethiopia’s growing market with
                end-to-end business intelligence and
                <span className="text-white"> climate-smart </span> industrial
                solutions.
              </p>

              <div className="flex flex-wrap gap-5">
                <Button
                  variant="primary"
                  className="bg-green-600 hover:bg-green-500 text-white border-none px-10 py-5 rounded-2xl flex items-center gap-3 group shadow-xl shadow-green-900/20 transition-all active:scale-95"
                  onClick={() => window.open("https://cal.com", "_blank")}
                >
                  <span className="font-bold uppercase tracking-wider text-sm">
                    Book Strategy Session
                  </span>
                  <ArrowUpRight
                    size={18}
                    className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform"
                  />
                </Button>

                <button
                  onClick={scrollToFooter}
                  className="flex items-center gap-3 px-8 py-4 rounded-2xl bg-white/5 border border-white/10 hover:bg-white/10 hover:border-white/20 text-white font-bold text-sm uppercase tracking-widest transition-all"
                >
                  <MessageSquare size={18} className="text-green-500" />
                  Direct Contact
                </button>
              </div>
            </div>

            {/* Right Column: Partners & Texture */}
            <div className="relative border-t lg:border-t-0 lg:border-l border-white/5 bg-neutral-900/30 flex flex-col">
              {/* Top Pattern Decor */}
              <div className="flex-1 hidden md:grid grid-cols-4 w-full">
                {Array.from({ length: 12 }).map((_, i) => (
                  <div
                    key={i}
                    className="border-b border-r border-white/5 p-8 flex items-center justify-center group"
                  >
                    <div className="w-1 h-1 bg-white/10 rounded-full group-hover:bg-green-500/40 transition-colors" />
                  </div>
                ))}
              </div>

              {/* Central Logo Cloud */}
              <div className="p-12 md:p-20">
                <p className="text-center text-neutral-500 text-[10px] font-black uppercase tracking-[0.3em] mb-12">
                  Powering Growth For
                </p>
                <div className="flex justify-center flex-wrap gap-12 items-center">
                  {logos.map((logo, index) => (
                    <motion.div
                      key={index}
                      whileHover={{ scale: 1.1, filter: "brightness(1.5)" }}
                      className="transition-all grayscale opacity-50 hover:opacity-100 hover:grayscale-0"
                    >
                      <Image
                        src={logo.src}
                        alt={logo.alt}
                        className="h-10 w-auto object-contain"
                        priority
                      />
                    </motion.div>
                  ))}
                </div>
              </div>

              {/* Bottom Decorative Grid */}
              <div className="flex-1 hidden md:flex border-t border-white/5">
                {Array.from({ length: 4 }).map((_, index) => (
                  <div
                    key={index}
                    className="flex-1 border-r border-white/5 p-8 relative overflow-hidden group"
                  >
                    <div className="absolute bottom-0 left-0 w-full h-0 bg-green-500/5 group-hover:h-full transition-all duration-700" />
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
