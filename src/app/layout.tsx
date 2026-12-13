
import type { Metadata } from "next";
import { Plus_Jakarta_Sans, Space_Grotesk } from "next/font/google";
import "./globals.css";

import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const jakarta = Plus_Jakarta_Sans({
  variable: "--font-jakarta",
  subsets: ["latin"],
  display: "swap",
});

const space = Space_Grotesk({
  variable: "--font-space",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Mehmood Ul Haq | Full-Stack Web Developer",
    template: "%s | Mehmood Ul Haq",
  },
  description:
    "Portfolio of Mehmood Ul Haq, a Full-Stack Web Developer building modern web applications with Next.js, React, TypeScript and Node.js.",
  keywords: [
    "Mehmood Ul Haq",
    "Full-Stack Web Developer",
    "Next.js Developer",
    "React Developer",
    "Node.js Developer",
    "Web Developer Portfolio",
  ],
  authors: [{ name: "Mehmood Ul Haq" }],
  openGraph: {
    title: "Mehmood Ul Haq | Full-Stack Web Developer",
    description:
      "Explore my projects, technical skills and web development services.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${jakarta.variable} ${space.variable} h-full antialiased`}
    >
      <body className="flex min-h-screen flex-col">
        <div id="top" />
        <Navbar />

        <main className="flex-1">
          {children}
        </main>

        <Footer />
      </body>
    </html>
  );
}
