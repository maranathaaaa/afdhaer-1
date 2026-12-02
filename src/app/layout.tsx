import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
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
        className={`${inter.variable} selection:text-white selection:bg-black`}
      >
        {children}
      </body>
    </html>
  );
}
