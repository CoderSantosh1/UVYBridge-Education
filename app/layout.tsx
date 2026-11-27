import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/IvyNavbar";
import IvyFooter from "@/components/IvyFooter";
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
      suppressHydrationWarning
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        {/* Enables reveal animations before first paint (skipped for reduced motion) */}
        <script
          dangerouslySetInnerHTML={{
            __html:
              "try{var d=document.documentElement;if(!matchMedia('(prefers-reduced-motion: reduce)').matches){d.classList.add('ivy-anim');setTimeout(function(){if(!d.classList.contains('ivy-ready'))d.classList.remove('ivy-anim')},4000)}}catch(e){}",
          }}
        />
        <Navbar />
        {children}
        <IvyFooter />
      </body>
    </html>
  );
}
