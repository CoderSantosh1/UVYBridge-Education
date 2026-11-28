import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import { site } from "@/data";
import type { IvybridgeFooterData } from "@/data";
import type { ContactIcon, SocialIcon } from "@/types/ivybridge";

const socialIcons: Record<SocialIcon, ReactNode> = {
  facebook: (
      <svg viewBox="0 0 24 24" className="h-5 w-5" fill="currentColor">
        <path d="M13.500 21v-7.500h2.600l.4-3h-3V8.600c0-.9.3-1.500 1.600-1.500h1.500V4.400c-.3 0-1.200-.1-2.200-.1-2.300 0-3.900 1.400-3.900 4v2.200H8v3h2.500V21h3Z" />
      </svg>
  ),
  instagram: (
      <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2.200">
        <rect x="3.500" y="3.500" width="17" height="17" rx="5" />
        <circle cx="12" cy="12" r="4" />
        <circle cx="17.200" cy="6.800" r="1" fill="currentColor" stroke="none" />
      </svg>
  ),
  youtube: (
      <svg viewBox="0 0 24 24" className="h-5 w-5" fill="currentColor">
        <path d="M21.600 7.200a2.500 2.500 0 0 0-1.800-1.800C18.200 5 12 5 12 5s-6.200 0-7.800.4A2.500 2.500 0 0 0 2.400 7.200C2 8.800 2 12 2 12s0 3.200.4 4.800a2.500 2.500 0 0 0 1.800 1.800C5.800 19 12 19 12 19s6.200 0 7.800-.4a2.500 2.500 0 0 0 1.800-1.800c.4-1.600.4-4.800.4-4.800s0-3.200-.4-4.800ZM10 15V9l5.200 3L10 15Z" />
      </svg>
  ),
  linkedin: (
      <svg viewBox="0 0 24 24" className="h-5 w-5" fill="currentColor">
        <path d="M4.500 9h3v10h-3V9Zm1.500-5a1.750 1.750 0 1 1 0 3.500A1.750 1.750 0 0 1 6 4Zm4 5h2.900v1.400c.5-.9 1.600-1.700 3.200-1.700 3.100 0 3.900 2 3.900 4.700V19h-3v-5c0-1.300-.1-2.700-1.800-2.700s-2 1.300-2 2.600V19h-3V9Z" />
      </svg>
  ),
};

const contactIcons: Record<ContactIcon, ReactNode> = {
  location: (
      <svg viewBox="0 0 24 24" className="h-7 w-7" fill="currentColor">
        <path d="M12 2a7 7 0 0 0-7 7c0 5.200 7 13 7 13s7-7.800 7-13a7 7 0 0 0-7-7Zm0 9.500A2.500 2.500 0 1 1 12 6.500a2.500 2.500 0 0 1 0 5Z" />
      </svg>
  ),
  phone: (
      <svg viewBox="0 0 24 24" className="h-7 w-7" fill="currentColor">
        <path d="M6.600 10.800a15 15 0 0 0 6.600 6.600l2.200-2.200a1 1 0 0 1 1-.25 11.400 11.400 0 0 0 3.600.6 1 1 0 0 1 1 1V20a1 1 0 0 1-1 1A17 17 0 0 1 3 4a1 1 0 0 1 1-1h3.500a1 1 0 0 1 1 1c0 1.300.2 2.500.6 3.600a1 1 0 0 1-.25 1l-2.250 2.200Z" />
      </svg>
  ),
  email: (
      <svg viewBox="0 0 24 24" className="h-7 w-7" fill="none" stroke="currentColor" strokeWidth="1.800" strokeLinecap="round" strokeLinejoin="round">
        <rect x="2.500" y="5" width="19" height="14" rx="1.500" />
        <path d="m3 6.500 9 7 9-7" />
      </svg>
  ),
};

function Heading({ children }: { children: ReactNode }) {
  return (
    <div>
      <h3 className="font-serif text-[26px] font-bold leading-none text-[#1e1a1c] sm:text-[32px]">
        {children}
      </h3>
      <span className="ivy-line mt-3 block h-[3px] w-[52px] rounded-full bg-[#e0a526]" />
    </div>
  );
}

