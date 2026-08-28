import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata = {
  title: "ViralPost.ai — AI LinkedIn Post Generator & Creator Studio",
  description: "Craft viral, high-converting LinkedIn posts, scroll-stopping hooks, and test dwell-time formatting with our AI LinkedIn Creator Studio.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased bg-slate-100/70 text-slate-900 selection:bg-blue-500 selection:text-white`}
      >
        {children}
      </body>
    </html>
  );
}
