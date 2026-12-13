import type { Metadata } from "next";
import type { ReactNode } from "react";
import { Poppins } from "next/font/google";
import "./globals.css";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import { StarsBackground } from "./components/stars-background";
import MotionProvider from "./components/MotionProvider";
import CursorTrail from "./components/CursorTrail";

const poppins = Poppins({
  weight: ["300", "400", "500", "600", "700"],
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Darsh Patel | Personal Portfolio",
  description:
    "Darsh Patel's personal portfolio showcasing skills, projects, and experiences",
  keywords: "Darsh Patel, portfolio, web developer, computer science, UMBC",
  authors: [{ name: "Darsh Patel" }],
  icons: {
    icon: "/darsh_pfp.png",
  },
};

export const viewport = { width: "device-width", initialScale: 1 };

export default function RootLayout({
  children,
}: Readonly<{
  children: ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth" data-scroll-behavior="smooth">
      <body className={`${poppins.className} antialiased relative`}>
        <MotionProvider>
          <a className="skip-link" href="#main-content">
            Skip to content
          </a>
          <StarsBackground className="z-0" />
          <CursorTrail />
          <Navbar />
          <main id="main-content" className="relative z-10">
            {children}
          </main>
          <Footer />
        </MotionProvider>
      </body>
    </html>
  );
}
