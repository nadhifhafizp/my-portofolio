import type { Metadata, Viewport } from "next";
import { Caveat, Fraunces, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-jakarta",
  weight: ["400", "500", "600", "700", "800"],
  display: "swap",
});

const fraunces = Fraunces({
  subsets: ["latin"],
  variable: "--font-fraunces",
  weight: ["700", "800", "900"],
  display: "swap",
});

const caveat = Caveat({
  subsets: ["latin"],
  variable: "--font-caveat",
  weight: ["700"],
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: "#FAF6EE",
  colorScheme: "light",
};

export const metadata: Metadata = {
  title: "Nadhif Hafiz Pradiptya | Full-Stack Developer & Visual Editor",
  description:
    "Personal portfolio of Nadhif Hafiz Pradiptya: Full-Stack Web Developer (Next.js, Golang, Web AR, IoT) and BNSP-certified Video Editor & Graphic Designer.",
  keywords: [
    "Nadhif Hafiz Pradiptya",
    "Full-Stack Developer",
    "Next.js Developer",
    "Golang",
    "Web AR",
    "IoT",
    "Video Editor",
    "Portfolio",
  ],
  authors: [{ name: "Nadhif Hafiz Pradiptya" }],
  openGraph: {
    title: "Nadhif Hafiz Pradiptya | Full-Stack Developer & Visual Editor",
    description:
      "Full-Stack Web Developer (Next.js, Golang, Web AR, IoT) and BNSP-certified Video Editor & Graphic Designer.",
    type: "website",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "Nadhif Hafiz Pradiptya | Full-Stack Developer & Visual Editor",
    description:
      "Full-Stack Web Developer (Next.js, Golang, Web AR, IoT) and BNSP-certified Video Editor & Graphic Designer.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body
        className={`${plusJakartaSans.variable} ${fraunces.variable} ${caveat.variable} font-sans bg-[#FAF6EE] text-[#18181B] antialiased selection:bg-[#1D4ED8] selection:text-white`}
      >
        {children}
      </body>
    </html>
  );
}
