"use client";

import * as motion from "motion/react-client";
import Image from "next/image";
import React from "react";

// Assets
import Adama from "@/assets/logos/Adama.jpg";
import Addis from "@/assets/logos/Addis.png";
import Baura from "@/assets/logos/Bauraulogo.jpg";
import Bejai from "@/assets/logos/bejai.jpg";
import Carand from "@/assets/logos/carand.jpg";
import Cassava from "@/assets/logos/cassava.jpg";
import Eccpesa from "@/assets/logos/ECCPESA.jpg";
import Ecnajing from "@/assets/logos/ECNajing.jpg";
import Evm from "@/assets/logos/evm.png";
import Fao from "@/assets/logos/fao.jpg";
import Kubota from "@/assets/logos/kubota.jpg";
import LoveEthio from "@/assets/logos/loveethio.jpg";
import Lumuba from "@/assets/logos/lumuba.jpg";
import Moae from "@/assets/logos/moae.jpg";
import Nyala from "@/assets/logos/nyala.jpg";

const logos = [
    { name: "Adama", image: Adama },
    { name: "Addis", image: Addis },
    { name: "Baura", image: Baura },
    { name: "Bejai", image: Bejai },
    { name: "Carand", image: Carand },
    { name: "Cassava", image: Cassava },
    { name: "Eccpesa", image: Eccpesa },
    { name: "Ecnajing", image: Ecnajing },
    { name: "Evm", image: Evm },
    { name: "Fao", image: Fao },
    { name: "Kubota", image: Kubota },
    { name: "LoveEthio", image: LoveEthio },
    { name: "Lumuba", image: Lumuba },
    { name: "Moae", image: Moae },
    { name: "Nyala", image: Nyala },
];

export default function LogoTwicker() {
    return (
        <section className="py-24 bg-white overflow-hidden">
            <div className="container mx-auto px-6">
                
                {/* Clean Editorial Header */}
                <div className="flex flex-col items-center mb-12">
                    <div className="flex items-center gap-3 mb-4">
                        <span className="h-[2px] w-6 bg-green-500"></span>
                        <p className="text-neutral-900 font-bold tracking-[0.4em] text-[10px] uppercase">
                            Our Partners
                        </p>
                        <span className="h-[2px] w-6 bg-green-500"></span>
                    </div>
                    <h2 className="text-3xl md:text-5xl font-light text-neutral-900 text-center tracking-tight leading-none">
                        Strategic <span className="font-serif italic text-green-600 underline decoration-green-500/20 underline-offset-8">Alliances</span>
                    </h2>
                </div>

                {/* The "Green Stylized" Container */}
                <div className="relative max-w-7xl mx-auto">
                    
                    {/* The Green Accent Frame */}
                    <div className="relative z-10 rounded-[2.5rem] border-2 border-green-500/10 bg-white shadow-[0_20px_50px_-12px_rgba(34,197,94,0.1)] overflow-hidden">
                        
                        {/* Decorative Corner Accents */}
                        <div className="absolute top-0 left-0 w-8 h-8 border-t-4 border-l-4 border-green-500 rounded-tl-[2rem] z-20"></div>
                        <div className="absolute bottom-0 right-0 w-8 h-8 border-b-4 border-r-4 border-green-500 rounded-br-[2rem] z-20"></div>

                        {/* Fading Edge Overlays */}
                        <div className="absolute inset-y-0 left-0 w-32 bg-gradient-to-r from-white via-white/40 to-transparent z-20 pointer-events-none" />
                        <div className="absolute inset-y-0 right-0 w-32 bg-gradient-to-l from-white via-white/40 to-transparent z-20 pointer-events-none" />

                        <div className="flex py-14">
                            <motion.div
                                className="flex items-center shrink-0"
                                animate={{ x: ["0%", "-50%"] }}
                                transition={{
                                    x: {
                                        duration: 35, 
                                        repeat: Infinity,
                                        ease: "linear",
                                    },
                                }}
                            >
                                {/* Logos in their original vibrant colors */}
                                {[...logos, ...logos].map((logo, index) => (
                                    <div
                                        key={index}
                                        className="flex items-center px-10 md:px-14 shrink-0"
                                    >
                                        <Image
                                            src={logo.image}
                                            alt={logo.name}
                                            className="h-10 md:h-14 w-auto object-contain transition-transform duration-300"
                                            priority
                                        />
                                    </div>
                                ))}
                            </motion.div>
                        </div>
                    </div>

                    {/* Industrial Bottom Badge */}
                    <div className="flex justify-center -mt-4 relative z-30">
                        <div className="bg-green-600 text-white px-6 py-2 rounded-full text-[10px] font-black uppercase tracking-[0.2em] shadow-lg shadow-green-600/30">
                            Global Supply Chain Network
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}