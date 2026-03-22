import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

export const metadata: Metadata = {
  title: "Zimo Si — Software Engineer",
  description:
    "M.Eng. CS at Cornell Tech. Software engineer focused on distributed systems, backend infrastructure, and AI applications.",
  openGraph: {
    title: "Zimo Si — Software Engineer",
    description:
      "M.Eng. CS at Cornell Tech. Software engineer focused on distributed systems, backend infrastructure, and AI applications.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} scroll-smooth`}>
      <body className="bg-[#0a0a0f] text-white antialiased">
        <Navbar />
        {children}
      </body>
    </html>
  );
}
