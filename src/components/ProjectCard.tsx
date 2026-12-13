
"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  ArrowUpRight,
  ExternalLink,
} from "lucide-react";

export interface Project {
  slug: string;
  number: string;
  title: string;
  category: string;
  description: string;
  technologies: string[];
  image: string;
  images?: string[];
  liveUrl: string;
  githubUrl?: string;
  featured?: boolean;
  accent: "blue" | "red" | "yellow" | "green";
}

interface ProjectCardProps {
  project: Project;
}

const accentStyles = {
  blue: {
    background: "bg-[#4285F4]/10",
    text: "text-[#4285F4]",
    glow: "group-hover:shadow-[#4285F4]/10",
  },
  red: {
    background: "bg-[#EA4335]/10",
    text: "text-[#EA4335]",
    glow: "group-hover:shadow-[#EA4335]/10",
  },
  yellow: {
    background: "bg-[#FBBC05]/15",
    text: "text-[#9A7000]",
    glow: "group-hover:shadow-[#FBBC05]/10",
  },
  green: {
    background: "bg-[#34A853]/10",
    text: "text-[#34A853]",
    glow: "group-hover:shadow-[#34A853]/10",
  },
};

export default function ProjectCard({ project }: ProjectCardProps) {
  return <ProjectCardContent key={project.slug} project={project} />;
}

