"use client";

import { X, Sparkles, ArrowRight } from "lucide-react";
import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { twMerge } from "tailwind-merge";

const fadeInOut = {
  initial: { opacity: 0, y: -30, scale: 0.95 },
  animate: { opacity: 1, y: 0, scale: 1 },
  exit: { opacity: 0, y: -30, scale: 0.95 },
  transition: { type: "spring", stiffness: 300, damping: 30 },
};

export default function Notification(props: { className?: string }) {
  const [isVisible, setIsVisible] = useState(true);
  const { className } = props;

  const handleClose = () => {
    setIsVisible(false);
  };

  return (
    <AnimatePresence>
      {isVisible && (
        <div className="w-full px-4 md:px-6 pt-3">
          <motion.section
            variants={fadeInOut}
            initial="initial"
            animate="animate"
            exit="exit"
            className={twMerge(
              "relative overflow-hidden flex items-center justify-between px-6 py-3",
              "bg-gradient-to-r from-green-900 via-green-800 to-green-950",
              "rounded-2xl shadow-[0_10px_30px_-10px_rgba(20,83,45,0.3)]",
              "border border-white/10 text-white",
              className,
            )}
          >
            {/* Shimmer Effect Overlay */}
            <div className="absolute inset-0 bg-[linear-gradient(45deg,transparent_25%,rgba(255,255,255,0.05)_50%,transparent_75%)] bg-[length:250%_250%] animate-[shimmer_6s_infinite] pointer-events-none" />

            <div className="flex items-center gap-3 relative z-10 mx-auto">
              {/* Animated Pulse Icon */}
              <div className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-green-400"></span>
              </div>

              <p className="text-sm md:text-base font-medium tracking-tight flex items-center gap-2">
                <span className="opacity-90">
                  We've signed a major partnership with Omo Investment!
                </span>
                <button className="group flex items-center gap-1 font-bold text-green-300 hover:text-white transition-colors underline underline-offset-4 decoration-green-400/30">
                  Read more
                  <ArrowRight
                    size={14}
                    className="group-hover:translate-x-1 transition-transform"
                  />
                </button>
              </p>
            </div>

            {/* Close Button */}
            <button
              onClick={handleClose}
              className="relative z-10 p-1.5 hover:bg-white/10 rounded-full transition-colors group"
              aria-label="Close notification"
            >
              <X
                size={18}
                className="text-white/60 group-hover:text-white transition-colors"
                strokeWidth={2.5}
              />
            </button>

            {/* Custom Shimmer Animation Style */}
            <style jsx global>{`
              @keyframes shimmer {
                0% {
                  background-position: 200% 0;
                }
                100% {
                  background-position: -200% 0;
                }
              }
            `}</style>
          </motion.section>
        </div>
      )}
    </AnimatePresence>
  );
}
