"use client";

import Image from "next/image";
import Header from "./Header";
import Img from "@/assets/images/Graphic.jpg";
import Group from "@/assets/images/another_one.jpg";
import Group2 from "@/assets/images/cassava_imggg.jpg";
import Icon1 from "@/assets/icons/phone-svgrepo-com.svg";
import Icon2 from "@/assets/icons/icon2.svg";
import Icon3 from "@/assets/icons/location-shop-online-svgrepo-com.svg";
import Icon4 from "@/assets/icons/google_meet.svg";

const contactItems = [
  { id: 1, icon: Icon1, href: "tel:+251900000000", label: "Call Us" },
  { id: 2, icon: Icon2, href: "mailto:afdhersaltproduction@gmail.com", label: "Email Us" },
  { id: 3, icon: Icon3, href: "#", label: "Find Us" },
  { id: 4, icon: Icon4, href: "https://cal.com/", label: "Book Meeting" },
];

export default function SectionTwo() {
  const missionList = [
    "Promote technology-enabled production.",
    "Strengthen input systems.",
    "Facilitate agro-industrialization.",
    "Create inclusive employment opportunities.",
  ];

  return (
    <section className="relative py-24 bg-[#f8fafc] overflow-hidden">
      {/* Background Aesthetic Blobs */}
      <div className="absolute -left-20 top-20 h-96 w-96 rounded-full bg-green-200/20 blur-[120px]" />
      <div className="absolute -right-20 bottom-20 h-96 w-96 rounded-full bg-green-100/30 blur-[120px]" />

      <Header
        title="Who We Are"
        subtitle="Afdher Walaalaha Salt Production and General Trading Cooperative produces quality salt from Godusbo for customers across Ethiopia."
      />

      <div className="max-w-7xl mx-auto px-6 mt-16 grid grid-cols-12 gap-6">
        {/* CARD 1: THE MISSION */}
        <div className="col-span-12 lg:col-span-8 group relative rounded-[3rem] bg-white border border-green-100 overflow-hidden shadow-sm hover:shadow-2xl hover:shadow-green-900/10 transition-all duration-700">
          <div className="grid md:grid-cols-5 h-full">
            <div className="md:col-span-3 p-10 md:p-14 relative z-10 bg-white">
              <div className="mb-6 inline-flex items-center rounded-full bg-green-50 px-3 py-1 text-xs font-bold text-green-700 border border-green-100">
                OUR MISSION
              </div>
              <h3 className="text-3xl font-extrabold text-neutral-900 mb-8">
                Building a <span className="text-green-700">Sustainable</span>{" "}
                Future
              </h3>
              <ul className="grid grid-cols-1 gap-y-4">
                {missionList.map((item, i) => (
                  <li key={i} className="flex items-start gap-3 group/li">
                    <span className="h-5 w-5 rounded-full bg-green-100 flex items-center justify-center shrink-0 mt-0.5 group-hover/li:bg-green-700 transition-colors">
                      <div className="h-1.5 w-1.5 rounded-full bg-green-700 group-hover/li:bg-white" />
                    </span>
                    <p className="text-base font-semibold text-neutral-600 group-hover/li:text-neutral-900 transition-colors">
                      {item}
                    </p>
                  </li>
                ))}
              </ul>
            </div>
            <div className="md:col-span-2 relative min-h-[300px] overflow-hidden">
              <Image
                src={Img}
                fill
                className="object-cover transition-transform duration-1000 group-hover:scale-110"
                alt="Agriculture"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-white via-transparent to-transparent md:block hidden" />
            </div>
          </div>
        </div>

        {/* CARD 2: QUICK CONTACTS */}
        <div className="col-span-12 md:col-span-6 lg:col-span-4 flex flex-col gap-6">
          <div className="flex-1 rounded-[3rem] bg-green-800 p-10 text-white relative overflow-hidden group shadow-xl">
            <div className="absolute -right-10 -top-10 h-40 w-40 bg-white/10 rounded-full blur-3xl group-hover:scale-150 transition-all duration-1000" />
            <h4 className="text-2xl font-bold mb-8 relative z-10">
              Connect With Us
            </h4>
            <div className="grid grid-cols-2 gap-4 relative z-10">
              {contactItems.map((item) => (
                <a
                  key={item.id}
                  href={item.href}
                  className="flex flex-col items-center justify-center bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl py-6 transition-all hover:bg-white hover:text-green-900 group/icon"
                >
                  <Image
                    src={item.icon}
                    alt={item.label}
                    className="w-7 h-7 mb-3 group-hover/icon:scale-110 transition-transform"
                  />
                  <span className="text-[10px] font-extrabold uppercase tracking-widest">
                    {item.label}
                  </span>
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* CARD 3: VISION */}
        <div className="col-span-12 md:col-span-6 lg:col-span-7 group relative rounded-[3rem] bg-neutral-900 overflow-hidden shadow-2xl min-h-[400px]">
          <Image
            src={Group}
            fill
            className="object-cover opacity-60 group-hover:opacity-40 transition-all duration-1000 group-hover:scale-105"
            alt="Vision"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent" />
          <div className="relative z-10 p-10 md:p-14 h-full flex flex-col justify-end">
            <div className="mb-4 inline-flex items-center rounded-full bg-green-500/20 backdrop-blur-md px-3 py-1 text-xs font-bold text-green-400 border border-green-400/30 w-fit">
              OUR VISION
            </div>
            <h3 className="text-3xl md:text-4xl font-bold text-white max-w-2xl leading-tight">
              To lead agricultural innovation and{" "}
              <span className="text-green-400 underline decoration-green-400/30 underline-offset-8">
                value-chain transformation
              </span>{" "}
              in Africa through sustainability and market-driven solutions.
            </h3>
          </div>
        </div>

        {/* CARD 4: THE CROP */}
        <div className="col-span-12 lg:col-span-5 group relative rounded-[3rem] overflow-hidden border border-green-100 bg-white shadow-sm hover:shadow-2xl transition-all duration-700 min-h-[400px]">
          <Image
            src={Group2}
            fill
            className="object-cover transition-transform duration-1000 group-hover:scale-110"
            alt="Focus"
          />
          <div className="absolute bottom-8 left-8 right-8 p-6 bg-white/90 backdrop-blur-lg rounded-[2rem] border border-white/50 shadow-xl transform translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-500">
            <p className="text-green-900 font-bold text-center text-sm tracking-wide">
              Growing Excellence in Ethiopia
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