function ProjectCardContent({ project }: ProjectCardProps) {
  const accent = accentStyles[project.accent];

  const images = [project.image, ...(project.images ?? [])].slice(0, 6);

  const [activeImage, setActiveImage] = useState(0);

  const currentImage = images[activeImage] ?? images[0];

  const thumbnails = images.map((src, index) => ({
    src,
    index,
  }));

  return (
    <article
      className={`group flex h-full flex-col overflow-hidden rounded-[20px] ${
        project.slug === "fable" ? "bg-[#171B25]" : "bg-white"
      } shadow-sm transition-all duration-500 hover:-translate-y-1.5 hover:shadow-xl sm:rounded-[26px] ${accent.glow}`}
    >
      {/* PROJECT IMAGE GALLERY */}
      <div
        className={`group/gallery relative isolate aspect-[16/10] w-full shrink-0 overflow-hidden ${
          project.slug === "fable" ? "bg-[#171B25]" : "bg-white"
        }`}
      >
        {/* BLURRED BACKGROUND IMAGE */}
        <div
          className={`pointer-events-none absolute -inset-px z-0 overflow-hidden ${
            project.slug === "fable" ? "bg-[#171B25]" : "bg-white"
          }`}
        >
          <Image
            key={`background-${currentImage}`}
            src={currentImage}
            alt=""
            fill
            loading="lazy"
            sizes="(max-width: 768px) 100vw, 50vw"
            className="scale-110 object-cover opacity-65 blur-2xl"
          />

          {/* Dark Overlay */}
          <div
            className={`absolute inset-0 ${
              project.slug === "fable" ? "bg-[#111827]/35" : "bg-white/20"
            }`}
          />

          {/* Subtle Colour Glow */}
          <div className="absolute inset-0 bg-gradient-to-br from-[#4285F4]/15 via-transparent to-[#34A853]/10" />

          {/* Soft Vignette */}
          {project.slug === "fable" && (
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_30%,rgba(10,15,25,0.45)_100%)]" />
          )}
        </div>

        {/* SHARP MAIN IMAGE */}
        <Link
          href={`/projects/${project.slug}`}
          aria-label={`View ${project.title} case study`}
          className="absolute inset-0 z-[1]"
        >
          <Image
            src={currentImage}
            alt={`${project.title} project screenshot`}
            fill
            loading="lazy"
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            className="object-contain"
          />
        </Link>

        {/* PROJECT NUMBER */}
        <span className="absolute left-3 top-3 z-10 rounded-full border border-white/20 bg-[#202124]/75 px-2.5 py-1 text-[10px] font-bold text-white shadow-sm backdrop-blur-md sm:left-4 sm:top-4 sm:px-3 sm:py-1.5 sm:text-xs">
          {project.number}
        </span>

        {/* FEATURED BADGE */}
        {project.featured && (
          <span className="absolute right-3 top-3 z-10 rounded-full border border-[#FBBC05]/30 bg-[#FBBC05] px-2.5 py-1 text-[10px] font-bold text-[#202124] shadow-sm sm:right-4 sm:top-4 sm:px-3 sm:py-1.5 sm:text-xs">
            Featured
          </span>
        )}

        {/* IMAGE THUMBNAILS */}
        {thumbnails.length > 1 && (
          <div className="absolute bottom-3 left-1/2 z-20 flex w-max max-w-[94%] -translate-x-1/2 items-center justify-center gap-1.5 sm:bottom-4 sm:gap-2">
            {thumbnails.map((item) => {
              const isActive = activeImage === item.index;

              return (
                <button
                  key={item.src}
                  type="button"
                  onClick={() => setActiveImage(item.index)}
                  aria-label={`Show ${project.title} screenshot ${item.index + 1}`}
                  aria-pressed={isActive}
                  className={`relative h-[34px] w-[48px] shrink-0 overflow-hidden rounded-md transition-all duration-200 sm:h-[44px] sm:w-[64px] sm:rounded-lg ${
                    isActive
                      ? "z-10 scale-105 ring-2 ring-[#4285F4] ring-offset-2 ring-offset-[#202124] shadow-lg"
                      : "opacity-80 shadow-md hover:scale-105 hover:opacity-100"
                  }`}
                >
                  <Image
                    src={item.src}
                    alt=""
                    fill
                    loading="lazy"
                    sizes="64px"
                    className="object-cover"
                  />
                </button>
              );
            })}
          </div>
        )}
      </div>

      {/* PROJECT INFORMATION */}
      <div className="flex flex-1 flex-col bg-white p-3.5 sm:p-6">
        {/* CATEGORY */}
        <div className="mb-2.5 flex min-h-6 items-center justify-between gap-2 sm:mb-4 sm:gap-3">
          <span
            className={`rounded-full px-2.5 py-1 text-[9px] font-bold uppercase tracking-wider sm:px-3 sm:py-1.5 sm:text-[11px] ${accent.background} ${accent.text}`}
          >
            {project.category}
          </span>

          <span className="text-[10px] font-medium text-[#9AA0A6] sm:text-xs">
            {project.number}
          </span>
        </div>

        {/* TITLE */}
        <Link href={`/projects/${project.slug}`} className="block">
          <h3 className="line-clamp-1 font-heading text-base font-bold tracking-tight text-[#202124] transition-colors group-hover:text-[#4285F4] sm:text-xl lg:text-2xl">
            {project.title}
          </h3>
        </Link>

        {/* DESCRIPTION */}
        <p className="mt-1.5 line-clamp-2 min-h-[2.75rem] text-[11px] leading-[1.45rem] text-[#5F6368] sm:mt-2.5 sm:min-h-[3.5rem] sm:text-sm sm:leading-7">
          {project.description}
        </p>

        {/* TECHNOLOGIES */}
        <div className="mt-2.5 flex min-h-[44px] flex-wrap content-start gap-1.5 sm:mt-4 sm:min-h-[58px] sm:gap-2">
          {project.technologies.map((technology) => (
            <span
              key={technology}
              className="h-fit rounded-md border border-[#202124]/5 bg-[#F1F3F4] px-2 py-1 text-[9px] font-semibold text-[#5F6368] sm:rounded-lg sm:px-2.5 sm:py-1.5 sm:text-[11px]"
            >
              {technology}
            </span>
          ))}
        </div>

        {/* BOTTOM ACTIONS */}
        <div className="-mx-3.5 -mb-3.5 mt-auto bg-[#F8F9FA] px-3 py-2.5 sm:-mx-6 sm:-mb-6 sm:px-6 sm:py-4">
          <div className="flex items-center justify-between gap-2">
            {/* CASE STUDY */}
            <Link
              href={`/projects/${project.slug}`}
              className="group/link inline-flex shrink-0 items-center gap-1 rounded-full bg-[#4285F4] px-3 py-2 text-[10px] font-bold text-white shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#3367D6] hover:shadow-md sm:gap-2 sm:px-4 sm:py-2.5 sm:text-xs"
            >
              Case Study
              <ArrowUpRight
                size={13}
                className="transition-transform duration-300 group-hover/link:translate-x-1 group-hover/link:-translate-y-1 sm:h-4 sm:w-4"
              />
            </Link>

            <div className="flex items-center gap-1.5 sm:gap-2">
              {/* LIVE PROJECT */}
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Visit ${project.title} live project`}
                className="flex h-8 w-auto shrink-0 items-center justify-center gap-1 rounded-full border-2 border-[#4285F4] bg-[#4285F4] px-2.5 text-white shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:border-[#3367D6] hover:bg-[#3367D6] hover:shadow-md sm:h-10 sm:w-10 sm:px-0"
              >
                <ExternalLink
                  size={14}
                  strokeWidth={2.5}
                  className="shrink-0 text-white sm:h-[17px] sm:w-[17px]"
                />
                <span className="text-[9px] font-bold sm:hidden">
                  Live
                </span>
              </a>

              {/* GITHUB */}
              {project.githubUrl && (
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`View ${project.title} GitHub repository`}
                  className="flex h-8 w-auto shrink-0 items-center justify-center gap-1 rounded-full border border-[#202124] bg-[#202124] px-2.5 text-white shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:border-[#3C4043] hover:bg-[#3C4043] hover:shadow-md sm:h-10 sm:w-10 sm:px-0"
                >
                  <svg
                    viewBox="0 0 24 24"
                    width="15"
                    height="15"
                    fill="currentColor"
                    aria-hidden="true"
                    className="shrink-0 sm:h-[18px] sm:w-[18px]"
                  >
                    <path d="M12 .9a11.1 11.1 0 0 0-3.51 21.63c.56.1.76-.24.76-.54v-2.1c-3.1.68-3.76-1.32-3.76-1.32-.51-1.3-1.24-1.65-1.24-1.65-1.02-.7.08-.69.08-.69 1.13.08 1.72 1.16 1.72 1.16 1 .1.76 2.18 3.27 1.66a10.6 10.6 0 0 1 5.56 0c2.1-1.45 3.05-1.15 3.05-1.15.61 1.54.23 2.68.11 2.96.72.78.16 1.03.76 2.08v3.08c0 .3.2.65.77.54A11.1 11.1 0 0 0 12 .9Z" />
                  </svg>
                  <span className="text-[9px] font-bold sm:hidden">
                    GitHub
                  </span>
                </a>
              )}
            </div>
          </div>
        </div>
      </div>
    </article>
  );
}
