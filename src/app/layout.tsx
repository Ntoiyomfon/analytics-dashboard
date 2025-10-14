"use client"
import type { Metadata } from "next";
import { Geologica } from "next/font/google";
import "./globals.css";

const geist = Geologica({ subsets: ["latin"] });

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${geist.className} dark bg-[#020817]`}>{children}</body>
    </html>
  );
}