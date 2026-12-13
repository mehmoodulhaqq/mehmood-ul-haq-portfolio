
"use client";

import { useEffect, useState } from "react";
import Image from "next/image";

interface ProjectGalleryProps {
  slug: string;
  title: string;
  accent: "blue" | "green" | "red" | "yellow";
}

const imageNames: Record<string, string> = {
  fable: "fable",
  "nexus-workroom": "nexus",
  bookwell: "bookwell",
  everleaf: "everleaf",
  elora: "elora",
  "generative-art-playground": "generative-art",
};

export default function ProjectGallery({
  slug,
  title,
  accent,
}: ProjectGalleryProps) {
  const baseName = imageNames[slug] ?? slug;
  const isFable = slug === "fable";

  const images = Array.from({ length: 6 }, (_, index) => ({
    src: `/projects/${baseName}${index === 0 ? "" : `-${index + 1}`}.png`,
    alt: `${title} screenshot ${index + 1}`,
  }));

  const [selectedIndex, setSelectedIndex] = useState(0);
  const [isImageOpen, setIsImageOpen] = useState(false);

  const currentImage = images[selectedIndex];

  const accentStyles = {
    blue: "bg-[#4285F4]",
    green: "bg-[#34A853]",
    red: "bg-[#EA4335]",
    yellow: "bg-[#FBBC05]",
  };

  // Close the full-screen viewer with Escape.
  useEffect(() => {
    if (!isImageOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setIsImageOpen(false);
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    document.body.style.overflow = "hidden";

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "";
    };
  }, [isImageOpen]);

  // Open an image directly on desktop.
  const openDesktopImage = (index: number) => {
    setSelectedIndex(index);
    setIsImageOpen(true);
  };

  return (
    <section className="w-full px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
      {/* SECTION HEADING */}
      <div className="mb-7 flex items-end justify-between gap-4 sm:mb-10">
        <div>
          <p className="mb-2 text-[10px] font-bold uppercase tracking-[0.24em] text-[#80868B] sm:text-xs">
            Explore the details
          </p>

          <h2 className="text-2xl font-bold tracking-tight text-[#202124] sm:text-3xl">
            Project Gallery
          </h2>
        </div>

        <div className="flex items-center gap-2 pb-1">
          <span className="text-sm font-semibold tabular-nums text-[#202124]">
            {String(selectedIndex + 1).padStart(2, "0")}
          </span>
          <span className="text-xs text-[#9AA0A6]">/ 06</span>
        </div>
      </div>

      {/* MAIN IMAGE — MOBILE ONLY */}
      <div
        className={`group relative isolate mb-7 block aspect-[16/10] w-full overflow-hidden rounded-xl border shadow-[0_12px_40px_rgba(32,33,36,0.07)] sm:mb-9 sm:rounded-2xl md:hidden ${
          isFable
            ? "border-white/10 bg-[#171B25]"
            : "border-[#202124]/10 bg-white"
        }`}
      >
        {/* BLURRED BACKGROUND */}
        <div className="pointer-events-none absolute inset-0 overflow-hidden">
          <Image
            key={`mobile-background-${currentImage.src}`}
            src={currentImage.src}
            alt=""
            fill
            loading="lazy"
            sizes="100vw"
            className="scale-110 object-cover opacity-65 blur-2xl"
          />

          <div
            className={`absolute inset-0 ${
              isFable ? "bg-[#111827]/35" : "bg-white/20"
            }`}
          />

          <div className="absolute inset-0 bg-gradient-to-br from-[#4285F4]/15 via-transparent to-[#34A853]/10" />

          {isFable && (
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_30%,rgba(10,15,25,0.45)_100%)]" />
          )}
        </div>

        {/* SHARP MAIN IMAGE */}
        <button
          type="button"
          onClick={() => setIsImageOpen(true)}
          aria-label={`Enlarge ${title} screenshot ${selectedIndex + 1}`}
          className="absolute inset-0 z-10 cursor-zoom-in"
        >
          <Image
            key={`mobile-main-${currentImage.src}`}
            src={currentImage.src}
            alt={currentImage.alt}
            fill
            loading="lazy"
            sizes="100vw"
            className="object-contain transition-transform duration-500 group-hover:scale-[1.015]"
          />
        </button>
      </div>

      {/* THUMBNAIL GRID — MOBILE AND DESKTOP */}
      <div className="grid grid-cols-3 gap-x-3 gap-y-5 sm:gap-x-5 sm:gap-y-6">
        {images.map((image, index) => {
          const isSelected = selectedIndex === index;

          return (
            <div key={image.src} className="group min-w-0">
              {/* MOBILE: Update main image */}
              <button
                type="button"
                onClick={() => setSelectedIndex(index)}
                aria-label={`Show screenshot ${index + 1}`}
                aria-pressed={isSelected}
                className={`block w-full text-left transition-opacity duration-300 md:hidden ${
                  isSelected
                    ? "opacity-100"
                    : "opacity-60 hover:opacity-100"
                }`}
              >
                <div
                  className={`relative aspect-[16/10] w-full overflow-hidden rounded-lg transition-all duration-300 sm:rounded-xl ${
                    isFable ? "bg-[#171B25]" : "bg-[#F8F9FA]"
                  } ${
                    isSelected
                      ? "ring-2 ring-[#202124]/70 ring-offset-2"
                      : "ring-1 ring-[#202124]/10 group-hover:ring-[#202124]/30"
                  }`}
                >
                  <Image
                    src={image.src}
                    alt={image.alt}
                    fill
                    loading="lazy"
                    sizes="33vw"
                    className="object-contain transition-transform duration-300 group-hover:scale-[1.04]"
                  />
                </div>
              </button>

              {/* DESKTOP: Open clicked image directly */}
              <button
                type="button"
                onClick={() => openDesktopImage(index)}
                aria-label={`Open screenshot ${index + 1}`}
                className="hidden w-full text-left opacity-100 transition-all duration-300 md:block"
              >
                <div
                  className={`relative aspect-[16/10] w-full overflow-hidden rounded-lg transition-all duration-300 sm:rounded-xl ${
                    isFable ? "bg-[#171B25]" : "bg-[#F8F9FA]"
                  } ring-1 ring-[#202124]/10 hover:ring-2 hover:ring-[#202124]/30`}
                >
                  <Image
                    src={image.src}
                    alt={image.alt}
                    fill
                    loading="lazy"
                    sizes="(max-width: 1200px) 30vw, 25vw"
                    className="object-contain transition-transform duration-300 group-hover:scale-[1.04]"
                  />
                </div>
              </button>

              {/* THUMBNAIL LABEL */}
              <div className="mt-2 flex items-center justify-between gap-2">
                <span className="text-[10px] font-medium text-[#5F6368] sm:text-xs">
                  {title} {index + 1}
                </span>

                {isSelected && (
                  <span
                    className={`h-1.5 w-1.5 shrink-0 rounded-full ${accentStyles[accent]}`}
                  />
                )}
              </div>
            </div>
          );
        })}
      </div>

      {/* FULL-SCREEN IMAGE VIEWER */}
      {isImageOpen && (
        <div
          className={`fixed inset-0 z-[100] isolate flex items-center justify-center overflow-hidden ${
            isFable ? "bg-[#111827]" : "bg-white"
          }`}
        >
          {/* BLURRED BACKGROUND */}
          <div className="pointer-events-none absolute inset-0 overflow-hidden">
            <Image
              src={currentImage.src}
              alt=""
              fill
              loading="lazy"
              sizes="100vw"
              className="scale-110 object-cover opacity-65 blur-3xl"
            />

            <div
              className={`absolute inset-0 ${
                isFable ? "bg-[#111827]/45" : "bg-white/30"
              }`}
            />

            <div className="absolute inset-0 bg-gradient-to-br from-[#4285F4]/15 via-transparent to-[#34A853]/10" />

            {isFable && (
              <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_20%,rgba(10,15,25,0.6)_100%)]" />
            )}
          </div>

          {/* CLICK TO CLOSE */}
          <button
            type="button"
            onClick={() => setIsImageOpen(false)}
            aria-label="Close image preview"
            className="absolute inset-0 z-10 flex cursor-zoom-out items-center justify-center p-3 sm:p-8 lg:p-12"
          >
            <Image
              src={currentImage.src}
              alt={currentImage.alt}
              fill
              loading="lazy"
              sizes="100vw"
              className="pointer-events-none object-contain p-3 sm:p-8 lg:p-12"
            />
          </button>
        </div>
      )}
    </section>
  );
}
