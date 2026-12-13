
import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  BarChart3,
  BookOpen,
  Code2,
  Database,
  ExternalLink,
  FileText,
  Globe2,
  Image as ImageIcon,
  Layers3,
  MessageCircle,
  Palette,
  Rocket,
  Sparkles,
  Users,
  Workflow,
} from "lucide-react";
import ProjectGallery from "@/components/ProjectGallery";

/* ========================================
   PROJECT DATA
======================================== */

type Project = {
  slug: string;
  number: string;
  title: string;
  category: string;
  tagline: string;
  description: string;
  overview: string[];
  technologies: string[];
  features: {
    title: string;
    description: string;
    icon: typeof Code2;
  }[];
  liveUrl?: string;
  githubUrl?: string;
  accent: "blue" | "green" | "red" | "yellow";
  nextProject: string;
};

const projects: Project[] = [
  {
    slug: "fable",
    number: "01",
    title: "Fable AI Platform",
    category: "AI Platform",
    tagline: "A world of characters, conversations and imagination.",
    description:
      "A full-stack AI character platform where users can discover original characters, create their own, and interact with them through AI-powered conversations.",
    overview: [
      "Fable is an AI character platform built around character discovery, creation and interactive conversations. It brings together a character-focused experience with tools for creators and users.",
      "The platform combines a modern Next.js application with a Supabase-backed data layer and AI integrations to support its core experiences.",
    ],
    technologies: [
      "Next.js",
      "React",
      "TypeScript",
      "Tailwind CSS",
      "Supabase",
      "PostgreSQL",
      "Google Gemini",
      "Cloudflare Workers AI",
      "Vercel",
    ],
    features: [
      {
        title: "Character Discovery",
        description:
          "Explore and discover original AI characters through the platform.",
        icon: Users,
      },
      {
        title: "Character Creation",
        description:
          "Create and customize characters with their own identity and personality.",
        icon: Sparkles,
      },
      {
        title: "AI Conversations",
        description:
          "Interact with characters through AI-powered conversations and conversation history.",
        icon: MessageCircle,
      },
      {
        title: "Image Generation",
        description:
          "Generate character-related imagery using integrated AI capabilities.",
        icon: ImageIcon,
      },
      {
        title: "Group Conversations",
        description:
          "Bring multiple characters into a shared conversation experience.",
        icon: Users,
      },
      {
        title: "Creator Profiles",
        description:
          "Support a creator-focused experience with profiles and character management.",
        icon: Globe2,
      },
    ],
    liveUrl: "https://fable-verse.vercel.app",
    githubUrl: "https://github.com/mehmoodulhaqq/Fable",
    accent: "blue",
    nextProject: "nexus-workroom",
  },
  {
    slug: "nexus-workroom",
    number: "02",
    title: "Nexus Workroom",
    category: "Business Management",
    tagline: "A workspace for managing the business behind freelance work.",
    description:
      "A freelancer business management application designed to bring clients, projects, tasks, proposals, invoices and payments into one organized workspace.",
    overview: [
      "Nexus Workroom is designed to help freelancers manage different parts of their business from a central workspace.",
      "The application brings together business management features and AI assistance, using Next.js, Supabase and Gemini as part of its technology stack.",
    ],
    technologies: [
      "Next.js",
      "React",
      "TypeScript",
      "Supabase",
      "PostgreSQL",
      "Google Gemini",
      "Recharts",
      "Vercel",
    ],
    features: [
      {
        title: "Client Management",
        description:
          "Keep client information organized within the business workspace.",
        icon: Users,
      },
      {
        title: "Project & Task Management",
        description:
          "Organize projects and track the tasks associated with freelance work.",
        icon: Workflow,
      },
      {
        title: "Proposals",
        description:
          "Manage project proposals as part of the client workflow.",
        icon: FileText,
      },
      {
        title: "Invoices & Payments",
        description:
          "Keep invoice and payment information connected to business activities.",
        icon: BarChart3,
      },
      {
        title: "PDF Generation",
        description:
          "Generate PDF documents for relevant business workflows.",
        icon: FileText,
      },
      {
        title: "AI Assistant",
        description:
          "Use AI assistance to support work and business management activities.",
        icon: Sparkles,
      },
    ],
    liveUrl: "https://nexus-workroom.vercel.app",
    githubUrl: "https://github.com/mehmoodulhaqq/Nexus",
    accent: "green",
    nextProject: "bookwell",
  },
  {
    slug: "bookwell",
    number: "03",
    title: "Bookwell",
    category: "E-commerce",
    tagline: "A modern online bookstore built from frontend to backend.",
    description:
      "A full-stack online bookstore project focused on creating a modern book discovery and shopping experience.",
    overview: [
      "Bookwell explores the development of an online bookstore with a separate frontend and backend architecture.",
      "The project brings together React, Node.js, Express and PostgreSQL, with Cloudinary included in the technology stack for media management.",
    ],
    technologies: [
      "React",
      "Node.js",
      "Express.js",
      "PostgreSQL",
      "Cloudinary",
    ],
    features: [
      {
        title: "Bookstore Experience",
        description:
          "A dedicated online bookstore interface for exploring books.",
        icon: BookOpen,
      },
      {
        title: "Frontend Development",
        description:
          "A React-based application for the customer-facing experience.",
        icon: Code2,
      },
      {
        title: "Backend Architecture",
        description:
          "A Node.js and Express backend supporting the application.",
        icon: Workflow,
      },
      {
        title: "Database Integration",
        description:
          "PostgreSQL provides the relational database layer.",
        icon: Database,
      },
      {
        title: "Media Management",
        description:
          "Cloudinary is included in the stack for image and media handling.",
        icon: ImageIcon,
      },
    ],
    liveUrl: "https://bookwell-haven.vercel.app",
    githubUrl: "https://github.com/mehmoodulhaqq/Bookwell",
    accent: "red",
    nextProject: "everleaf",
  },
  {
    slug: "everleaf",
    number: "04",
    title: "Everleaf",
    category: "Productivity",
    tagline: "A personal space for keeping track of your reading journey.",
    description:
      "A personal reading tracker that helps readers organize their books and keep track of their reading journey.",
    overview: [
      "Everleaf is a reading tracker built to give readers a dedicated place to organize their books and follow their reading activity.",
      "The application was developed with React and Vite, with Firebase providing its backend integration.",
    ],
    technologies: [
      "React",
      "Vite",
      "JavaScript",
      "Firebase",
      "CSS",
      "Vercel",
    ],
    features: [
      {
        title: "Reading Tracker",
        description:
          "Keep track of books and personal reading activity.",
        icon: BookOpen,
      },
      {
        title: "Book Organization",
        description:
          "Organize books within a personal reading workspace.",
        icon: Layers3,
      },
      {
        title: "Firebase Integration",
        description:
          "Connect the application to Firebase for backend functionality.",
        icon: Database,
      },
      {
        title: "Responsive Interface",
        description:
          "A modern interface designed for a personal reading experience.",
        icon: Palette,
      },
    ],
    liveUrl: "https://everleafreads.vercel.app",
    githubUrl: "https://github.com/mehmoodulhaqq/everleaf",
    accent: "green",
    nextProject: "elora",
  },
  {
    slug: "elora",
    number: "05",
    title: "Elora",
    category: "Chat Application",
    tagline: "A modern space for conversations.",
    description:
      "A chat application built with Next.js and Supabase, bringing together a modern web interface and a connected backend.",
    overview: [
      "Elora is a chat application developed with Next.js and Supabase.",
      "The project explores building a conversational web experience with a modern frontend and Supabase as its backend platform.",
    ],
    technologies: [
      "Next.js",
      "React",
      "TypeScript",
      "Supabase",
    ],
    features: [
      {
        title: "Chat Experience",
        description:
          "A conversational interface for interacting through the application.",
        icon: MessageCircle,
      },
      {
        title: "Modern Frontend",
        description:
          "A web application built with Next.js and React.",
        icon: Code2,
      },
      {
        title: "Supabase Integration",
        description:
          "Supabase provides the connected backend platform.",
        icon: Database,
      },
    ],
    accent: "blue",
    nextProject: "generative-art-playground",
  },
  {
    slug: "generative-art-playground",
    number: "06",
    title: "Generative Art Playground",
    category: "Creative Development",
    tagline: "Exploring the creative possibilities of the browser.",
    description:
      "An interactive creative coding project exploring generative visuals and browser-based artwork using fundamental web technologies.",
    overview: [
      "Generative Art Playground explores the creative side of frontend development through browser-based visuals.",
      "Built with vanilla HTML, CSS and JavaScript, the project focuses on using core web technologies to create interactive visual experiences without a frontend framework.",
    ],
    technologies: ["HTML", "CSS", "JavaScript"],
    features: [
      {
        title: "Generative Visuals",
        description:
          "Explore artwork generated through code and visual patterns.",
        icon: Sparkles,
      },
      {
        title: "Creative Coding",
        description:
          "Use JavaScript to experiment with browser-based visual output.",
        icon: Code2,
      },
      {
        title: "Web Fundamentals",
        description:
          "Build the experience using vanilla HTML, CSS and JavaScript.",
        icon: Palette,
      },
    ],
    liveUrl: "https://my-art-playground.vercel.app",
    accent: "yellow",
    nextProject: "fable",
  },
];

