import type { Metadata } from "next";
import { Geist, Geist_Mono, Inter } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
});

export const metadata: Metadata = {
  title: "Aaron's Gallery - Front-end Engineer & Storyteller",
  description: "I'm Aaron, a senior front-end engineer who enjoys turning complex systems into clear, usable experiences. This gallery is a record of how I think, what I build, and what I notice along the way.",
  keywords: ["Aaron", "front-end engineer", "AI tools", "storytelling", "engineering", "gallery", "portfolio"],
  authors: [{ name: "Aaron" }],
  creator: "Aaron",
  openGraph: {
    title: "Aaron's Gallery - Front-end Engineer & Storyteller",
    description: "I work at the intersection of engineering, AI tools, and storytelling. This gallery is a record of how I think, what I build, and what I notice along the way.",
    type: "website",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "Aaron's Gallery - Front-end Engineer & Storyteller",
    description: "I work at the intersection of engineering, AI tools, and storytelling. This gallery is a record of how I think, what I build, and what I notice along the way.",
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
        className={`${inter.variable} ${geistSans.variable} ${geistMono.variable} antialiased font-sans`}
      >
        {children}
      </body>
    </html>
  );
}
