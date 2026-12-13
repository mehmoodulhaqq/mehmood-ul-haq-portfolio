
import Link from "next/link";
import {
  ArrowDown,
  ArrowUpRight,
  Code2,
  Layers3,
  Sparkles,
  Mail,
  BriefcaseBusiness,
  Database,
  Braces,
} from "lucide-react";

import ProjectCard, { Project } from "@/components/ProjectCard";

/* ========================================
   PROJECT DATA
======================================== */

const projects: Project[] = [
  {
    slug: "fable",
    number: "01",
    title: "Fable AI Platform",
    category: "AI Platform",
    description:
      "A full-stack AI character platform featuring character discovery, creation, customization, AI conversations, image generation, group conversations and creator profiles.",
    technologies: [
      "Next.js",
      "TypeScript",
      "Supabase",
      "PostgreSQL",
      "Gemini",
      "Cloudflare AI",
    ],
    image: "/projects/fable.png",
    images: [
      "/projects/fable-2.png",
      "/projects/fable-3.png",
      "/projects/fable-4.png",
      "/projects/fable-5.png",
      "/projects/fable-6.png",
    ],
    liveUrl: "https://fable-verse.vercel.app",
    githubUrl: "https://github.com/mehmoodulhaqq/Fable",
    featured: true,
    accent: "blue",
  },
  {
    slug: "nexus-workroom",
    number: "02",
    title: "Nexus Workroom",
    category: "Business Management",
    description:
      "A freelancer business management application designed to bring work activities and business information together in one organized workspace.",
    technologies: ["Next.js", "Supabase", "Gemini"],
    image: "/projects/nexus.png",
    images: [
      "/projects/nexus-2.png",
      "/projects/nexus-3.png",
      "/projects/nexus-4.png",
      "/projects/nexus-5.png",
      "/projects/nexus-6.png",
    ],
    liveUrl: "https://nexus-workroom.vercel.app",
    githubUrl: "https://github.com/mehmoodulhaqq/Nexus",
    featured: true,
    accent: "green",
  },
  {
    slug: "bookwell",
    number: "03",
    title: "Bookwell",
    category: "E-commerce",
    description:
      "A full-stack online bookstore built to provide a modern book discovery and shopping experience, supported by a custom backend and database.",
    technologies: [
      "React",
      "Node.js",
      "Express.js",
      "PostgreSQL",
      "Cloudinary",
    ],
    image: "/projects/bookwell.png",
    images: [
      "/projects/bookwell-2.png",
      "/projects/bookwell-3.png",
      "/projects/bookwell-4.png",
      "/projects/bookwell-5.png",
      "/projects/bookwell-6.png",
    ],
    liveUrl: "https://bookwell-haven.vercel.app",
    githubUrl: "https://github.com/mehmoodulhaqq/Bookwell",
    featured: true,
    accent: "red",
  },
  {
    slug: "everleaf",
    number: "04",
    title: "Everleaf",
    category: "Productivity",
    description:
      "A personal reading tracker that helps readers organize their books and keep track of their reading journey through a clean, modern interface.",
    technologies: ["React", "Vite", "Firebase"],
    image: "/projects/everleaf.png",
    images: [
      "/projects/everleaf-2.png",
      "/projects/everleaf-3.png",
      "/projects/everleaf-4.png",
      "/projects/everleaf-5.png",
      "/projects/everleaf-6.png",
    ],
    liveUrl: "https://everleafreads.vercel.app",
    githubUrl: "https://github.com/mehmoodulhaqq/everleaf",
    accent: "green",
  },
  {
    slug: "generative-art-playground",
    number: "05",
    title: "Generative Art Playground",
    category: "Creative Development",
    description:
      "An interactive creative coding project exploring generative visuals and browser-based artwork using fundamental web technologies.",
    technologies: ["HTML", "CSS", "JavaScript"],
    image: "/projects/generative-art.png",
    images: [
      "/projects/generative-art-2.png",
      "/projects/generative-art-3.png",
      "/projects/generative-art-4.png",
      "/projects/generative-art-5.png",
      "/projects/generative-art-6.png",
    ],
    liveUrl: "https://my-art-playground.vercel.app",
    accent: "yellow",
  },
  {
    slug: "elora",
    number: "06",
    title: "Elora",
    category: "Real-Time Chat",
    description:
      "A modern chat application built to bring real-time conversations into a clean and focused digital experience.",
    technologies: ["Next.js", "Supabase"],
    image: "/projects/elora.png",
    images: [
      "/projects/elora-2.png",
      "/projects/elora-3.png",
      "/projects/elora-4.png",
      "/projects/elora-5.png",
      "/projects/elora-6.png",
    ],
    liveUrl: "https://elora-chat.vercel.app",
    githubUrl: "https://github.com/mehmoodulhaqq/elora",
    accent: "blue",
  },
];