/* ========================================
   PROJECT IMAGE MAPPING
======================================== */

const projectImageNames: Record<string, string> = {
  fable: "fable",
  "nexus-workroom": "nexus",
  bookwell: "bookwell",
  everleaf: "everleaf",
  elora: "elora",
  "generative-art-playground": "generative-art",
};

/* ========================================
   PAGE METADATA
======================================== */

export function generateStaticParams() {
  return projects.map((project) => ({
    slug: project.slug,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = projects.find((item) => item.slug === slug);

  if (!project) {
    return {
      title: "Project Not Found",
    };
  }

  return {
    title: project.title,
    description: project.description,
    openGraph: {
      title: `${project.title} | Mehmood Ul Haq`,
      description: project.description,
      type: "article",
    },
  };
}

/* ========================================
   ACCENT STYLES
======================================== */

const accentStyles = {
  blue: {
    text: "text-[#4285F4]",
    background: "bg-[#4285F4]/10",
    border: "border-[#4285F4]/20",
    dot: "bg-[#4285F4]",
    glow: "bg-[#4285F4]/20",
  },
  green: {
    text: "text-[#188038]",
    background: "bg-[#34A853]/10",
    border: "border-[#34A853]/20",
    dot: "bg-[#34A853]",
    glow: "bg-[#34A853]/20",
  },
  red: {
    text: "text-[#EA4335]",
    background: "bg-[#EA4335]/10",
    border: "border-[#EA4335]/20",
    dot: "bg-[#EA4335]",
    glow: "bg-[#EA4335]/20",
  },
  yellow: {
    text: "text-[#9A7000]",
    background: "bg-[#FBBC05]/15",
    border: "border-[#FBBC05]/25",
    dot: "bg-[#FBBC05]",
    glow: "bg-[#FBBC05]/20",
  },
};

/* ========================================
   GITHUB BRAND ICON
======================================== */

function GitHubIcon({ size = 18 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M12 .9a11.1 11.1 0 0 0-3.51 21.63c.56.1.76-.24.76-.54v-2.1c-3.1.67-3.76-1.32-3.76-1.32-.5-1.3-1.24-1.65-1.24-1.65-1.01-.69.08-.68.08-.68 1.12.08 1.7 1.15 1.7 1.15.99 1.7 2.6 1.21 3.23.93.1-.72.39-1.21.7-1.49-2.48-.28-5.08-1.24-5.08-5.5 0-1.22.44-2.21 1.15-2.99-.12-.28-.5-1.42.11-2.95 0 0 .94-.3 3.05 1.14a10.6 10.6 0 0 1 5.55 0c2.11-1.44 3.05-1.14 3.05-1.14.61 1.53.23 2.67.11 2.95.72.78 1.15 1.77 1.15 2.99 0 4.27-2.6 5.22-5.09 5.5.4.35.75 1.03.75 2.08v3.08c0 .3.2.65.77.54A11.1 11.1 0 0 0 12 .9Z" />
    </svg>
  );
}

/* ========================================
   HERO PROJECT VISUAL
======================================== */

function ProjectHeroVisual({
  slug,
  title,
  accent,
}: {
  slug: string;
  title: string;
  accent: Project["accent"];
}) {
  const baseName = projectImageNames[slug] ?? slug;

  const screenshots = [
    `/projects/${baseName}.png`,
    `/projects/${baseName}-2.png`,
    `/projects/${baseName}-3.png`,
  ];

  const accentColor = {
    blue: "bg-[#4285F4]",
    green: "bg-[#34A853]",
    red: "bg-[#EA4335]",
    yellow: "bg-[#FBBC05]",
  }[accent];

  const accentBorder = {
    blue: "border-[#4285F4]",
    green: "border-[#34A853]",
    red: "border-[#EA4335]",
    yellow: "border-[#FBBC05]",
  }[accent];

  return (
    <div className="relative mx-auto aspect-[1.15/1] w-full max-w-[560px]">
      {/* DECORATIVE SHAPES */}
      <div className="pointer-events-none absolute inset-0 z-0">
        {/* Top-left small circles */}
        <span className={`absolute left-[5%] top-[9%] h-3 w-3 rounded-full ${accentColor} opacity-50`} />
        <span className={`absolute left-[11%] top-[4%] h-2 w-2 rounded-full ${accentColor} opacity-30`} />

        {/* Upper-right outlined circle */}
        <span className={`absolute right-[5%] top-[19%] h-7 w-7 rounded-full border-2 ${accentBorder} opacity-40`} />

        {/* Right-side dots */}
        <span className={`absolute right-[1%] top-[39%] h-2.5 w-2.5 rounded-full ${accentColor} opacity-50`} />
        <span className={`absolute right-[7%] top-[47%] h-1.5 w-1.5 rounded-full ${accentColor} opacity-35`} />

        {/* Left-side outlined circle */}
        <span className={`absolute left-[2%] top-[49%] h-5 w-5 rounded-full border-2 ${accentBorder} opacity-35`} />

        {/* Bottom-left dots */}
        <span className={`absolute bottom-[20%] left-[7%] h-2 w-2 rounded-full ${accentColor} opacity-40`} />
        <span className={`absolute bottom-[13%] left-[15%] h-3 w-3 rounded-full ${accentColor} opacity-30`} />

        {/* Bottom-right decorative shapes */}
        <span className={`absolute bottom-[23%] right-[13%] h-4 w-4 rotate-45 border-2 ${accentBorder} opacity-40`} />
        <span className={`absolute bottom-[16%] right-[3%] h-2 w-2 rounded-full ${accentColor} opacity-50`} />

        {/* Tiny decorative squares */}
        <span className={`absolute left-[25%] top-[3%] h-2 w-2 rotate-45 ${accentColor} opacity-25`} />
        <span className={`absolute right-[24%] bottom-[5%] h-2.5 w-2.5 rotate-45 ${accentColor} opacity-30`} />

        {/* Subtle background ring */}
        <span className={`absolute right-[2%] top-[59%] h-12 w-12 rounded-full border ${accentBorder} opacity-20`} />
      </div>

      {/* MAIN SCREENSHOT */}
      <div className="absolute left-[12%] top-[13%] z-10 w-[76%] -rotate-[3deg] overflow-hidden rounded-2xl border border-white/80 bg-white shadow-2xl shadow-[#202124]/15 transition-transform duration-500 hover:rotate-0 sm:rounded-3xl">
        <div className="relative aspect-[16/10] w-full">
          <Image
            src={screenshots[0]}
            alt={`${title} main project screenshot`}
            fill
            priority
            sizes="(max-width: 768px) 80vw, 40vw"
            className="object-contain"
          />
        </div>
      </div>

      {/* UPPER-RIGHT SCREENSHOT */}
      <div className="absolute right-[0%] top-[1%] z-20 w-[45%] rotate-[5deg] overflow-hidden rounded-xl border-[4px] border-white bg-white shadow-xl shadow-[#202124]/15 transition-transform duration-500 hover:rotate-0 sm:rounded-2xl sm:border-[6px]">
        <Image
          src={screenshots[1]}
          alt={`${title} second project screenshot`}
          width={1440}
          height={900}
          loading="lazy"
          sizes="(max-width: 768px) 46vw, 24vw"
          className="block h-auto w-full"
        />
      </div>

      {/* LOWER-LEFT SCREENSHOT */}
      <div className="absolute bottom-[15%] left-[0%] z-20 w-[45%] -rotate-[5deg] overflow-hidden rounded-xl border-[4px] border-white bg-white shadow-xl shadow-[#202124]/15 transition-transform duration-500 hover:rotate-0 sm:rounded-2xl sm:border-[6px]">
        <Image
          src={screenshots[2]}
          alt={`${title} third project screenshot`}
          width={1440}
          height={900}
          loading="lazy"
          sizes="(max-width: 768px) 46vw, 24vw"
          className="block h-auto w-full"
        />
      </div>

      {/* ACCENT DETAIL */}
      <div className="absolute bottom-[12%] right-[7%] z-30 flex h-10 w-10 items-center justify-center rounded-xl border border-white/70 bg-white/90 shadow-lg backdrop-blur-md sm:h-12 sm:w-12">
        <span className={`h-3 w-3 rounded-full ${accentColor} sm:h-4 sm:w-4`} />
      </div>

      {/* PROJECT LABEL */}
      <div className="absolute bottom-[0%] right-[13%] z-30 rounded-full border border-[#202124]/10 bg-white/95 px-3 py-2 text-[8px] font-bold tracking-[0.12em] text-[#5F6368] shadow-lg backdrop-blur-md sm:px-4 sm:text-[10px]">
        SELECTED WORK · {title.toUpperCase()}
      </div>
    </div>
  );
}

/* ========================================
   PROJECT PAGE
======================================== */

export default async function ProjectDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;

  const projectIndex = projects.findIndex(
    (item) => item.slug === slug
  );

  if (projectIndex === -1) {
    notFound();
  }

  const project = projects[projectIndex];

  if (!project) {
    notFound();
  }

  const nextProject = projects.find(
    (item) => item.slug === project.nextProject
  );

  const accent = accentStyles[project.accent];

  return (
    <main className="overflow-hidden">
      {/* ==================================
          HERO
      ================================== */}

      <section className="relative px-4 pb-12 pt-10 sm:px-8 sm:pb-20 sm:pt-20 lg:px-12 lg:pb-24 lg:pt-24">
        <div
          className={`pointer-events-none absolute -right-40 top-10 h-[500px] w-[500px] rounded-full ${accent.glow} blur-[130px]`}
        />

        <div className="relative mx-auto max-w-[1440px]">
          <Link
            href="/projects"
            className="inline-flex items-center gap-2 text-xs font-semibold text-[#5F6368] transition-colors hover:text-[#4285F4] sm:text-sm"
          >
            <ArrowLeft size={16} />
            Back to all projects
          </Link>

          {/* HERO CONTENT + VISUAL */}
          <div className="mt-8 grid items-center gap-8 sm:mt-12 sm:gap-12 lg:mt-16 lg:grid-cols-[1.05fr_0.95fr] lg:gap-8">
            {/* LEFT: PROJECT INFORMATION */}
            <div className="relative z-10 min-w-0">
              <div className="flex flex-wrap items-center gap-2 sm:gap-3">
                <span
                  className={`rounded-full px-3 py-1.5 text-[10px] font-bold uppercase tracking-[0.12em] sm:px-4 sm:py-2 sm:text-xs sm:tracking-[0.14em] ${accent.background} ${accent.text}`}
                >
                  {project.category}
                </span>

                <span className="text-xs font-semibold text-[#9AA0A6] sm:text-sm">
                  Project {project.number}
                </span>
              </div>

              <h1 className="mt-7 break-words font-heading text-[clamp(2.5rem,10vw,4.5rem)] font-bold leading-[1.04] tracking-[-0.065em] text-[#202124] sm:mt-8 sm:text-[clamp(3rem,7vw,6.5rem)] sm:leading-[1.02]">
                {project.title}
                <span className={`ml-1 sm:ml-2 ${accent.text}`}>.</span>
              </h1>

              <p className="mt-7 max-w-2xl font-heading text-lg font-medium leading-relaxed text-[#5F6368] sm:mt-8 sm:text-2xl">
                {project.tagline}
              </p>

              <p className="mt-4 max-w-xl text-sm leading-7 text-[#5F6368] sm:mt-5 sm:text-base sm:leading-8">
                {project.description}
              </p>

              <div className="mt-7 flex flex-wrap gap-3 sm:mt-9 sm:gap-4">
                {project.liveUrl && (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-full bg-[#4285F4] px-5 py-3 text-xs font-bold !text-white shadow-lg shadow-[#4285F4]/20 transition-all hover:-translate-y-1 hover:bg-[#3367D6] sm:gap-3 sm:px-7 sm:py-4 sm:text-sm"
                  >
                    <Globe2 size={16} />
                    View Live Project
                    <ArrowUpRight size={16} />
                  </a>
                )}

                {project.githubUrl && (
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-full border border-[#202124]/15 bg-white/70 px-5 py-3 text-xs font-bold text-[#202124] transition-all hover:border-[#202124] hover:bg-white sm:gap-3 sm:px-7 sm:py-4 sm:text-sm"
                  >
                    <GitHubIcon size={17} />
                    Source Code
                    <ArrowUpRight size={16} />
                  </a>
                )}
              </div>
            </div>

            {/* RIGHT: CREATIVE PROJECT IMAGE COMPOSITION */}
            <div className="relative min-w-0">
              <ProjectHeroVisual
                slug={project.slug}
                title={project.title}
                accent={project.accent}
              />
            </div>
          </div>

          {/* PROJECT OVERVIEW PANEL */}
          <div className="relative mt-10 overflow-hidden rounded-[24px] border border-[#202124]/10 bg-[#202124] p-4 shadow-2xl shadow-[#202124]/10 sm:mt-16 sm:rounded-[32px] sm:p-8 lg:mt-20 lg:p-12">
            <div className="absolute -right-24 -top-24 h-80 w-80 rounded-full bg-white/[0.04] blur-3xl" />
            <div className="absolute -bottom-32 -left-20 h-80 w-80 rounded-full bg-white/[0.04] blur-3xl" />

            <div className="relative">
              <div className="flex items-center justify-between border-b border-white/10 pb-4 sm:pb-5">
                <div className="flex items-center gap-1.5 sm:gap-2">
                  <span className="h-2.5 w-2.5 rounded-full bg-[#EA4335] sm:h-3 sm:w-3" />
                  <span className="h-2.5 w-2.5 rounded-full bg-[#FBBC05] sm:h-3 sm:w-3" />
                  <span className="h-2.5 w-2.5 rounded-full bg-[#34A853] sm:h-3 sm:w-3" />
                </div>

                <span className="text-[9px] font-medium text-white/40 sm:text-xs">
                  PROJECT OVERVIEW
                </span>

                <span className="text-[10px] font-bold text-white/50 sm:text-xs">
                  {project.number}
                </span>
              </div>

              <div className="grid gap-6 py-7 sm:gap-10 sm:py-12 lg:grid-cols-[1fr_0.8fr] lg:items-center lg:py-16">
                <div>
                  <span className={`text-[10px] font-bold uppercase tracking-[0.16em] sm:text-xs sm:tracking-[0.2em] ${accent.text}`}>
                    {project.category}
                  </span>

                  <h2 className="mt-3 font-heading text-2xl font-bold leading-tight tracking-tight text-white sm:mt-5 sm:text-5xl">
                    {project.title}
                  </h2>

                  <p className="mt-3 max-w-xl text-xs leading-6 text-white/55 sm:mt-5 sm:text-base sm:leading-7">
                    {project.description}
                  </p>
                </div>

                <div className="rounded-[20px] border border-white/10 bg-white/[0.05] p-4 sm:rounded-[26px] sm:p-8">
                  <div className="flex items-center gap-3">
                    <div className={`flex h-10 w-10 items-center justify-center rounded-xl sm:h-12 sm:w-12 sm:rounded-2xl ${accent.background} ${accent.text}`}>
                      <Layers3 size={20} className="sm:h-[23px] sm:w-[23px]" />
                    </div>

                    <div>
                      <p className="text-[10px] font-medium text-white/45 sm:text-xs">
                        Built with
                      </p>
                      <p className="mt-1 text-xs font-bold text-white sm:text-sm">
                        Modern Web Technologies
                      </p>
                    </div>
                  </div>

                  <div className="mt-5 flex flex-wrap gap-1.5 sm:mt-7 sm:gap-2">
                    {project.technologies.slice(0, 6).map((technology) => (
                      <span
                        key={technology}
                        className="rounded-full border border-white/10 bg-white/[0.06] px-2.5 py-1.5 text-[10px] font-medium text-white/70 sm:px-3 sm:py-2 sm:text-xs"
                      >
                        {technology}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3 border-t border-white/10 pt-4 sm:gap-4 sm:pt-5">
                <span className="text-[8px] font-medium text-white/40 sm:text-xs">
                  MEHMOOD UL HAQ · FULL-STACK WEB DEVELOPER
                </span>

                {project.liveUrl && (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-[10px] font-bold text-white/70 transition-colors hover:text-white sm:gap-2 sm:text-xs"
                  >
                    Visit website
                    <ExternalLink size={12} className="sm:h-[14px] sm:w-[14px]" />
                  </a>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ==================================
          PROJECT GALLERY
          Immediately after hero
      ================================== */}

      <ProjectGallery
        slug={project.slug}
        title={project.title}
        accent={project.accent}
      />

      {/* ==================================
          OVERVIEW
      ================================== */}

      <section className="bg-white px-4 py-14 sm:px-8 sm:py-24 lg:px-12 lg:py-28">
        <div className="mx-auto grid max-w-[1440px] gap-6 sm:gap-12 lg:grid-cols-[0.7fr_1.3fr]">
          <div>
            <span className="text-[10px] font-bold uppercase tracking-[0.18em] text-[#4285F4] sm:text-xs sm:tracking-[0.2em]">
              The Project
            </span>

            <h2 className="mt-3 font-heading text-3xl font-bold tracking-tight text-[#202124] sm:mt-5 sm:text-5xl">
              Overview<span className={accent.text}>.</span>
            </h2>
          </div>

          <div className="space-y-4 sm:space-y-6">
            {project.overview.map((paragraph, index) => (
              <p
                key={index}
                className="text-sm leading-7 text-[#5F6368] sm:text-lg sm:leading-9"
              >
                {paragraph}
              </p>
            ))}
          </div>
        </div>
      </section>

      {/* ==================================
          FEATURES
      ================================== */}

      <section className="px-4 py-14 sm:px-8 sm:py-24 lg:px-12 lg:py-28">
        <div className="mx-auto max-w-[1440px]">
          <div className="mb-8 max-w-2xl sm:mb-14">
            <span className="text-[10px] font-bold uppercase tracking-[0.18em] text-[#4285F4] sm:text-xs sm:tracking-[0.2em]">
              What It Offers
            </span>

            <h2 className="mt-3 font-heading text-3xl font-bold tracking-tight text-[#202124] sm:mt-5 sm:text-5xl">
              Key Features<span className={accent.text}>.</span>
            </h2>

            <p className="mt-3 text-sm leading-7 text-[#5F6368] sm:mt-5 sm:text-base sm:leading-8">
              A closer look at the main capabilities and experiences
              included in this project.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-3">
            {project.features.map((feature, index) => {
              const Icon = feature.icon;

              return (
                <div
                  key={feature.title}
                  className="group rounded-[18px] border border-[#202124]/10 bg-white p-3.5 transition-all duration-300 hover:-translate-y-1 hover:border-[#4285F4]/30 hover:shadow-xl hover:shadow-[#202124]/5 sm:rounded-[26px] sm:p-8"
                >
                  <div className={`flex h-9 w-9 items-center justify-center rounded-xl sm:h-12 sm:w-12 sm:rounded-2xl ${accent.background} ${accent.text} transition-transform duration-300 group-hover:scale-110`}>
                    <Icon size={18} className="sm:h-[23px] sm:w-[23px]" />
                  </div>

                  <span className="mt-4 block text-[9px] font-bold tracking-[0.1em] text-[#9AA0A6] sm:mt-7 sm:text-xs sm:tracking-[0.15em]">
                    FEATURE {String(index + 1).padStart(2, "0")}
                  </span>

                  <h3 className="mt-2 font-heading text-sm font-bold leading-snug text-[#202124] sm:mt-3 sm:text-xl">
                    {feature.title}
                  </h3>

                  <p className="mt-2 text-[11px] leading-5 text-[#5F6368] sm:mt-3 sm:text-sm sm:leading-7">
                    {feature.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ==================================
          TECHNOLOGY STACK
      ================================== */}

      <section className="bg-[#202124] px-4 py-14 text-white sm:px-8 sm:py-24 lg:px-12 lg:py-28">
        <div className="mx-auto grid max-w-[1440px] gap-7 sm:gap-14 lg:grid-cols-[0.8fr_1.2fr]">
          <div>
            <span className="inline-flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.18em] text-[#8AB4F8] sm:text-xs sm:tracking-[0.2em]">
              <Code2 size={14} />
              Under The Hood
            </span>

            <h2 className="mt-4 font-heading text-3xl font-bold tracking-tight sm:mt-6 sm:text-5xl">
              Technology
              <span className="text-[#8AB4F8]"> Stack.</span>
            </h2>

            <p className="mt-4 max-w-md text-sm leading-7 text-white/55 sm:mt-6 sm:text-base sm:leading-8">
              The technologies used to develop this project and bring
              its functionality together.
            </p>
          </div>

          <div className="rounded-[22px] border border-white/10 bg-white/[0.04] p-4 sm:rounded-[28px] sm:p-10">
            <div className="mb-5 flex items-center gap-3 sm:mb-8">
              <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#4285F4]/15 text-[#8AB4F8] sm:h-11 sm:w-11 sm:rounded-xl">
                <Layers3 size={18} className="sm:h-[21px] sm:w-[21px]" />
              </div>

              <div>
                <h3 className="font-heading text-base font-bold sm:text-lg">
                  Technologies Used
                </h3>
                <p className="mt-1 text-[10px] text-white/40 sm:text-xs">
                  Project technology stack
                </p>
              </div>
            </div>

            <div className="flex flex-wrap gap-2 sm:gap-3">
              {project.technologies.map((technology) => (
                <span
                  key={technology}
                  className="rounded-full border border-white/10 bg-white/[0.06] px-3 py-2 text-[11px] font-medium text-white/75 transition-colors hover:border-[#8AB4F8]/50 hover:text-white sm:px-4 sm:py-3 sm:text-sm"
                >
                  {technology}
                </span>
              ))}
            </div>

            <div className="mt-6 border-t border-white/10 pt-5 sm:mt-10 sm:pt-7">
              <div className="flex items-center gap-2.5 text-xs text-white/55 sm:gap-3 sm:text-sm">
                <Database size={16} className="shrink-0 text-[#8AB4F8] sm:h-[17px] sm:w-[17px]" />
                Built with a project-specific technology stack.
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ==================================
          PROJECT NAVIGATION
      ================================== */}

      <section className="px-4 py-14 sm:px-8 sm:py-24 lg:px-12 lg:py-28">
        <div className="mx-auto max-w-[1440px]">
          <div className="flex flex-col justify-between gap-5 border-b border-[#202124]/10 pb-7 sm:flex-row sm:items-end sm:gap-8 sm:pb-10">
            <div>
              <span className="text-[10px] font-bold uppercase tracking-[0.18em] text-[#4285F4] sm:text-xs sm:tracking-[0.2em]">
                Keep Exploring
              </span>

              <h2 className="mt-3 font-heading text-3xl font-bold tracking-tight text-[#202124] sm:mt-4 sm:text-5xl">
                More Projects<span className="text-[#4285F4]">.</span>
              </h2>
            </div>

            <Link
              href="/projects"
              className="inline-flex items-center gap-2 text-xs font-bold text-[#4285F4] transition-colors hover:text-[#3367D6] sm:text-sm"
            >
              View All Projects
              <ArrowRight size={16} />
            </Link>
          </div>

          {nextProject && (
            <Link
              href={`/projects/${nextProject.slug}`}
              className="group mt-6 flex flex-col justify-between gap-5 rounded-[22px] border border-[#202124]/10 bg-white p-5 transition-all hover:-translate-y-1 hover:border-[#4285F4]/30 hover:shadow-xl hover:shadow-[#202124]/5 sm:mt-10 sm:flex-row sm:items-center sm:gap-8 sm:rounded-[28px] sm:p-10"
            >
              <div>
                <span className="text-[10px] font-bold uppercase tracking-[0.14em] text-[#9AA0A6] sm:text-xs sm:tracking-[0.16em]">
                  Next Project · {nextProject.number}
                </span>

                <h3 className="mt-3 font-heading text-2xl font-bold tracking-tight text-[#202124] transition-colors group-hover:text-[#4285F4] sm:mt-4 sm:text-4xl">
                  {nextProject.title}
                </h3>

                <p className="mt-2 text-xs leading-6 text-[#5F6368] sm:mt-3 sm:text-sm">
                  {nextProject.tagline}
                </p>
              </div>

              <div className="flex h-11 w-11 shrink-0 items-center justify-center self-end rounded-full bg-[#4285F4] text-white transition-transform duration-300 group-hover:rotate-[-45deg] sm:h-14 sm:w-14">
                <ArrowUpRight size={21} className="sm:h-[25px] sm:w-[25px]" />
              </div>
            </Link>
          )}
        </div>
      </section>

      {/* ==================================
          CONTACT CTA
      ================================== */}

      <section className="px-4 pb-14 sm:px-8 sm:pb-24 lg:px-12 lg:pb-32">
        <div className="relative mx-auto max-w-[1440px] overflow-hidden rounded-[26px] bg-[#4285F4] px-5 py-10 text-white sm:rounded-[36px] sm:px-12 sm:py-20 lg:px-20 lg:py-24">
          <div className="pointer-events-none absolute -right-16 -top-20 h-48 w-48 rounded-full border-[24px] border-white/10 sm:h-80 sm:w-80 sm:border-[35px]" />

          <div className="pointer-events-none absolute -bottom-32 -right-10 h-56 w-56 rounded-full bg-[#34A853]/30 blur-[90px] sm:h-80 sm:w-80" />

          <div className="pointer-events-none absolute -left-24 -top-24 h-48 w-48 rounded-full bg-white/10 blur-[80px] sm:h-64 sm:w-64" />

          <div className="relative z-10 max-w-3xl">
            <span className="inline-flex items-center gap-2 rounded-full border border-white/30 bg-white/10 px-3 py-2 text-[10px] font-bold uppercase tracking-[0.13em] !text-white sm:px-4 sm:text-xs sm:tracking-[0.16em]">
              <Rocket size={14} />
              Let&apos;s Connect
            </span>

            <h2 className="mt-5 font-heading text-3xl font-bold leading-tight tracking-tight !text-white sm:mt-7 sm:text-5xl lg:text-6xl">
              Have a project worth building?
            </h2>

            <p className="mt-4 max-w-xl text-sm leading-7 !text-white/80 sm:mt-6 sm:text-base sm:leading-8">
              Whether you have a clear vision or just an idea,
              I&apos;d love to hear about it. Let&apos;s create something
              useful, thoughtful and meaningful together.
            </p>

            <Link
              href="/contact"
              className="group mt-6 inline-flex items-center gap-2 rounded-full bg-white px-5 py-3 text-xs font-bold !text-[#202124] transition-all hover:-translate-y-1 hover:bg-[#F1F3F4] hover:shadow-xl sm:mt-9 sm:gap-3 sm:px-7 sm:py-4 sm:text-sm"
            >
              Get in Touch
              <ArrowUpRight
                size={16}
                className="transition-transform group-hover:translate-x-1 group-hover:-translate-y-1 sm:h-[18px] sm:w-[18px]"
              />
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
