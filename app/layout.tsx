import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/IvyNavbar";
import IvyFooter from "@/components/IvyFooter";
import IvyPageEffects from "@/components/IvyPageEffects";
import categoryData from "@/data";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: categoryData.common.site.metadataTitle,
  description: categoryData.common.site.metadataDescription,
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <IvyPageEffects />
        <Navbar />
        {children}
        <IvyFooter />
        </body>
    </html>
  );
}