/* ========================================
   PAGE
======================================== */

export default function ProjectsPage() {
  return (
    <main className="overflow-hidden">
      {/* ==================================
          PAGE HERO
      ================================== */}

      <section className="relative px-4 pb-14 pt-20 sm:px-8 sm:pb-24 sm:pt-32 lg:px-12">
        <div className="pointer-events-none absolute -right-32 top-10 h-[400px] w-[400px] rounded-full bg-[#4285F4]/10 blur-[110px]" />
        <div className="pointer-events-none absolute -left-32 bottom-0 h-[300px] w-[300px] rounded-full bg-[#FBBC05]/15 blur-[100px]" />

        <div className="relative mx-auto max-w-[1440px]">
          {/* Hero content */}
          <div className="grid items-center gap-8 sm:gap-14 lg:grid-cols-[1.15fr_0.85fr] lg:gap-10">
            {/* Left side */}
            <div>
              <span className="mb-5 inline-flex items-center gap-2 rounded-full border border-[#202124]/10 bg-white/70 px-3 py-2 text-[10px] font-bold uppercase tracking-[0.14em] text-[#4285F4] shadow-sm sm:mb-7 sm:gap-3 sm:px-4 sm:py-2.5 sm:text-xs sm:tracking-[0.16em]">
                <Layers3 size={14} />
                My Portfolio
              </span>

              <h1 className="font-heading text-[clamp(2.7rem,11vw,4.5rem)] font-bold leading-[1.03] tracking-[-0.065em] text-[#202124] sm:text-[clamp(3.5rem,8vw,7rem)] sm:leading-[1.02]">
                Ideas turned
                <br />
                into{" "}
                <span className="relative inline-block text-[#4285F4]">
                  reality.
                  <svg
                    className="absolute -bottom-2 left-0 w-full sm:-bottom-3"
                    viewBox="0 0 260 16"
                    fill="none"
                    aria-hidden="true"
                  >
                    <path
                      d="M3 11C68 2 178 2 257 9"
                      stroke="#FBBC05"
                      strokeWidth="6"
                      strokeLinecap="round"
                    />
                  </svg>
                </span>
              </h1>

              <p className="mt-6 max-w-2xl text-sm leading-7 text-[#5F6368] sm:mt-9 sm:text-lg sm:leading-9">
                A collection of web applications, experiments and digital
                products I&apos;ve built. Each project represents a different
                challenge, an opportunity to learn and a chance to turn an
                idea into something functional.
              </p>

              <div className="mt-7 flex flex-wrap items-center gap-3 sm:mt-10 sm:gap-4">
                <a
                  href="#selected-projects"
                  className="group inline-flex items-center gap-2 rounded-full bg-[#4285F4] px-5 py-3 text-xs font-bold !text-white shadow-lg shadow-[#4285F4]/20 transition-all hover:-translate-y-1 hover:bg-[#3367D6] hover:shadow-xl sm:gap-3 sm:px-7 sm:py-4 sm:text-sm"
                >
                  Explore Projects
                  <ArrowDown
                    size={16}
                    className="transition-transform group-hover:translate-y-1 sm:h-[18px] sm:w-[18px]"
                  />
                </a>

                <Link
                  href="/contact"
                  className="group inline-flex items-center gap-2 rounded-full border border-[#202124]/15 bg-white/60 px-5 py-3 text-xs font-bold text-[#202124] transition-all hover:-translate-y-1 hover:border-[#4285F4] hover:text-[#4285F4] sm:px-7 sm:py-4 sm:text-sm"
                >
                  Let&apos;s Talk
                  <ArrowUpRight
                    size={16}
                    className="transition-transform group-hover:translate-x-1 group-hover:-translate-y-1 sm:h-[17px] sm:w-[17px]"
                  />
                </Link>
              </div>
            </div>

            {/* Right side - Creative technology visual */}
            <div className="relative mx-auto w-full max-w-[310px] sm:max-w-[410px] lg:ml-auto">
              {/* Background decoration */}
              <div className="pointer-events-none absolute -right-8 -top-8 h-36 w-36 rounded-full bg-[#4285F4]/10 blur-3xl" />
              <div className="pointer-events-none absolute -bottom-8 -left-8 h-36 w-36 rounded-full bg-[#34A853]/10 blur-3xl" />

              <div className="relative rounded-[24px] border border-[#202124]/10 bg-white/80 p-4 shadow-[0_24px_70px_-35px_rgba(32,33,36,0.25)] backdrop-blur-sm sm:rounded-[30px] sm:p-7">
                {/* Visual header */}
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-1.5 sm:gap-2">
                    <span className="h-2 w-2 rounded-full bg-[#EA4335] sm:h-2.5 sm:w-2.5" />
                    <span className="h-2 w-2 rounded-full bg-[#FBBC05] sm:h-2.5 sm:w-2.5" />
                    <span className="h-2 w-2 rounded-full bg-[#34A853] sm:h-2.5 sm:w-2.5" />
                  </div>

                  <span className="text-[8px] font-bold uppercase tracking-[0.16em] text-[#9AA0A6] sm:text-[10px] sm:tracking-[0.2em]">
                    Development Stack
                  </span>
                </div>

                {/* Main visual */}
                <div className="relative my-5 flex items-center justify-center sm:my-9">
                  <div className="absolute h-36 w-36 rounded-full border border-dashed border-[#4285F4]/25 sm:h-48 sm:w-48" />
                  <div className="absolute h-24 w-24 rounded-full border border-[#34A853]/20 sm:h-32 sm:w-32" />

                  {/* Center */}
                  <div className="relative z-10 flex h-20 w-20 items-center justify-center rounded-[22px] bg-[#4285F4] shadow-xl shadow-[#4285F4]/20 sm:h-24 sm:w-24 sm:rounded-[26px]">
                    <span className="font-heading text-3xl font-bold text-white sm:text-4xl">
                      M.
                    </span>
                  </div>

                  {/* Floating technology nodes */}
                  <div className="absolute left-[8%] top-[12%] flex h-9 w-9 items-center justify-center rounded-xl border border-[#4285F4]/15 bg-white text-[#4285F4] shadow-md sm:h-11 sm:w-11 sm:rounded-2xl">
                    <Braces size={18} className="sm:h-[21px] sm:w-[21px]" />
                  </div>

                  <div className="absolute right-[8%] top-[15%] flex h-9 w-9 items-center justify-center rounded-xl border border-[#34A853]/15 bg-white text-[#34A853] shadow-md sm:h-11 sm:w-11 sm:rounded-2xl">
                    <Database size={17} className="sm:h-5 sm:w-5" />
                  </div>

                  <div className="absolute bottom-[5%] left-[19%] flex h-9 w-9 items-center justify-center rounded-xl border border-[#FBBC05]/30 bg-white text-[#A87900] shadow-md sm:h-11 sm:w-11 sm:rounded-2xl">
                    <Code2 size={17} className="sm:h-5 sm:w-5" />
                  </div>

                  <div className="absolute bottom-[5%] right-[19%] flex h-9 w-9 items-center justify-center rounded-xl border border-[#EA4335]/15 bg-white text-[#EA4335] shadow-md sm:h-11 sm:w-11 sm:rounded-2xl">
                    <Sparkles size={16} className="sm:h-[19px] sm:w-[19px]" />
                  </div>
                </div>

                {/* Technology labels */}
                <div className="flex flex-wrap justify-center gap-1.5 sm:gap-2">
                  {["Next.js", "React", "Supabase", "Node.js"].map((tech) => (
                    <span
                      key={tech}
                      className="rounded-full border border-[#202124]/10 bg-[#F1F3F4] px-2.5 py-1.5 text-[9px] font-semibold text-[#5F6368] sm:px-3 sm:py-2 sm:text-[11px]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                {/* Bottom label */}
                <div className="mt-4 flex items-center justify-between border-t border-[#202124]/10 pt-4 sm:mt-6 sm:pt-5">
                  <div>
                    <p className="text-[11px] font-bold text-[#202124] sm:text-xs">
                      Ideas into applications
                    </p>
                    <p className="mt-1 text-[9px] text-[#9AA0A6] sm:text-[10px]">
                      Frontend · Backend · Integrations
                    </p>
                  </div>

                  <div className="flex h-8 w-8 items-center justify-center rounded-full bg-[#4285F4]/10 text-[#4285F4] sm:h-9 sm:w-9">
                    <ArrowUpRight size={16} className="sm:h-[18px] sm:w-[18px]" />
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Project overview statistics */}
          <div className="mt-12 grid grid-cols-2 gap-x-4 gap-y-5 border-t border-[#202124]/10 pt-6 sm:mt-20 sm:grid-cols-4 sm:gap-4 sm:pt-8">
            <div>
              <p className="font-heading text-2xl font-bold text-[#4285F4] sm:text-3xl">
                06
              </p>
              <p className="mt-1.5 text-[10px] font-semibold text-[#5F6368] sm:mt-2 sm:text-xs">
                Featured Projects
              </p>
            </div>

            <div>
              <p className="font-heading text-2xl font-bold text-[#EA4335] sm:text-3xl">
                04
              </p>
              <p className="mt-1.5 text-[10px] font-semibold text-[#5F6368] sm:mt-2 sm:text-xs">
                Full-Stack Applications
              </p>
            </div>

            <div>
              <p className="font-heading text-2xl font-bold text-[#34A853] sm:text-3xl">
                10+
              </p>
              <p className="mt-1.5 text-[10px] font-semibold text-[#5F6368] sm:mt-2 sm:text-xs">
                Technologies Used
              </p>
            </div>

            <div>
              <p className="font-heading text-2xl font-bold text-[#9A7000] sm:text-3xl">
                ∞
              </p>
              <p className="mt-1.5 text-[10px] font-semibold text-[#5F6368] sm:mt-2 sm:text-xs">
                Ideas to Explore
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ==================================
          FEATURED PROJECTS
      ================================== */}

      {/* Featured Projects */}
      <section className="bg-[#202124] px-5 py-20 text-white sm:px-8 sm:py-24 lg:px-12 lg:py-28">
        <div className="mx-auto max-w-[1440px]">
          <div className="mb-12 flex flex-col justify-between gap-6 sm:mb-16 sm:flex-row sm:items-end">
            <div>
              <p className="mb-4 text-sm font-bold uppercase tracking-[0.2em] text-[#4285F4]">
                Selected Work
              </p>

              <h2 className="max-w-2xl text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl">
                Featured Projects<span className="text-[#4285F4]">.</span>
              </h2>
            </div>

            <p className="max-w-md text-sm leading-7 text-white/60 sm:text-base">
              A collection of projects showcasing my approach to building
              modern, functional, and user-focused web applications.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 sm:gap-6 xl:grid-cols-3 xl:gap-7">
            {projects.map((project) => (
              <ProjectCard key={project.slug} project={project} />
            ))}
          </div>
        </div>
      </section>

      {/* ==================================
          DEVELOPMENT APPROACH
      ================================== */}

      <section className="px-4 py-14 sm:px-8 sm:py-24 lg:px-12 lg:py-32">
        <div className="mx-auto grid max-w-[1440px] gap-8 sm:gap-14 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
          <div>
            <span className="mb-4 inline-flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.18em] text-[#4285F4] sm:mb-5 sm:text-xs sm:tracking-[0.2em]">
              <Code2 size={14} />
              Behind the Projects
            </span>

            <h2 className="font-heading text-3xl font-bold tracking-tight text-[#202124] sm:text-5xl">
              More than just
              <span className="text-[#4285F4]"> writing code.</span>
            </h2>

            <p className="mt-4 max-w-xl text-sm leading-7 text-[#5F6368] sm:mt-6 sm:text-base sm:leading-8">
              Every application involves more than its visible interface.
              I explore the underlying architecture, data flow,
              integrations and decisions that bring a product together.
            </p>

            <Link
              href="/about"
              className="group mt-6 inline-flex items-center gap-2 text-sm font-bold text-[#202124] transition-colors hover:text-[#4285F4] sm:mt-8"
            >
              Learn about my approach
              <ArrowUpRight
                size={17}
                className="transition-transform group-hover:translate-x-1 group-hover:-translate-y-1"
              />
            </Link>
          </div>

          <div className="grid grid-cols-2 gap-3 sm:gap-4">
            <div className="rounded-[20px] bg-[#4285F4]/10 p-4 sm:rounded-[28px] sm:p-7">
              <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#4285F4] text-white sm:h-12 sm:w-12 sm:rounded-2xl">
                <Layers3 size={19} className="sm:h-[23px] sm:w-[23px]" />
              </div>
              <h3 className="mt-4 font-heading text-sm font-bold text-[#202124] sm:mt-6 sm:text-xl">
                Thoughtful Interfaces
              </h3>
              <p className="mt-2 text-xs leading-6 text-[#5F6368] sm:mt-3 sm:text-sm sm:leading-7">
                Responsive layouts and clear interactions designed around
                the people using the product.
              </p>
            </div>

            <div className="rounded-[20px] bg-[#34A853]/10 p-4 sm:rounded-[28px] sm:p-7">
              <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#34A853] text-white sm:h-12 sm:w-12 sm:rounded-2xl">
                <Code2 size={19} className="sm:h-[23px] sm:w-[23px]" />
              </div>
              <h3 className="mt-4 font-heading text-sm font-bold text-[#202124] sm:mt-6 sm:text-xl">
                Application Logic
              </h3>
              <p className="mt-2 text-xs leading-6 text-[#5F6368] sm:mt-3 sm:text-sm sm:leading-7">
                Connecting frontend experiences with application logic,
                APIs and backend functionality.
              </p>
            </div>

            <div className="rounded-[20px] bg-[#FBBC05]/20 p-4 sm:rounded-[28px] sm:p-7">
              <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#FBBC05] text-[#202124] sm:h-12 sm:w-12 sm:rounded-2xl">
                <Layers3 size={19} className="sm:h-[23px] sm:w-[23px]" />
              </div>
              <h3 className="mt-4 font-heading text-sm font-bold text-[#202124] sm:mt-6 sm:text-xl">
                Data &amp; Integration
              </h3>
              <p className="mt-2 text-xs leading-6 text-[#5F6368] sm:mt-3 sm:text-sm sm:leading-7">
                Working with databases, authentication and external
                services to connect application features.
              </p>
            </div>

            <div className="rounded-[20px] bg-[#EA4335]/10 p-4 sm:rounded-[28px] sm:p-7">
              <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#EA4335] text-white sm:h-12 sm:w-12 sm:rounded-2xl">
                <Sparkles size={19} className="sm:h-[23px] sm:w-[23px]" />
              </div>
              <h3 className="mt-4 font-heading text-sm font-bold text-[#202124] sm:mt-6 sm:text-xl">
                Continuous Learning
              </h3>
              <p className="mt-2 text-xs leading-6 text-[#5F6368] sm:mt-3 sm:text-sm sm:leading-7">
                Exploring technologies and improving through practical
                development and experimentation.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ==================================
          CONTACT CTA
      ================================== */}

      <section className="px-4 pb-14 sm:px-8 sm:pb-24 lg:px-12 lg:pb-32">
        <div className="relative mx-auto max-w-[1440px] overflow-hidden rounded-[26px] bg-[#4285F4] px-5 py-10 !text-white sm:rounded-[36px] sm:px-12 sm:py-20 lg:px-20 lg:py-24">
          {/* Decorative shapes */}
          <div className="pointer-events-none absolute -right-16 -top-24 h-48 w-48 rounded-full border-[24px] border-white/10 sm:h-72 sm:w-72 sm:border-[35px]" />
          <div className="pointer-events-none absolute -bottom-36 right-1/3 h-56 w-56 rounded-full bg-[#34A853]/30 blur-2xl sm:h-72 sm:w-72" />
          <div className="pointer-events-none absolute -left-16 bottom-0 h-32 w-32 rounded-full bg-[#FBBC05]/30 blur-2xl sm:h-40 sm:w-40" />

          <div className="relative max-w-3xl !text-white">
            <span className="inline-flex items-center gap-2 rounded-full border border-white/30 bg-white/10 px-3 py-2 text-[10px] font-bold uppercase tracking-[0.14em] !text-white sm:px-4 sm:text-xs sm:tracking-[0.18em]">
              <Sparkles size={14} className="!text-white" />
              Have a project in mind?
            </span>

            <h2 className="mt-5 font-heading text-3xl font-bold leading-tight tracking-tight !text-white sm:mt-7 sm:text-5xl lg:text-7xl">
              Let&apos;s build something great.
            </h2>

            <p className="mt-4 max-w-xl text-sm leading-7 !text-white/90 sm:mt-6 sm:text-lg sm:leading-8">
              Seen something you like? Have an idea of your own?
              Let&apos;s discuss your next project and turn it into something meaningful.
            </p>

            <div className="mt-6 flex flex-wrap gap-3 sm:mt-9 sm:gap-4">
              <a
                href="mailto:eli4707273@gmail.com"
                className="group inline-flex items-center gap-2 rounded-full bg-white px-5 py-3 text-xs font-bold !text-[#202124] shadow-lg transition-all duration-300 hover:-translate-y-1 hover:bg-[#F1F3F4] hover:shadow-xl sm:gap-3 sm:px-7 sm:py-4 sm:text-sm"
              >
                <Mail size={16} />
                Email Me
                <ArrowUpRight
                  size={16}
                  className="transition-transform group-hover:translate-x-1 group-hover:-translate-y-1 sm:h-[18px] sm:w-[18px]"
                />
              </a>

              <a
                href="https://www.fiverr.com/sellers/mehmoodulhaq22"
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-2 rounded-full border border-white/50 bg-white/10 px-5 py-3 text-xs font-bold !text-white transition-all duration-300 hover:-translate-y-1 hover:bg-white/20 sm:gap-3 sm:px-7 sm:py-4 sm:text-sm"
              >
                <BriefcaseBusiness size={16} />
                Fiverr Profile
                <ArrowUpRight
                  size={16}
                  className="transition-transform group-hover:translate-x-1 group-hover:-translate-y-1 sm:h-[18px] sm:w-[18px]"
                />
              </a>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
