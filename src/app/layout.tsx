import type { Metadata } from "next";
import { Orbitron, Rajdhani, Space_Mono } from "next/font/google";
import "./globals.css";
import Cursor from "@/components/Cursor";
import { AudioProvider } from "@/context/AudioContext";

const orbitron = Orbitron({
  variable: "--font-orbitron",
  subsets: ["latin"],
});

const rajdhani = Rajdhani({
  variable: "--font-rajdhani",
  weight: ["300", "400", "500", "600", "700"],
  subsets: ["latin"],
});

const spaceMono = Space_Mono({
  variable: "--font-space-mono",
  weight: ["400", "700"],
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Toêmaæz — Quantum Soul",
  description: "Complete Immersive Artist Universe for Toêmaæz (Thomas Solis). Sacred Geometry EDM, Beat-Reactive Visualizers, and more.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${orbitron.variable} ${rajdhani.variable} ${spaceMono.variable} antialiased`}
      >
        <AudioProvider>
          <Cursor />
          {children}
        </AudioProvider>
      </body>
    </html>
  );
}
