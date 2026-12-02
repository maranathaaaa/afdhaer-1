"use client";

import React from "react";
import { motion } from "framer-motion";
import {
  TrendingUp,
  Droplets,
  Sprout,
  Factory,
  ShieldCheck,
  Zap,
  ArrowRight,
} from "lucide-react";

const features = [
  {
    id: "01",
    title: "Modern Mechanization",
    icon: TrendingUp,
    description:
      "Bridging the gap with industrial productivity through fleet rentals of tractors and harvesters, expert mechanization advisory, and on-site technical support.",
  },
  {
    id: "02",
    title: "Smart Irrigation",
    icon: Droplets,
    description:
      "Precision water management using IoT-driven sensors and solar-powered systems. Drip and micro-sprinkler expertise boosts crop yields by up to 30%.",
  },
  {
    id: "03",
    title: "Research & Technology",
    icon: Sprout,
    description:
      "Rapid multiplication of disease-free planting materials via tissue culture. Innovation in high-impact varieties like Cassava, Oilseeds, and Pulses.",
  },
  {
    id: "04",
    title: "Agro-Processing",
    icon: Factory,
    description:
      "Developing crop-based industrial raw materials like starch. Facilitating export-oriented models with full traceability and international quality compliance.",
  },
  {
    id: "05",
    title: "Integrated Value Chain",
    icon: ShieldCheck,
    description:
      "A strategic advantage: managing every step from seed development and mechanization to processing and global market linkage.",
  },
  {
    id: "06",
    title: "Climate-Smart Approach",
    icon: Zap,
    description:
      "Mitigating risks through resilient crop varieties and resource-efficient precision models that make high-end technology accessible and affordable.",
  },
];

export default function ValuePropositionTwo() {
  return (
    <section className="bg-[#020617] py-32 px-6 md:px-20 relative overflow-hidden">
      {/* Organic Fluid Glows */}
      <div className="absolute top-[-10%] left-[-5%] w-[600px] h-[600px] bg-green-900/10 blur-[180px] rounded-full mix-blend-screen" />

      <div className="max-w-7xl mx-auto relative z-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-24">
          <div className="max-w-2xl">
            <p className="text-green-500 font-bold tracking-[0.4em] text-xs uppercase mb-4">
              Our Expertise
            </p>
            <h2 className="text-5xl md:text-6xl font-light text-white leading-tight">
              Our Core <br />
              <span className="font-serif italic text-green-500">
                Areas of Work
              </span>
            </h2>
          </div>
          <p className="text-neutral-500 max-w-xs text-sm leading-relaxed border-l border-white/10 pl-6">
            Integrating commercial investment and technology-driven solutions to
            build a climate-resilient agricultural sector.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-px bg-white/5 border border-white/5 rounded-[3rem] overflow-hidden">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <motion.div
                key={feature.id}
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="group relative bg-[#020617] p-12 hover:bg-green-950/20 transition-all duration-700 flex flex-col justify-between min-h-[400px]"
              >
                {/* Minimalist Top Nav */}
                <div className="flex justify-between items-center">
                  <div className="flex items-center gap-4">
                    <span className="text-xs font-mono text-green-500/60 tracking-widest">
                      {feature.id}
                    </span>
                    <div className="h-[1px] w-8 bg-white/10 group-hover:w-12 group-hover:bg-green-500 transition-all duration-500" />
                  </div>
                  <Icon
                    size={20}
                    className="text-neutral-600 group-hover:text-green-400 group-hover:rotate-12 transition-all duration-500"
                  />
                </div>

                {/* Main Content */}
                <div className="mt-12">
                  <h3 className="text-2xl font-medium text-white mb-6 group-hover:translate-x-2 transition-transform duration-500">
                    {feature.title}
                  </h3>
                  <p className="text-neutral-500 leading-relaxed text-base group-hover:text-neutral-300 transition-colors duration-500">
                    {feature.description}
                  </p>
                </div>

                {/* Decorative Pill Button */}
                <div className="mt-12">
                  <div className="inline-flex items-center gap-2 px-5 py-2 rounded-full border border-white/10 bg-white/5 text-[10px] font-black uppercase tracking-widest text-neutral-400 group-hover:bg-green-600 group-hover:text-white group-hover:border-green-500 transition-all duration-500 cursor-pointer">
                    View Details <ArrowRight size={12} />
                  </div>
                </div>

                {/* Subtle Hover Glow Line at the bottom */}
                <div className="absolute bottom-0 left-0 h-[2px] w-0 bg-green-500 group-hover:w-full transition-all duration-700" />
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

