"use client";

import Image from "next/image";
import Logo from "@/assets/images/Logo.webp";
import Notification from "./Notification";
import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Link as ScrollLink, animateScroll as scroll } from "react-scroll";
import { Menu, X, ArrowRight } from "lucide-react";

const navigationLinks = [
  { name: "About Us", to: "about-us" },
  { name: "Our Services", to: "services" },
  { name: "Help", to: "cta" },
  { name: "Partner With Us", to: "partner" },
  { name: "Contact Us", to: "contact" },
];

export default function NavBar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  // Effect to handle scroll styling
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <section
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-500 ${
        scrolled
          ? "bg-white/80 backdrop-blur-xl shadow-[0_8px_30px_rgb(0,0,0,0.04)] py-1"
          : "bg-white py-3"
      }`}
    >
      {/* Top Notification Bar */}
      <div
        className={`transition-all duration-500 overflow-hidden ${scrolled ? "max-h-0 opacity-0" : "max-h-20 opacity-100"}`}
      >
        <Notification />
      </div>

      {/* Mobile Overlay */}
      <AnimatePresence>
        {open && (
          <motion.div
            className="fixed inset-0 bg-green-950/20 backdrop-blur-sm z-40 md:hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setOpen(false)}
          />
        )}
      </AnimatePresence>

      {/* Mobile Sidebar (App-Style Drawer) */}
      <AnimatePresence>
        {open && (
          <motion.aside
            className="fixed top-0 right-0 w-[80%] h-full bg-white z-50 shadow-2xl p-8 md:hidden flex flex-col"
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", damping: 25, stiffness: 200 }}
          >
            <div className="flex justify-between items-center mb-12">
              <Image src={Logo} alt="Logo" className="h-10 w-auto" />
              <button
                onClick={() => setOpen(false)}
                className="p-2 bg-neutral-100 rounded-full text-neutral-600"
              >
                <X size={20} />
              </button>
            </div>

            <nav className="flex-1">
              <ul className="space-y-6">
                {navigationLinks.map((link, i) => (
                  <motion.li
                    key={link.name}
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.1 }}
                  >
                    <ScrollLink
                      to={link.to}
                      smooth={true}
                      duration={800}
                      offset={-100}
                      className="text-2xl font-bold text-neutral-900 flex items-center justify-between group"
                      onClick={() => setOpen(false)}
                    >
                      {link.name}
                      <ArrowRight className="text-green-600 opacity-0 group-hover:opacity-100 -translate-x-4 group-hover:translate-x-0 transition-all" />
                    </ScrollLink>
                  </motion.li>
                ))}
              </ul>
            </nav>

            <div className="pt-8 border-t border-neutral-100">
              <p className="text-sm text-neutral-400 font-medium">
                © 2026 GODCUSBO
              </p>
            </div>
          </motion.aside>
        )}
      </AnimatePresence>

      {/* Main Navbar Row */}
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
        {/* Logo Section */}
        <div className="flex-shrink-0">
          <Image
            src={Logo}
            alt="Logo"
            priority
            className={`transition-all duration-500 cursor-pointer ${scrolled ? "h-10" : "h-14"} w-auto`}
            onClick={() => scroll.scrollToTop({ duration: 800 })}
          />
        </div>

        {/* Center Nav Links (Desktop) */}
        <nav className="hidden lg:flex items-center bg-neutral-100/50 border border-neutral-200/50 px-2 py-1.5 rounded-full backdrop-blur-sm">
          <ul className="flex items-center">
            {navigationLinks.map((link) => (
              <li key={link.name}>
                <ScrollLink
                  to={link.to}
                  smooth={true}
                  duration={1000}
                  offset={-100}
                  className="px-5 py-2 text-[14px] font-bold text-neutral-700 hover:text-green-800 transition-all cursor-pointer relative group block"
                >
                  {link.name}
                  {/* Animated underline pill */}
                  <span className="absolute inset-x-2 bottom-1 h-0.5 bg-green-700 scale-x-0 group-hover:scale-x-100 transition-transform origin-center rounded-full" />
                </ScrollLink>
              </li>
            ))}
          </ul>
        </nav>

        {/* Right Side: Action Button */}
        <div className="flex items-center gap-4">
          <ScrollLink to="contact" smooth={true} className="hidden md:block">
            <button className="bg-green-800 text-white px-6 py-2.5 rounded-full text-sm font-bold hover:bg-green-900 transition-all hover:shadow-lg hover:shadow-green-900/20 active:scale-95">
              Get Started
            </button>
          </ScrollLink>

          {/* Mobile Hamburger */}
          <button
            className="lg:hidden p-2 text-neutral-900 hover:bg-neutral-100 rounded-xl transition-colors"
            aria-label="Menu"
            onClick={() => setOpen(true)}
          >
            <Menu size={28} />
          </button>
        </div>
      </div>
    </section>
  );
}
