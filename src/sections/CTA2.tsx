"use client";

import bg from "@/assets/images/cassava5.jpg";
import Button from "@/components/Button";
import Image from "next/image";

export default function CTA2() {
  const scrollToFooter = () => {
    const footer = document.getElementById("contact");
    if (footer) {
      footer.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section className="relative mx-4 my-10 md:mx-10 overflow-hidden rounded-[2.5rem] border border-green-200/50 bg-[#f8fafc] shadow-2xl shadow-green-950/10">
      {/* Background Accents: 
          Increased the saturation of these "blobs" for better visibility
      */}
      <div className="absolute -left-20 -top-20 h-80 w-80 rounded-full bg-green-300/40 blur-[100px]" />
      <div className="absolute -right-20 -bottom-20 h-96 w-96 rounded-full bg-green-800/20 blur-[120px]" />

      <div className="relative z-10 flex flex-col items-center justify-between md:flex-row md:pl-20">
        <div className="py-16 md:py-24 px-6 md:px-0">
          <div className="mb-6 inline-flex items-center rounded-full bg-green-200/50 border border-green-300/30 px-4 py-1.5 text-sm font-bold text-green-800">
            🌱 Smart Agriculture Solutions
          </div>

          <h2 className="text-4xl font-extrabold leading-[1.1] text-neutral-900 md:text-6xl max-w-xl">
            Ready to Start your <br />
            <span className="bg-gradient-to-r from-green-700 to-green-900 bg-clip-text text-transparent">
              Work with GODCUSBO?
            </span>
          </h2>

          <p className="mt-6 max-w-md text-lg leading-relaxed text-neutral-600 font-medium">
            Bridging the gap between ethical producers and global investors.
            Join the future of climate-smart business in Ethiopia.
          </p>

          <div className="mt-10 flex flex-wrap gap-5">
            {/* Primary Button: Deepened to Green-800 for high-end visibility */}
            <Button
              variant="primary"
              size="medium"
              className="!bg-green-800 !text-white shadow-xl shadow-green-900/30 transition-all hover:!bg-green-900 hover:scale-105 active:scale-95"
              onClick={() => window.open("https://cal.com", "_blank")}
            >
              Book a meeting
            </Button>

            {/* Secondary Button: Outlined with higher opacity green */}
            <Button
              variant="secondary"
              size="medium"
              className="border-2 border-green-800/30 bg-green-100/30 text-green-900 backdrop-blur-sm transition-all hover:bg-green-200/50 hover:border-green-800/50"
              onClick={scrollToFooter}
            >
              Contact Us
            </Button>
          </div>
        </div>

        {/* Graphic Section: 
            Increased the shadow depth so white elements in the SVG don't disappear
        */}
        <div className="relative p-10 md:p-12">
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="h-72 w-72 rounded-full bg-green-600/10 blur-3xl" />
          </div>
          <Image
            src={bg}
            alt="GODCUSBO salt production graphic"
            className="relative rounded-2xl z-10 w-full max-w-[480px] drop-shadow-[0_25px_60px_rgba(20,83,45,0.25)] transition-transform duration-700 hover:rotate-2 hover:scale-110"
          />
        </div>
      </div>
    </section>
  );
}
