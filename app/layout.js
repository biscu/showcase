import { Geist, Geist_Mono } from "next/font/google";
import localFont from "next/font/local";
import Script from "next/script";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const seasonMix = localFont({
  src: "../public/font/SeasonMix-Regular.woff2",
  variable: "--font-season-mix",
  weight: "400",
  style: "normal",
  display: "swap",
});

export const metadata = {
  title: "Davide Biscuso",
  description: "Senior Product Designer",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${geistSans.variable} ${geistMono.variable} ${seasonMix.variable} antialiased`}
      >
        <Script
          src="https://www.unpkg.com/spltjs@1.1.0"
          strategy="afterInteractive"
        />
        <Script
          src="https://unpkg.com/@motionone/dom/dist/motion.min.js"
          strategy="afterInteractive"
        />
        <Script
          src="https://cdn.jsdelivr.net/npm/gsap@3.13.0/dist/gsap.min.js"
          strategy="afterInteractive"
        />
        <Script
          src="https://cdn.jsdelivr.net/npm/gsap@3.13.0/dist/SplitText.min.js"
          strategy="afterInteractive"
        />
        <Script
          src="https://unpkg.com/framer-motion@11/dist/framer-motion.js"
          strategy="afterInteractive"
        />
        {children}
      </body>
    </html>
  );
}
