"use client";

import Image from "next/image";
import { motion, useInView, useMotionValue, useSpring } from "framer-motion";
import { useEffect, useRef } from "react";
import { Phone, Mail, Globe } from "lucide-react";

// Assets
import Avatar1 from "@/assets/avatar/anteneh_new.jpeg";
import Avatar2 from "@/assets/avatar/person2.jpeg";
import Avatar3 from "@/assets/avatar/person3.jpeg";
import Avatar4 from "@/assets/avatar/person4.jpeg";

// --- Animated Counter Component ---
function AnimatedNumber({
  value,
  suffix = "",
}: {
  value: number;
  suffix?: string;
}) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });
  const motionValue = useMotionValue(0);
  const springValue = useSpring(motionValue, {
    damping: 30,
    stiffness: 100,
  });

  useEffect(() => {
    if (isInView) {
      motionValue.set(value);
    }
  }, [isInView, value, motionValue]);

  useEffect(() => {
    springValue.on("change", (latest) => {
      if (ref.current) {
        (ref.current as HTMLElement).textContent =
          Intl.NumberFormat("en-US").format(Math.floor(latest)) + suffix;
      }
    });
  }, [springValue, suffix]);

  return <span ref={ref}>0{suffix}</span>;
}

const expertiseTeam = [
  {
    id: 1,
    name: "Anteneh Hailu",
    honorific: "Mr.",
    role: "Managing Partner",
    specialty: "Business and Financial Specialist",
    avatar: Avatar1,
    email: "antenehhailu2023@gmail.com",
    phones: ["+251-911-643492", "+251-975-012250"],
  },
  {
    id: 2,
    name: "Assefa Tofu",
    honorific: "PhD",
    role: "Senior Scientist",
    specialty: "Climate, Environment & Agriculture",
    avatar: Avatar4,
    email: "assefat2008@gmail.com",
    phones: ["+251-911-214572", "+251-975-012416"],
  },
  {
    id: 3,
    name: "Solomon G/Mariam",
    honorific: "Mr.",
    role: "Partner",
    specialty: "Senior Agricultural Economist",
    avatar: Avatar3,
    email: "sgmariam19@gmail.com",
    phones: ["+251-911-378925", "+251-975-012307"],
  },
  {
    id: 4,
    name: "Michael Yohannes",
    honorific: "Mr.",
    role: "D/Managing Partner",
    specialty: "Agricultural Engineer",
    avatar: Avatar2,
    email: "miyofa@gmail.com",
    phones: ["+251-911-356880", "+251-975-012512"],
  },
];

export default function Testimonials() {
  return (
    <section className="bg-[#020617] py-20 px-6 md:px-20 relative overflow-hidden">
      <div className="max-w-7xl mx-auto">
        {/* Header Section */}
        <div className="mb-16">
          <p className="text-green-500 font-bold tracking-[0.4em] text-[10px] uppercase mb-2">
            Team of Expertise
          </p>
          <h2 className="text-4xl md:text-5xl font-light text-white tracking-tight">
            Our{" "}
            <span className="font-serif italic text-green-500">
              Specialists
            </span>
          </h2>
        </div>

        {/* Team Cards - Clean and Simple */}
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">
          {expertiseTeam.map((item, index) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="bg-white/[0.02] border border-white/5 rounded-xl p-6 h-full flex flex-col"
            >
              <div className="w-14 h-14 rounded-full overflow-hidden mb-5 border border-white/10">
                <Image
                  src={item.avatar}
                  alt={item.name}
                  className="w-full h-full object-cover bg-[#020617]"
                />
              </div>

              <p className="text-[10px] text-green-500 font-bold uppercase tracking-[0.15em] mb-1">
                {item.role}
              </p>
              <h4 className="text-lg font-bold text-white">
                {item.name}{" "}
                <span className="text-neutral-500 font-normal text-sm">
                  ({item.honorific})
                </span>
              </h4>
              <p className="mt-2 text-neutral-400 text-sm flex-grow">
                {item.specialty}
              </p>

              <div className="mt-6 pt-5 border-t border-white/5 space-y-2.5">
                {item.email && (
                  <a
                    href={`mailto:${item.email}`}
                    className="flex items-center gap-3 text-xs text-neutral-400 hover:text-green-400 transition-colors"
                  >
                    <Mail size={14} className="text-green-600/70" />{" "}
                    {item.email}
                  </a>
                )}
                {item.phones.map((phone) => (
                  <a
                    key={phone}
                    href={`tel:${phone}`}
                    className="flex items-center gap-3 text-xs text-neutral-400 hover:text-green-400 transition-colors"
                  >
                    <Phone size={14} className="text-green-600/70" /> {phone}
                  </a>
                ))}
              </div>
            </motion.div>
          ))}
        </div>

        {/* THE COUNT-UP IMPACT BAR - Original Hover Restored */}
        <div className="mt-20 grid grid-cols-1 md:grid-cols-3 gap-8 py-12 border-t border-white/5">
          <div className="flex flex-col items-start group cursor-default">
            <div className="text-4xl md:text-5xl font-light text-white mb-2 group-hover:text-green-500 transition-colors">
              <AnimatedNumber value={50} suffix="+" />
            </div>
            <p className="text-[10px] font-black text-neutral-500 uppercase tracking-[0.3em]">
              Years Combined Experience
            </p>
            <div className="h-[1px] w-8 bg-green-500/40 mt-4 group-hover:w-16 group-hover:bg-green-500 transition-all duration-500" />
          </div>

          <div className="flex flex-col items-start group cursor-default">
            <div className="text-4xl md:text-5xl font-light text-white mb-2 group-hover:text-green-500 transition-colors">
              <AnimatedNumber value={4} />
            </div>
            <p className="text-[10px] font-black text-neutral-500 uppercase tracking-[0.3em]">
              Managing Partners
            </p>
            <div className="h-[1px] w-8 bg-green-500/40 mt-4 group-hover:w-16 group-hover:bg-green-500 transition-all duration-500" />
          </div>

          <div className="flex flex-col items-start group cursor-default">
            <div className="text-4xl md:text-5xl font-light text-white mb-2 group-hover:text-green-500 transition-colors">
              <AnimatedNumber value={4} />
            </div>
            <p className="text-[10px] font-black text-neutral-500 uppercase tracking-[0.3em]">
              Core Disciplines
            </p>
            <div className="h-[1px] w-8 bg-green-500/40 mt-4 group-hover:w-16 group-hover:bg-green-500 transition-all duration-500" />
          </div>
        </div>
      </div>
    </section>
  );
}
