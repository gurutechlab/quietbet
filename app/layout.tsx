import type { Metadata } from "next";
import { Geist, Geist_Mono, Great_Vibes } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const fastbetWordmark = Great_Vibes({
  variable: "--font-fastbet",
  weight: "400",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Fastbet",
  description: "Casino, sportsbook, and event markets — experience betting without boundaries.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} ${fastbetWordmark.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-rh-bg-base text-rh-text">
        {children}
      </body>
    </html>
  );
}
