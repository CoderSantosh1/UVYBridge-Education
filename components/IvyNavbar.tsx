"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { site } from "@/data";
import type { IvybridgeBrandData, IvybridgeHeaderData } from "@/data";

const brand: IvybridgeBrandData = site.brand;
const header: IvybridgeHeaderData = site.navbar;
const navLinks = header.navItems;

function PhoneIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-[22px] w-[22px]" fill="currentColor" aria-hidden="true">
      <path d="M6.600 10.800a15 15 0 0 0 6.600 6.600l2.200-2.200a1 1 0 0 1 1-.25 11.400 11.400 0 0 0 3.600.6 1 1 0 0 1 1 1V20a1 1 0 0 1-1 1A17 17 0 0 1 3 4a1 1 0 0 1 1-1h3.500a1 1 0 0 1 1 1c0 1.300.2 2.500.6 3.600a1 1 0 0 1-.25 1l-2.250 2.200Z" />
    </svg>
  );
}

export default function IvyNavbar() {
  const [active, setActive] = useState("home");
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  // Soft shadow after scrolling
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Highlight the link of the section currently in view
  useEffect(() => {
    const sections = Array.from(new Set([...navLinks.map((link) => link.id), "contact"]))
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => Boolean(el));

    if (sections.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]) setActive(visible[0].target.id);
      },
      { rootMargin: "-30% 0px -55% 0px", threshold: [0, 0.25, 0.5, 0.75, 1] },
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  // Close the mobile menu on desktop resize
  useEffect(() => {
    const onResize = () => {
      if (window.innerWidth >= 1280) setOpen(false);
    };
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);

  return (
    <>
    <header
      className={`ivy-nav-enter fixed left-0 top-0 z-50 w-full bg-white transition-shadow ${
        scrolled ? "shadow-[0_6px_20px_rgba(0,0,0,0.1)]" : ""
      }`}
    >
      <div className="mx-auto flex h-[78px] max-w-[1600px] items-center justify-between px-5 sm:px-8 xl:h-[92px] xl:px-[2.5vw]">
        {/* Logo */}
        <Link
          href="#home"
          onClick={() => setActive("home")}
          aria-label={brand.logo.alt}
          className="flex shrink-0 items-center"
        >
          <Image
            src={brand.logo.src}
            alt={brand.logo.alt}
            width={280}
            height={80}
            priority
            className="h-[54px] w-auto sm:h-[62px] xl:h-[70px]"
          />
        </Link>

        {/* Desktop nav */}
        <nav aria-label={header.navLabels.main} className="ivy-nav-links ivy-stagger hidden items-center xl:flex">
          {navLinks.map((link, i) => {
            const isActive = active === link.id;
            return (
              <Link
                key={link.id}
                href={link.href}
                onClick={() => setActive(link.id)}
                aria-current={isActive ? "page" : undefined}
                className={`relative flex h-[28px] items-center whitespace-nowrap px-[1.1vw] text-[17px] transition-colors 2xl:px-6 ${
                  i > 0 ? "border-l border-[#d6d6d6]" : "pl-0"
                } ${
                  isActive
                    ? "font-semibold text-[#7a1018]"
                    : "font-medium text-[#14161a] hover:text-[#7a1018]"
                }`}
              >
                {link.label}
                {isActive && (
                  <span
                    aria-hidden="true"
                    className={`ivy-nav-underline absolute -bottom-[14px] h-[3px] rounded-full bg-[#e0a526] ${
                      i > 0 ? "left-[1.1vw] right-[1.1vw] 2xl:left-6 2xl:right-6" : "inset-x-0"
                    }`}
                  />
                )}
              </Link>
            );
          })}
        </nav>

        {/* CTA */}
        <Link
          href={header.cta.href}
          onClick={() => setActive("contact")}
          aria-current={active === "contact" ? "location" : undefined}
          className={`ivy-cta-pulse hidden shrink-0 items-center gap-3 rounded-full bg-[#7a0d12] px-8 py-3 text-[18px] font-semibold text-white shadow-[6px_0_0_0_#e0a526] transition hover:-translate-y-0.5 hover:bg-[#620a0e] xl:inline-flex ${
            active === "contact" ? "ring-2 ring-[#e0a526] ring-offset-2" : ""
          }`}
        >
          <PhoneIcon />
          {header.cta.label}
        </Link>

        {/* Mobile menu button */}
        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          aria-controls="ivy-mobile-menu"
          aria-label={open ? header.menuLabels.close : header.menuLabels.open}
          className="grid h-11 w-11 place-items-center rounded-md border border-[#7a0d12]/30 text-[#7a0d12] xl:hidden"
        >
          <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none">
            {open ? (
              <path d="M6 6l12 12M18 6 6 18" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
            ) : (
              <path d="M4 7h16M4 12h16M4 17h16" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
            )}
          </svg>
        </button>
      </div>

      {/* Mobile menu */}
      <div
        id="ivy-mobile-menu"
        className={`grid overflow-hidden border-t border-black/5 bg-white transition-all duration-300 xl:hidden ${
          open ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
        }`}
      >
        <div className="overflow-hidden">
          <nav aria-label={header.navLabels.mobile} className="flex flex-col px-5 py-4 sm:px-8">
            {navLinks.map((link) => {
              const isActive = active === link.id;
              return (
                <Link
                  key={link.id}
                  href={link.href}
                  onClick={() => {
                    setActive(link.id);
                    setOpen(false);
                  }}
                  aria-current={isActive ? "page" : undefined}
                  className={`border-b border-black/10 py-3 text-[17px] ${
                    isActive
                      ? "border-l-4 border-l-[#e0a526] pl-3 font-semibold text-[#7a1018]"
                      : "font-medium text-[#14161a]"
                  }`}
                >
                  {link.label}
                </Link>
              );
            })}

            <Link
              href={header.cta.href}
              onClick={() => {
                setActive("contact");
                setOpen(false);
              }}
              aria-current={active === "contact" ? "location" : undefined}
              className={`mt-4 inline-flex items-center justify-center gap-3 rounded-full bg-[#7a0d12] px-6 py-3 text-[17px] font-semibold text-white ${
                active === "contact" ? "ring-2 ring-[#e0a526] ring-offset-2" : ""
              }`}
            >
              <PhoneIcon />
              {header.cta.label}
            </Link>
          </nav>
        </div>
      </div>
    </header>
    <div aria-hidden="true" className="h-[78px] shrink-0 xl:h-[92px]" />
    </>
  );
}
