"use client";

import { ArrowUpRight, ChevronDown } from "lucide-react";
import { useState } from "react";
import * as motion from "motion/react-client";
import { AnimatePresence } from "motion/react";

/* ---------------- TYPES ---------------- */

type InternalFooterLink = {
  type: "internal";
  name: string;
  href: string;
};

type ExternalFooterLink = {
  type: "external";
  name: string;
  href: string;
  external: true;
};

type FooterLink = InternalFooterLink | ExternalFooterLink;

type FooterSection = {
  title: string;
  links: FooterLink[];
};

/* ---------------- DATA ---------------- */

const footerLinks: FooterSection[] = [
  {
    title: "About Us",
    links: [
      { type: "internal", name: "About Us", href: "/#about-us" },
      { type: "internal", name: "Our Services", href: "/#services" },
      { type: "internal", name: "Team of Expertise", href: "/#team-of-expertise" },
      { type: "internal", name: "Partner With Us", href: "/#partner" },
      { type: "internal", name: "Contact Us", href: "/#contact" },
    ],
  },
  {
    title: "Resources",
    links: [
      { type: "internal", name: "Privacy Policy", href: "/privacy-policy" },
      { type: "internal", name: "Terms of Service", href: "/terms-of-service" },
    ],
  },
];

/* ---------------- COMPONENT ---------------- */

export default function FooterLinks() {
  const [index, setIndex] = useState<number | null>(null);

  const toggleIndex = (i: number) => {
    setIndex(index === i ? null : i);
  };

  return (
    <div className="flex flex-col gap-4 md:hidden mb-10">
      {footerLinks.map((section, i) => (
        <div key={section.title}>
          <h4
            onClick={() => toggleIndex(i)}
            className="text-neutral-300 mb-4 flex justify-between w-full bg-neutral-800 px-3 py-4 rounded-lg cursor-pointer"
          >
            <span>{section.title}</span>
            <ChevronDown
              className={`transition-transform duration-300 ${
                index === i ? "rotate-180" : ""
              }`}
            />
          </h4>

          <AnimatePresence>
            {index === i && (
              <motion.div
                initial={{ maxHeight: 0, opacity: 0, scale: 0.95 }}
                animate={{ maxHeight: 500, opacity: 1, scale: 1 }}
                exit={{ maxHeight: 0, opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.3, ease: "easeInOut" }}
                className="overflow-hidden"
              >
                <ul className="space-y-1 py-2">
                  {section.links.map((link) => (
                    <li
                      key={link.name}
                      className="bg-neutral-800 px-3 py-4 rounded-lg"
                    >
                      {link.type === "internal" ? (
                        <a
                          href={link.href}
                          className="text-neutral-300 flex gap-2 justify-between items-center hover:text-white cursor-pointer"
                        >
                          <span>{link.name}</span>
                          <ArrowUpRight className="text-neutral-500" />
                        </a>
                      ) : (
                        <a
                          href={link.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-neutral-300 flex gap-2 justify-between items-center hover:text-white"
                        >
                          <span>{link.name}</span>
                          <ArrowUpRight className="text-neutral-500" />
                        </a>
                      )}
                    </li>
                  ))}
                </ul>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      ))}
    </div>
  );
}