function FooterLink({ label, href }: { label: string; href: string }) {
  return (
    <li>
      <Link
        href={href}
        className="group flex items-center gap-3 text-[16px] text-[#1e1a1c] transition-colors hover:text-[#7a0d1c] sm:text-[18px]"
      >
        <svg viewBox="0 0 24 24" className="h-3.5 w-3.5 shrink-0 text-[#7a0d1c] transition-transform duration-300 group-hover:translate-x-1" fill="none">
          <path d="m9 5 7 7-7 7" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
        {label}
      </Link>
    </li>
  );
}

export default function IvyFooter() {
  const footer: IvybridgeFooterData = site.footer;

  return (
    <footer className="bg-[#fdfdfd] text-[#1e1a1c]">
      <div className="mx-auto max-w-[1600px] px-5 pb-10 pt-12 sm:px-8 lg:px-[3vw] lg:pt-[4.5vw]">
        <div className="grid gap-10 lg:grid-cols-[1.15fr_1fr_0.9fr] lg:gap-0">
          {/* Brand */}
          <div data-reveal="up" className="lg:pr-[3vw]">
            <Link href="#home" aria-label={footer.logo.alt} className="inline-block">
              <Image
                src={footer.logo.src}
                alt={footer.logo.alt}
                width={420}
                height={110}
                className="h-[78px] w-auto sm:h-[90px]"
              />
            </Link>

            <p className="mt-5 max-w-[400px] text-[16px] leading-[1.6] text-[#1e1a1c] sm:text-[18px]">
              {footer.description}
            </p>

            <div className="ivy-stagger mt-6 flex items-center gap-4">
              {footer.socials.map((s) => (
                <a
                  key={s.id}
                  href={s.href}
                  aria-label={s.label}
                  className="grid h-[44px] w-[44px] place-items-center rounded-full border border-[#7a0d1c] text-[#7a0d1c] transition duration-300 hover:-translate-y-1 hover:bg-[#7a0d1c] hover:text-white hover:shadow-[0_8px_18px_rgba(122,13,28,0.25)]"
                >
                  {socialIcons[s.icon as SocialIcon]}
                </a>
              ))}
            </div>
          </div>

          {/* Quick links */}
          <div data-reveal="up" className="lg:border-l lg:border-[#d9d4d4] lg:px-[3vw]">
            <Heading>{footer.quickLinksTitle}</Heading>
            <div className="mt-6 grid grid-cols-2 gap-x-6">
              <ul className="space-y-[18px]">
                {footer.linksLeft.map((l) => (
                  <FooterLink key={l.id} label={l.label} href={l.href} />
                ))}
              </ul>
              <ul className="space-y-[14px]">
                {footer.linksRight.map((l) => (
                  <FooterLink key={l.id} label={l.label} href={l.href} />
                ))}
              </ul>
            </div>
          </div>

          {/* Contact info */}
          <div data-reveal="up" className="lg:border-l lg:border-[#d9d4d4] lg:pl-[3vw]">
            <Heading>{footer.contactTitle}</Heading>
            <ul className="ivy-stagger mt-6 space-y-5">
              {footer.contacts.map((c) => {
                const text = (
                  <span className="text-[16px] leading-[1.55] text-[#1e1a1c] sm:text-[18px]">
                    {c.lines.map((line) => (
                      <span key={line} className="block">
                        {line}
                      </span>
                    ))}
                  </span>
                );
                return (
                  <li key={c.id} className="flex items-center gap-5 text-[#7a0d1c]">
                    <span className="grid w-[30px] shrink-0 place-items-center">
                      {contactIcons[c.icon as ContactIcon]}
                    </span>
                    {c.href ? (
                      <a href={c.href} className="transition-opacity hover:opacity-75">
                        {text}
                      </a>
                    ) : (
                      text
                    )}
                  </li>
                );
              })}
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-[#d9d4d4] bg-[#f5f5f5]">
        <div className="mx-auto max-w-[1600px] px-5 py-5 sm:px-8 lg:px-[3vw]">
          <p className="text-[14px] text-[#1e1a1c] sm:text-[17px]">
            {footer.copyright}
          </p>
        </div>
      </div>
    </footer>
  );
}
