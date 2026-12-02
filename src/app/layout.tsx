import type { Metadata } from "next";
import { Noto_Sans_Ethiopic, Poppins } from "next/font/google";
import "./globals.css";
import BackToTop from "@/components/BackToTop";

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
  variable: "--font-poppins",
});

const notoSansEthiopic = Noto_Sans_Ethiopic({
  subsets: ["ethiopic"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
  variable: "--font-ethiopic",
});

export const metadata: Metadata = {
  title: "GODCUSBO | High Quality Salt from Godusbo, Ethiopia",
  description: "Member-owned salt producer in Godusbo, Somali Region. Iodized edible, industrial and livestock salt.",
  icons: {
    icon: "/godcusbo/logo.png",
    shortcut: "/godcusbo/logo.png",
    apple: "/godcusbo/logo.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${poppins.variable} ${notoSansEthiopic.variable} selection:text-white selection:bg-black`}
      >
        {children}
        <BackToTop />
      </body>
    </html>
  );
}
