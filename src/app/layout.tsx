import type { Metadata } from "next";
import { Geist } from "next/font/google";
import "./globals.css";

// next/font downloads the font at BUILD time and serves it from your own
// domain, so visitors never wait on a request to Google. Same "print the
// menu ahead of time" idea as static pages.
const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

// Metadata is what Google and link previews (iMessage, Facebook) read.
// It is part of the shop sign, so it matters as much as the hero headline.
export const metadata: Metadata = {
  title: "CleverStock | Inventory for small food shops",
  description:
    "Simple inventory for dessert, banh mi and boba shops in Edmonton. Works with Clover, runs on your staff's phones.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className={`${geistSans.variable} antialiased`}>{children}</body>
    </html>
  );
}
