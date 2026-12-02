"use client";

import Container from "./Container";
import Header from "./Header";
import { Factory, ChartColumnStacked, Copy, Sparkles } from "lucide-react";

const cassavaFeatures = [
  {
    title: "Sustainability",
    icon: <Factory size={28} />,
    description:
      "Cassava is a high-starch crop, making it ideal for bioethanol production, industrial starch, food processing, and biodegradable materials.",
  },
  {
    title: "High Yield",
    icon: <Copy size={28} />,
    description:
      "Maximizes output on limited land by supporting large-scale processing industries and stabilizing raw material supply for factories.",
  },
  {
    title: "Unique Cassava",
    icon: <Sparkles size={28} />,
    description:
      "Climate-smart (heat/drought tolerant), nutrition-dense, and low-input, requiring less fertilizer while supporting smallholder farmers.",
  },
  {
    title: "Empowerment",
    icon: <ChartColumnStacked size={28} />,
    description:
      "Driving contract farming on agro-processing zones to enrich rural employment in starch, ethanol, and feed factories.",
  },
];

export default function SectionTwo() {
  return (
    <div className="relative py-24 overflow-hidden bg-[#f8fafc]">
      {/* Background Aesthetic Blobs - Matching the CTA style */}
      <div className="absolute -right-20 top-0 h-96 w-96 rounded-full bg-green-200/30 blur-[120px]" />
      <div className="absolute -left-20 bottom-0 h-96 w-96 rounded-full bg-green-100/40 blur-[120px]" />

      <div className="relative z-10">
        {/* HEADER */}
        <Header
          title="Why customers choose GODCUSBO salt"
          subtitle="Cassava endures harsh climates and delivers reliable nutrition and sustainable food for the future."
        />

        {/* CARDS */}
        <Container className="py-16">
          <div className="grid px-6 md:grid-cols-2 lg:grid-cols-4 grid-cols-1 gap-8">
            {cassavaFeatures.map((item, index) => (
              <div
                key={index}
                className="group relative p-8 rounded-[2rem] border border-green-100 bg-white/70 backdrop-blur-md transition-all duration-500 hover:shadow-2xl hover:shadow-green-900/10 hover:-translate-y-3 cursor-pointer overflow-hidden"
              >
                {/* Subtle Card Glow on Hover */}
                <div className="absolute -right-4 -top-4 h-24 w-24 rounded-full bg-green-500/5 blur-2xl transition-all duration-500 group-hover:bg-green-500/20" />

                {/* Icon Wrapper */}
                <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-2xl bg-green-50 text-green-700 transition-all duration-500 group-hover:bg-green-800 group-hover:text-white group-hover:rotate-6 shadow-sm">
                  {item.icon}
                </div>

                {/* Title */}
                <h3 className="text-xl font-bold mb-4 text-neutral-900 transition-colors duration-300 group-hover:text-green-800">
                  {item.title}
                </h3>

                {/* Description */}
                <p className="text-neutral-500 text-sm leading-relaxed font-medium transition-colors duration-300 group-hover:text-neutral-700">
                  {item.description}
                </p>

                {/* Decorative Bottom Line (The "Growth" Line) */}
                <div className="absolute bottom-0 left-0 h-1.5 w-0 bg-gradient-to-r from-green-600 to-green-900 transition-all duration-500 group-hover:w-full" />
              </div>
            ))}
          </div>
        </Container>
      </div>
    </div>
  );
}

