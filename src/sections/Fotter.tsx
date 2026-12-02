"use client";

import { useState } from "react";
import Logo from "@/assets/images/Logo.webp";
import FacebookIcon from "@/assets/icons/facebook.svg";
import TwitterIcon from "@/assets/icons/twitter.svg";
import LinkedinIcon from "@/assets/icons/linkedin.svg";
import InstagramIcon from "@/assets/icons/instagram.svg";

import Button from "@/components/Button";
import Image from "next/image";
import { animateScroll as scroll } from "react-scroll";
import FooterLinks from "./FooterLinks";
import {
    ArrowUpRight,
    ChevronUp,
    ShieldCheck,
    Scale,
    MapPin,
    Mail,
    Phone as PhoneIcon,
    Copy,
    Check,
} from "lucide-react";

export default function Footer() {
    const [copiedIndex, setCopiedIndex] = useState<number | null>(null);

    const phoneNumbers = [
        "+251-900-000-000 - Institution Line",
    ];
    const institutionEmail = "afdhersaltproduction@gmail.com";
    const headOfficeMapUrl = "https://www.google.com/maps/place/Addis+Ababa,+Ethiopia/";
    const navigationLinks = [
        { name: "About Us", href: "/#about-us" },
        { name: "Our Services", href: "/#services" },
        { name: "Team of Expertise", href: "/#team-of-expertise" },
        { name: "Partner With Us", href: "/#partner" },
        { name: "Contact Us", href: "/#contact" },
    ];

    const handleCopy = (text: string, index: number) => {
        // Extract only the phone number part (anything before the dash)
        const numberOnly = text.split(" - ")[0].trim();

        navigator.clipboard.writeText(numberOnly);
        setCopiedIndex(index);

        // Reset the "Check" icon back to "Copy" after 2 seconds
        setTimeout(() => setCopiedIndex(null), 2000);
    };

    return (
        <footer className="relative bg-[#020617] text-white pt-24 pb-12 overflow-hidden">
            {/* Aesthetic Accents */}
            <div className="absolute top-0 left-0 w-full h-px bg-gradient-r from-transparent via-green-600/40 to-transparent" />
            <div className="absolute -top-24 -left-24 w-96 h-96 bg-green-900/10 blur-[150px] rounded-full" />
            <div className="absolute bottom-0 right-0 w-64 h-64 bg-green-800/5 blur-[100px] rounded-full" />

            <div className="max-w-7xl mx-auto px-6 lg:px-10 relative z-10">
                {/* TOP SECTION: LOGO & ACTION */}
                <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-20 gap-10">
                    <div
                        className="group cursor-pointer"
                        onClick={() => scroll.scrollToTop({ duration: 800 })}
                    >
                        <div className="bg-green-600 hover:bg-green-500 border-none p-4 rounded-2xl inline-block shadow-2xl shadow-green-900/40 transition-all duration-300 hover:-translate-y-1 hover:shadow-green-800/50">
                            <Image
                                src={Logo}
                                alt="GODCUSBO Logo"
                                className="h-10 md:h-12 w-auto brightness-110 contrast-125"
                            />
                        </div>
                        <div className="mt-6 flex items-center gap-3">
                            <span className="h-px w-8 bg-green-500/50"></span>
                            <p className="text-green-500 font-black tracking-[0.4em] text-[10px] uppercase">
                                GODCUSBO
                            </p>
                        </div>
                    </div>

                    <div className="flex flex-col items-start md:items-end">
                        <h4 className="text-3xl md:text-4xl font-extrabold mb-6 tracking-tight text-left md:text-right">
                            Ready to{" "}
                            <span className="text-green-500 italic">
                                invest?
                            </span>
                        </h4>
                        <div className="flex items-center gap-4">
                            <Button
                                variant="primary"
                                className="bg-green-600 hover:bg-green-500 border-none px-10 py-5 rounded-2xl flex items-center gap-3 group shadow-2xl shadow-green-900/40 transition-all active:scale-95"
                                onClick={() =>
                                    window.open("https://cal.com", "_blank")
                                }
                            >
                                <span className="font-bold uppercase tracking-wider text-sm">
                                    Partner With Us
                                </span>
                                <ArrowUpRight
                                    size={20}
                                    className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform"
                                />
                            </Button>

                            <button
                                onClick={() =>
                                    scroll.scrollToTop({ duration: 1000 })
                                }
                                className="p-5 rounded-2xl bg-white/5 border border-white/10 hover:border-green-500/50 hover:bg-green-500/10 transition-all group flex flex-col items-center justify-center"
                                aria-label="Back to home"
                            >
                                <ChevronUp
                                    size={24}
                                    className="group-hover:-translate-y-1 transition-transform text-green-500"
                                />
                            </button>
                        </div>
                    </div>
                </div>

                {/* MAIN GRID */}
                <div className="hidden md:grid grid-cols-12 gap-12 border-t border-white/5 pt-16">
                    {/* Navigation */}
                    <div className="col-span-3">
                        <p className="text-green-500/50 font-bold text-[10px] uppercase tracking-[0.3em] mb-8">
                            Navigation
                        </p>
                        <ul className="space-y-4">
                            {navigationLinks.map((item) => (
                                <li
                                    key={item.name}
                                    className="group flex items-center gap-2"
                                >
                                    <div className="h-1 w-0 bg-green-500 group-hover:w-4 transition-all duration-300 rounded-full" />
                                    <a
                                        href={item.href}
                                        className="text-neutral-400 hover:text-white transition-colors cursor-pointer text-base font-semibold"
                                    >
                                        {item.name}
                                    </a>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Contact Information */}
                    <div className="col-span-3">
                        <p className="text-green-500/50 font-bold text-[10px] uppercase tracking-[0.3em] mb-8">
                            Direct Lines
                        </p>
                        <div className="space-y-6">
                            <div>
                                <div className="flex items-center gap-2 mb-3">
                                    <PhoneIcon
                                        size={14}
                                        className="text-green-500"
                                    />
                                    <p className="text-[10px] text-neutral-500 uppercase font-bold">
                                        Call Us
                                    </p>
                                </div>
                                <div className="grid grid-cols-1 gap-3">
                                    {phoneNumbers.map((num, idx) => (
                                        <div
                                            key={idx}
                                            className="group/item flex items-center gap-2"
                                        >
                                            <a
                                                href={`tel:${num.split(" - ")[0].trim()}`}
                                                className="text-neutral-300 hover:text-green-400 font-bold transition-colors text-sm"
                                            >
                                                {num}
                                            </a>
                                            <button
                                                onClick={() =>
                                                    handleCopy(num, idx)
                                                }
                                                className="p-1.5 rounded-md bg-white/5 border border-white/10 hover:bg-green-500/20 hover:border-green-500/50 transition-all opacity-0 group-hover/item:opacity-100"
                                                title="Copy Number"
                                            >
                                                {copiedIndex === idx ? (
                                                    <Check
                                                        size={12}
                                                        className="text-green-500"
                                                    />
                                                ) : (
                                                    <Copy
                                                        size={12}
                                                        className="text-neutral-500 group-hover/item:text-green-400"
                                                    />
                                                )}
                                            </button>
                                        </div>
                                    ))}
                                </div>
                            </div>
                            <div>
                                <div className="flex items-center gap-2 mb-2">
                                    <Mail
                                        size={14}
                                        className="text-green-500"
                                    />
                                    <p className="text-[10px] text-neutral-500 uppercase font-bold">
                                        Email
                                    </p>
                                </div>
                                <a
                                    href={`mailto:${institutionEmail}`}
                                    className="text-neutral-300 hover:text-green-400 font-bold transition-colors text-sm"
                                >
                                    {institutionEmail}
                                </a>
                            </div>
                        </div>
                    </div>

                    {/* Head Office & Socials */}
                    <div className="col-span-3">
                        <p className="text-green-500/50 font-bold text-[10px] uppercase tracking-[0.3em] mb-8">
                            Head Office
                        </p>
                        <a
                            href={headOfficeMapUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="flex items-start gap-3 mb-8 group"
                        >
                            <MapPin
                                size={18}
                                className="text-green-500 shrink-0 mt-1 group-hover:scale-110 transition-transform"
                            />
                            <address className="not-italic text-neutral-400 leading-relaxed font-semibold">
                                Addis Ababa <br />
                                Ethiopia
                            </address>
                        </a>

                        <p className="text-green-500/50 font-bold text-[10px] uppercase tracking-[0.3em] mb-4">
                            Follow Us
                        </p>
                        <div className="flex gap-4">
                            {[
                                FacebookIcon,
                                TwitterIcon,
                                LinkedinIcon,
                                InstagramIcon,
                            ].map((icon, i) => (
                                <a
                                    key={i}
                                    href="#"
                                    className="w-10 h-10 rounded-full bg-neutral-900 border border-white/5 flex items-center justify-center hover:bg-green-600 hover:border-green-500 hover:-translate-y-1 transition-all"
                                >
                                    <Image
                                        src={icon}
                                        alt="Social"
                                        className="w-4 h-4 invert opacity-70"
                                    />
                                </a>
                            ))}
                        </div>
                    </div>

                    {/* Legal Info */}
                    <div className="col-span-3 flex flex-col items-end">
                        <p className="text-green-500/50 font-bold text-[10px] uppercase tracking-[0.3em] mb-8 w-full text-right">
                            Resources
                        </p>
                        <div className="space-y-4 w-full">
                            {[
                                { name: "Privacy Policy", icon: ShieldCheck, href: "/privacy-policy" },
                                { name: "Terms of Service", icon: Scale, href: "/terms-of-service" },
                            ].map((doc) => (
                                <a
                                    key={doc.name}
                                    href={doc.href}
                                    className="flex items-center justify-between p-4 rounded-xl border border-white/5 hover:bg-white/5 hover:border-green-500/30 transition-all group"
                                >
                                    <div className="flex items-center gap-3">
                                        <doc.icon
                                            size={18}
                                            className="text-neutral-500 group-hover:text-green-500 transition-colors"
                                        />
                                        <span className="text-sm font-bold text-neutral-400 group-hover:text-white transition-colors">
                                            {doc.name}
                                        </span>
                                    </div>
                                    <ArrowUpRight
                                        size={14}
                                        className="text-neutral-600 group-hover:text-green-500 opacity-0 group-hover:opacity-100 transition-all"
                                    />
                                </a>
                            ))}
                        </div>
                    </div>
                </div>

                {/* Mobile Accordion */}
                <div className="md:hidden">
                    <FooterLinks />
                </div>

                {/* FINAL CREDITS */}
                <div className="mt-20 pt-10 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-8 text-[11px] font-black uppercase tracking-[0.2em]">
                    <div className="text-neutral-500 flex items-center gap-6 flex-wrap justify-center">
                        <span className="hover:text-green-500 transition-colors cursor-pointer tracking-widest">
                            Sustainability Report 2026
                        </span>
                        <span className="h-1 w-1 bg-neutral-800 rounded-full hidden md:block"></span>
                        <span className="hover:text-green-500 transition-colors cursor-pointer tracking-widest">
                            Ethics Charter
                        </span>
                        <span className="h-1 w-1 bg-neutral-800 rounded-full hidden md:block"></span>
                        <span className="text-neutral-600">
                            Addis Ababa, Ethiopia
                        </span>
                    </div>

                    <p className="text-neutral-600">
                        &copy; {new Date().getFullYear()} GODCUSBO.
                        Crafted by{" "}
                        <a
                            href="https://eurekabab1.vercel.app/"
                            target="_blank"
                            className="text-neutral-300 hover:text-green-500 underline decoration-green-500/30 underline-offset-4 transition-all"
                        >
                            Eureka
                        </a>
                    </p>
                </div>
            </div>
        </footer>
    );
}
