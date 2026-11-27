"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import categoryData from "@/data";

const photos = categoryData.gallery.photos;

function GalleryIcon() {
  return (
    <svg
      viewBox="0 0 48 48"
      className="h-[40px] w-[40px]"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.400"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <rect x="5" y="6" width="38" height="36" rx="4" />
      <circle cx="16" cy="17" r="3.500" />
      <path d="m5 35 12-11 8 8 6-6 12 11" />
    </svg>
  );
}

export default function IvyGallery() {
  const [activePhoto, setActivePhoto] = useState<number | null>(null);
  const { gallery, common } = categoryData;

  useEffect(() => {
    if (activePhoto === null) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setActivePhoto(null);
      if (event.key === "ArrowLeft") {
        setActivePhoto((current) =>
          current === null ? null : (current - 1 + photos.length) % photos.length,
        );
      }
      if (event.key === "ArrowRight") {
        setActivePhoto((current) =>
          current === null ? null : (current + 1) % photos.length,
        );
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [activePhoto]);

  const showPrevious = () => {
    setActivePhoto((current) =>
      current === null ? null : (current - 1 + photos.length) % photos.length,
    );
  };

  const showNext = () => {
    setActivePhoto((current) =>
      current === null ? null : (current + 1) % photos.length,
    );
  };

  return (
    <>
      <section
        id="gallery"
        className="relative isolate overflow-hidden bg-white py-12 sm:py-14 lg:py-[3.5vw]"
      >
      <div className="mx-auto max-w-[1600px] px-5 sm:px-8 lg:px-[2.5vw]">
        {/* Heading */}
        <div data-reveal="scale" className="flex flex-col items-center text-center">
          <div className="flex items-center gap-4">
            <span className="ivy-line ivy-line-center hidden h-px w-[56px] bg-[#f0d28a] sm:block lg:w-[80px]" />
            <span className="flex items-center gap-3 text-[16px] font-medium text-[#7a0d1c] sm:text-[22px]">
              <GalleryIcon />
              {gallery.eyebrow}
            </span>
            <span className="ivy-line ivy-line-center hidden h-px w-[56px] bg-[#f0d28a] sm:block lg:w-[80px]" />
          </div>

          <h2 className="mt-2 font-serif lg:text-[48px] text-[32px] font-semibold leading-[1.1] tracking-[-0.01em] text-[#1e1a1c]">
            {gallery.titlePrefix} <span className="text-[#8a0f26]">{gallery.titleAccent}</span>
          </h2>

          <p className="mt-3 max-w-[900px] text-[14px] leading-[1.6] text-[#3a3d4a] sm:text-[18px]">
            {gallery.description}
          </p>
        </div>

        {/* Mosaic: 1 big photo + 6 small ones */}
        <div className="mt-9 grid grid-cols-2 gap-3 sm:gap-4 lg:aspect-[3.45/1] lg:grid-cols-4 lg:grid-rows-2 lg:gap-[0.8vw]">
          {photos.map((photo) => (
            <button
              key={photo.src}
              type="button"
              onClick={() => setActivePhoto(photos.indexOf(photo))}
              aria-label={common.accessibility.galleryImageLabel.replace("{alt}", photo.alt)}
              data-reveal="zoom"
              className={`group relative block w-full cursor-zoom-in overflow-hidden rounded-[10px] bg-[#f1ecec] text-left focus-visible:outline-4 focus-visible:outline-offset-4 focus-visible:outline-[#e0a526] ${
                photo.featured
                  ? "col-span-2 aspect-[16/10] lg:row-span-2 lg:aspect-auto"
                  : "aspect-[4/3] lg:aspect-auto"
              }`}
            >
              <Image
                src={photo.src}
                alt={photo.alt}
                fill
                sizes={
                  photo.featured
                    ? "(max-width: 1024px) 100vw, 50vw"
                    : "(max-width: 1024px) 50vw, 25vw"
                }
                className="pointer-events-none object-cover object-center transition-transform duration-700 group-hover:scale-110"
              />
              <span aria-hidden="true" className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#7a0d1c]/55 via-transparent to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
              <span aria-hidden="true" className="pointer-events-none absolute bottom-3 right-3 grid h-10 w-10 translate-y-3 place-items-center rounded-full bg-white/90 text-[#7a0d1c] opacity-0 transition duration-500 group-hover:translate-y-0 group-hover:opacity-100">
                <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round"><circle cx="11" cy="11" r="6" /><path d="m20 20-4.5-4.5M11 8v6M8 11h6" /></svg>
              </span>
            </button>
          ))}
        </div>
      </div>
      </section>

      {activePhoto !== null &&
        createPortal(
          <div
            className="ivy-lightbox-backdrop fixed inset-0 z-[100] flex items-center justify-center bg-black/90 p-4 backdrop-blur-sm sm:p-8"
            role="dialog"
            aria-modal="true"
            aria-label={common.accessibility.galleryDialogLabel}
            onClick={(event) => {
              if (event.target === event.currentTarget) setActivePhoto(null);
            }}
          >
          <button
            type="button"
            onClick={() => setActivePhoto(null)}
            aria-label={common.accessibility.closeGallery}
            className="absolute right-4 top-4 z-10 grid h-12 w-12 place-items-center rounded-full bg-white/10 text-white transition hover:bg-white/20 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#e0a526] sm:right-7 sm:top-7"
          >
            <svg viewBox="0 0 24 24" className="h-7 w-7" fill="none" aria-hidden="true">
              <path d="m6 6 12 12M18 6 6 18" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
            </svg>
          </button>

          <button
            type="button"
            onClick={showPrevious}
            aria-label={common.accessibility.previousImage}
            className="absolute bottom-4 left-4 top-auto z-10 grid h-12 w-12 translate-y-0 place-items-center rounded-full bg-white/10 text-white transition hover:bg-white/20 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#e0a526] sm:bottom-auto sm:left-7 sm:top-1/2 sm:h-14 sm:w-14 sm:-translate-y-1/2"
          >
            <svg viewBox="0 0 24 24" className="h-7 w-7" fill="none" aria-hidden="true">
              <path d="m15 18-6-6 6-6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </button>

          <div className="ivy-lightbox-content relative flex h-full max-h-[82vh] w-full max-w-[1200px] flex-col items-center justify-center">
            <div className="relative min-h-0 w-full flex-1">
              <Image
                key={photos[activePhoto].src}
                src={photos[activePhoto].src}
                alt={photos[activePhoto].alt}
                fill
                sizes="100vw"
                priority
                className="object-contain"
              />
            </div>
            {/* <div className="mt-4 flex w-full items-center justify-between gap-4 text-sm text-white sm:text-base">
              <p>{photos[activePhoto].alt}</p>
              <p className="shrink-0 text-white/70">{activePhoto + 1} / {photos.length}</p>
            </div> */}
          </div>

          <button
            type="button"
            onClick={showNext}
            aria-label={common.accessibility.nextImage}
            className="absolute bottom-4 right-4 top-auto z-10 grid h-12 w-12 translate-y-0 place-items-center rounded-full bg-white/10 text-white transition hover:bg-white/20 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#e0a526] sm:bottom-auto sm:right-7 sm:top-1/2 sm:h-14 sm:w-14 sm:-translate-y-1/2"
          >
            <svg viewBox="0 0 24 24" className="h-7 w-7" fill="none" aria-hidden="true">
              <path d="m9 18 6-6-6-6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </button>
          </div>,
          document.body,
        )}
    </>
  );
}
