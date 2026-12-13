
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  Code2,
  Database,
  Layers3,
  Sparkles,
  Globe2,
  Workflow,
  Palette,
  Monitor,
  BriefcaseBusiness,
  Mail,
  Server,
  Terminal,
  CheckCircle2,
} from "lucide-react";

import ProjectCard, { type Project } from "@/components/ProjectCard";

/* ========================================
   FEATURED PROJECTS
======================================== */

const projects: Project[] = [
  {
    slug: "fable",
    number: "01",
    title: "Fable AI Platform",
    category: "AI Platform",
    description:
      "A full-stack AI character platform where users can discover characters, create their own personalities, have AI-powered conversations and explore creative experiences.",
    technologies: ["Next.js", "TypeScript", "Supabase", "Gemini"],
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
      "A freelancer business management application designed to bring important work activities and business information into one organized workspace.",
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
    category: "Full-Stack E-commerce",
    description:
      "A full-stack online bookstore built around book discovery, product presentation and a modern shopping experience.",
    technologies: ["React", "Node.js", "Express", "PostgreSQL"],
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
];

/* ========================================
   TECHNOLOGIES
======================================== */

const technologies = [
  "HTML",
  "CSS",
  "JavaScript",
  "TypeScript",
  "React",
  "Next.js",
  "Tailwind CSS",
  "Node.js",
  "Express.js",
  "PostgreSQL",
  "MongoDB",
  "Supabase",
  "Firebase",
  "Git",
  "GitHub",
  "Vercel",
];

/* ========================================
   HOMEPAGE
======================================== */

export default function Home() {
  return (
    <main className="overflow-hidden">
      {/* ==================================
          HERO SECTION
      ================================== */}

      <section className="relative px-5 pb-16 pt-16 sm:px-8 sm:pb-24 sm:pt-28 lg:px-12 lg:pb-32 lg:pt-32">
        {/* Background decoration */}
        <div className="pointer-events-none absolute -right-32 top-10 h-[280px] w-[280px] rounded-full bg-[#4285F4]/10 blur-[80px] sm:h-[420px] sm:w-[420px] sm:blur-[100px]" />
        <div className="pointer-events-none absolute -left-32 bottom-0 h-[220px] w-[220px] rounded-full bg-[#FBBC05]/15 blur-[80px] sm:h-[300px] sm:w-[300px] sm:blur-[100px]" />

        <div className="relative mx-auto grid max-w-[1440px] items-center gap-10 sm:gap-16 lg:grid-cols-[1.15fr_0.85fr] lg:gap-10">
          {/* Hero Content */}
          <div>
            <div className="mb-6 inline-flex items-center gap-2.5 rounded-full border border-[#202124]/10 bg-white/70 px-3.5 py-2 shadow-sm backdrop-blur-sm sm:mb-8 sm:gap-3 sm:px-4 sm:py-2.5">
              <span className="relative flex h-2.5 w-2.5 shrink-0">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#34A853] opacity-50" />
                <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-[#34A853]" />
              </span>

              <span className="text-[11px] font-semibold tracking-wide text-[#5F6368] sm:text-sm">
                Full-Stack Web Developer
              </span>
            </div>

            <h1 className="max-w-4xl font-heading text-[clamp(2.65rem,9vw,6.5rem)] font-bold leading-[1.04] tracking-[-0.065em] text-[#202124] sm:text-[clamp(3.3rem,7vw,6.5rem)]">
              Building the web,
              <br />
              <span className="relative inline-block text-[#4285F4]">
                beyond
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
              </span>{" "}
              the ordinary.
            </h1>

            <p className="mt-6 max-w-xl text-sm leading-7 text-[#5F6368] sm:mt-9 sm:text-lg sm:leading-9">
              I&apos;m Mehmood, a Full-Stack Web Developer focused on building
              modern web applications, meaningful digital products and
              experiences that solve real problems.
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-3 sm:mt-10 sm:gap-4">
              <Link
                href="/projects"
                className="group inline-flex items-center gap-2 rounded-full bg-[#4285F4] px-5 py-3.5 text-xs font-bold !text-white shadow-lg shadow-[#4285F4]/20 transition-all duration-300 hover:-translate-y-1 hover:bg-[#3367D6] hover:!text-white hover:shadow-xl sm:gap-3 sm:px-7 sm:py-4 sm:text-sm"
              >
                Explore My Work
                <ArrowUpRight
                  size={17}
                  className="shrink-0 !text-white transition-transform group-hover:translate-x-1 group-hover:-translate-y-1 sm:h-[18px] sm:w-[18px]"
                />
              </Link>

              <Link
                href="/contact"
                className="inline-flex items-center gap-2 rounded-full border border-[#202124]/15 bg-white/60 px-5 py-3.5 text-xs font-bold text-[#202124] transition-all hover:border-[#4285F4] hover:text-[#4285F4] sm:px-7 sm:py-4 sm:text-sm"
              >
                Let&apos;s Talk
                <ArrowRight size={16} className="sm:h-[17px] sm:w-[17px]" />
              </Link>
            </div>

            {/* Quick highlights */}
            <div className="mt-10 flex flex-wrap gap-x-5 gap-y-3 border-t border-[#202124]/10 pt-6 sm:mt-14 sm:gap-x-8 sm:gap-y-4 sm:pt-7">
              <div className="flex items-center gap-2 text-xs font-medium text-[#5F6368] sm:text-sm">
                <CheckCircle2 size={16} className="shrink-0 text-[#34A853] sm:h-[17px] sm:w-[17px]" />
                Full-Stack Development
              </div>

              <div className="flex items-center gap-2 text-xs font-medium text-[#5F6368] sm:text-sm">
                <CheckCircle2 size={16} className="shrink-0 text-[#34A853] sm:h-[17px] sm:w-[17px]" />
                Modern Technologies
              </div>
            </div>
          </div>

          {/* Hero Visual */}
          <div className="relative mx-auto w-full max-w-[540px]">
            {/* Main visual card */}
            <div className="relative rounded-[24px] border border-white bg-white/80 p-4 shadow-[0_30px_100px_rgba(32,33,36,0.10)] backdrop-blur-xl sm:rounded-[36px] sm:p-7">
              {/* Card heading */}
              <div className="flex items-center justify-between border-b border-[#202124]/10 pb-4 sm:pb-5">
                <div className="flex items-center gap-1.5 sm:gap-2">
                  <span className="h-2.5 w-2.5 rounded-full bg-[#EA4335] sm:h-3 sm:w-3" />
                  <span className="h-2.5 w-2.5 rounded-full bg-[#FBBC05] sm:h-3 sm:w-3" />
                  <span className="h-2.5 w-2.5 rounded-full bg-[#34A853] sm:h-3 sm:w-3" />
                </div>

                <span className="text-[9px] font-semibold tracking-wide text-[#9AA0A6] sm:text-xs">
                  DEVELOPER WORKSPACE
                </span>

                <Code2 size={16} className="text-[#4285F4] sm:h-[18px] sm:w-[18px]" />
              </div>

              {/* Code illustration */}
              <div className="space-y-4 py-6 sm:space-y-5 sm:py-10">
                <div>
                  <p className="mb-2 text-[10px] font-semibold uppercase tracking-[0.18em] text-[#9AA0A6] sm:mb-3 sm:text-xs">
                    A little introduction
                  </p>

                  <h2 className="font-heading text-2xl font-bold tracking-tight text-[#202124] sm:text-4xl">
                    Hello, world!
                    <span className="text-[#4285F4]"> 👋</span>
                  </h2>
                </div>

                <div className="overflow-hidden rounded-xl bg-[#202124] p-3.5 font-mono text-[10px] leading-7 text-white sm:rounded-2xl sm:p-6 sm:text-sm sm:leading-8">
                  <p className="text-[#8AB4F8]">
                    const developer = {"{"}
                  </p>

                  <div className="pl-3 sm:pl-5">
                    <p>
                      <span className="text-[#F28B82]">name:</span>{" "}
                      <span className="text-[#FDD663]">&quot;Mehmood&quot;</span>,
                    </p>
                    <p>
                      <span className="text-[#F28B82]">role:</span>{" "}
                      <span className="text-[#FDD663]">
                        &quot;Full-Stack Developer&quot;
                      </span>,
                    </p>
                    <p>
                      <span className="text-[#F28B82]">frontend:</span>{" "}
                      <span className="text-[#81C995]">&quot;React &amp; Next.js&quot;</span>,
                    </p>
                    <p>
                      <span className="text-[#F28B82]">backend:</span>{" "}
                      <span className="text-[#81C995]">&quot;Node.js &amp; APIs&quot;</span>,
                    </p>
                    <p>
                      <span className="text-[#F28B82]">mindset:</span>{" "}
                      <span className="text-[#FDD663]">&quot;Build &amp; Improve&quot;</span>
                    </p>
                  </div>

                  <p className="text-[#8AB4F8]">{"}"}</p>
                </div>

                {/* Technology tiles */}
                <div className="grid grid-cols-3 gap-2 sm:gap-3">
                  <div className="rounded-xl bg-[#4285F4]/10 p-2.5 sm:rounded-2xl sm:p-4">
                    <Layers3 size={18} className="text-[#4285F4] sm:h-[21px] sm:w-[21px]" />
                    <p className="mt-2 text-[10px] font-bold text-[#202124] sm:mt-3 sm:text-xs">
                      Frontend
                    </p>
                  </div>

                  <div className="rounded-xl bg-[#34A853]/10 p-2.5 sm:rounded-2xl sm:p-4">
                    <Server size={18} className="text-[#34A853] sm:h-[21px] sm:w-[21px]" />
                    <p className="mt-2 text-[10px] font-bold text-[#202124] sm:mt-3 sm:text-xs">
                      Backend
                    </p>
                  </div>

                  <div className="rounded-xl bg-[#FBBC05]/20 p-2.5 sm:rounded-2xl sm:p-4">
                    <Database size={18} className="text-[#9A7000] sm:h-[21px] sm:w-[21px]" />
                    <p className="mt-2 text-[10px] font-bold text-[#202124] sm:mt-3 sm:text-xs">
                      Database
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Floating accent cards */}
            <div className="absolute -left-7 top-24 hidden -rotate-6 items-center gap-3 rounded-2xl border border-white bg-white p-4 shadow-xl sm:flex">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#EA4335]/10 text-[#EA4335]">
                <Sparkles size={20} />
              </div>
              <div>
                <p className="text-xs font-bold text-[#202124]">
                  Creative thinking
                </p>
                <p className="mt-1 text-[10px] text-[#9AA0A6]">
                  Ideas into products
                </p>
              </div>
            </div>

            <div className="absolute -bottom-7 -right-4 hidden rotate-3 items-center gap-3 rounded-2xl border border-white bg-white p-4 shadow-xl sm:flex">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#FBBC05]/20 text-[#9A7000]">
                <Terminal size={20} />
              </div>
              <div>
                <p className="text-xs font-bold text-[#202124]">
                  Clean development
                </p>
                <p className="mt-1 text-[10px] text-[#9AA0A6]">
                  Built with purpose
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ==================================
          TECHNOLOGY STRIP
      ================================== */}

      <section className="border-y border-[#202124]/10 bg-white px-5 py-7 sm:px-8 sm:py-9 lg:px-12">
        <div className="mx-auto max-w-[1440px]">
          <div className="flex flex-col gap-4 sm:gap-6 lg:flex-row lg:items-center lg:justify-between">
            <p className="shrink-0 text-[10px] font-bold uppercase tracking-[0.18em] text-[#9AA0A6] sm:text-xs">
              Technologies I work with
            </p>

            <div className="flex flex-wrap items-center gap-x-4 gap-y-3 sm:gap-x-7 sm:gap-y-4 lg:justify-end">
              {[
                "React",
                "Next.js",
                "TypeScript",
                "Node.js",
                "PostgreSQL",
                "Supabase",
              ].map((technology, index) => (
                <span
                  key={technology}
                  className={`font-heading text-xs font-bold tracking-tight sm:text-base ${
                    index % 4 === 0
                      ? "text-[#4285F4]"
                      : index % 4 === 1
                        ? "text-[#202124]"
                        : index % 4 === 2
                          ? "text-[#34A853]"
                          : "text-[#5F6368]"
                  }`}
                >
                  {technology}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ==================================
          FEATURED PROJECTS
      ================================== */}

      <section className="relative bg-[#202124] px-5 py-16 text-white sm:px-8 sm:py-24 lg:px-12 lg:py-32">
        <div className="pointer-events-none absolute right-0 top-0 h-64 w-64 rounded-full bg-[#4285F4]/10 blur-[90px] sm:h-96 sm:w-96 sm:blur-[120px]" />

        <div className="relative mx-auto max-w-[1440px]">
          <div className="mb-10 flex flex-col justify-between gap-5 sm:mb-14 sm:gap-7 lg:mb-16 lg:flex-row lg:items-end">
            <div>
              <span className="mb-4 inline-flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.2em] text-[#8AB4F8] sm:mb-5 sm:text-xs">
                <span className="h-2 w-2 rounded-full bg-[#4285F4]" />
                Selected Work
              </span>

              <h2 className="max-w-2xl font-heading text-3xl font-bold tracking-tight text-white sm:text-5xl lg:text-6xl">
                Things I&apos;ve
                <span className="text-[#8AB4F8]"> built.</span>
              </h2>

              <p className="mt-4 max-w-xl text-xs leading-6 text-white/70 sm:mt-5 sm:text-base sm:leading-7">
                A selection of applications and digital products I&apos;ve
                developed, exploring different technologies, ideas and
                real-world problems.
              </p>
            </div>

            <Link
              href="/projects"
              className="group inline-flex w-fit items-center gap-2 rounded-full border border-white/20 px-5 py-3 text-xs font-semibold !text-white transition-all hover:border-[#4285F4] hover:bg-[#4285F4] hover:!text-white sm:gap-3 sm:px-6 sm:py-3.5 sm:text-sm"
            >
              View All Projects
              <ArrowUpRight
                size={16}
                className="!text-white transition-transform group-hover:translate-x-1 group-hover:-translate-y-1 sm:h-[17px] sm:w-[17px]"
              />
            </Link>
          </div>

          {/* Responsive project cards */}
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 sm:gap-6 xl:grid-cols-3 xl:gap-7">
            {projects.map((project) => (
              <div key={project.slug} className="min-w-0">
                <ProjectCard project={project} />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ==================================
          SERVICES PREVIEW
      ================================== */}

      <section className="px-5 py-16 sm:px-8 sm:py-24 lg:px-12 lg:py-32">
        <div className="mx-auto max-w-[1440px]">
          <div className="mb-10 max-w-2xl sm:mb-14">
            <span className="mb-4 inline-flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.2em] text-[#4285F4] sm:mb-5 sm:text-xs">
              <span className="h-2 w-2 rounded-full bg-[#EA4335]" />
              What I Do
            </span>

            <h2 className="font-heading text-3xl font-bold tracking-tight text-[#202124] sm:text-5xl lg:text-6xl">
              Turning ideas into
              <span className="text-[#4285F4]"> digital products.</span>
            </h2>

            <p className="mt-4 max-w-xl text-sm leading-7 text-[#5F6368] sm:mt-5 sm:text-base sm:leading-8">
              From the first interface to the underlying systems, I work
              across different parts of web development to bring complete
              products together.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-3 sm:gap-5 md:grid-cols-2">
            {[
              {
                number: "01",
                icon: Code2,
                title: "Full-Stack Development",
                description:
                  "Complete web applications built from frontend to backend, with connected databases, authentication and the functionality your business needs.",
                color: "bg-[#4285F4]/10 text-[#4285F4]",
              },
              {
                number: "02",
                icon: Monitor,
                title: "Frontend Development",
                description:
                  "Responsive, interactive and polished interfaces built with modern frontend technologies and attention to usability.",
                color: "bg-[#EA4335]/10 text-[#EA4335]",
              },
              {
                number: "03",
                icon: Database,
                title: "Backend & Integrations",
                description:
                  "APIs, database systems, authentication and third-party integrations that connect your application and make it work.",
                color: "bg-[#34A853]/10 text-[#34A853]",
              },
              {
                number: "04",
                icon: Palette,
                title: "UI Design & Prototyping",
                description:
                  "Thoughtful interface design, wireframes and interactive prototypes that help turn ideas into clear digital experiences.",
                color: "bg-[#FBBC05]/20 text-[#9A7000]",
              },
            ].map((service) => {
              const Icon = service.icon;

              return (
                <div
                  key={service.number}
                  className="group min-w-0 rounded-2xl border border-[#202124]/10 bg-white p-4 transition-all duration-300 hover:-translate-y-1 hover:border-[#4285F4]/30 hover:shadow-xl hover:shadow-[#202124]/5 sm:rounded-[28px] sm:p-9"
                >
                  <div className="flex items-start justify-between">
                    <div className={`flex h-10 w-10 items-center justify-center rounded-xl sm:h-14 sm:w-14 sm:rounded-2xl ${service.color}`}>
                      <Icon size={20} className="sm:h-[25px] sm:w-[25px]" />
                    </div>

                    <span className="font-heading text-xs font-bold text-[#C5C9CC] sm:text-sm">
                      {service.number}
                    </span>
                  </div>

                  <h3 className="mt-5 font-heading text-base font-bold leading-snug tracking-tight text-[#202124] sm:mt-8 sm:text-2xl">
                    {service.title}
                  </h3>

                  <p className="mt-3 text-xs leading-6 text-[#5F6368] sm:mt-4 sm:max-w-lg sm:text-sm sm:leading-7">
                    {service.description}
                  </p>

                  <Link
                    href="/services"
                    className="mt-5 inline-flex items-center gap-1.5 text-xs font-bold text-[#4285F4] transition-all group-hover:gap-2.5 sm:mt-7 sm:gap-2 sm:text-sm"
                  >
                    Explore service
                    <ArrowRight size={14} className="sm:h-4 sm:w-4" />
                  </Link>
                </div>
              );
            })}
          </div>

          <div className="mt-7 text-center sm:mt-10">
            <Link
              href="/services"
              className="inline-flex items-center gap-2 rounded-full bg-[#202124] px-5 py-3.5 text-xs font-semibold !text-white transition-all hover:bg-[#4285F4] hover:!text-white sm:px-7 sm:py-4 sm:text-sm"
            >
              Discover All Services
              <ArrowUpRight size={16} className="!text-white sm:h-[17px] sm:w-[17px]" />
            </Link>
          </div>
        </div>
      </section>

      {/* ==================================
          TECHNOLOGY & SKILLS
      ================================== */}

      <section className="bg-[#E8EAED] px-5 py-16 sm:px-8 sm:py-24 lg:px-12 lg:py-28">
        <div className="mx-auto grid max-w-[1440px] gap-9 sm:gap-14 lg:grid-cols-[0.85fr_1.15fr] lg:items-center">
          <div>
            <span className="mb-4 inline-flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.2em] text-[#4285F4] sm:mb-5 sm:text-xs">
              <Workflow size={14} className="sm:h-4 sm:w-4" />
              My Toolkit
            </span>

            <h2 className="font-heading text-3xl font-bold tracking-tight text-[#202124] sm:text-5xl">
              The tools behind
              <span className="text-[#4285F4]"> the work.</span>
            </h2>

            <p className="mt-5 max-w-lg text-sm leading-7 text-[#5F6368] sm:mt-6 sm:text-base sm:leading-8">
              I use modern technologies across frontend, backend and
              database development to build applications that are
              functional, maintainable and ready to grow.
            </p>

            <Link
              href="/about"
              className="mt-6 inline-flex items-center gap-2 text-sm font-bold text-[#202124] transition-colors hover:text-[#4285F4] sm:mt-8"
            >
              More about my skills
              <ArrowUpRight size={17} />
            </Link>
          </div>

          <div className="rounded-[24px] border border-white bg-white p-4 shadow-sm sm:rounded-[32px] sm:p-10">
            <div className="mb-5 flex items-center justify-between gap-2 sm:mb-7">
              <h3 className="font-heading text-lg font-bold text-[#202124] sm:text-xl">
                Technical Stack
              </h3>

              <span className="rounded-full bg-[#34A853]/10 px-2.5 py-1.5 text-[10px] font-bold text-[#188038] sm:px-3 sm:text-xs">
                My toolkit
              </span>
            </div>

            <div className="flex flex-wrap gap-2 sm:gap-3">
              {technologies.map((technology, index) => (
                <span
                  key={technology}
                  className={`rounded-lg border px-2.5 py-2 text-[10px] font-semibold transition-all hover:-translate-y-1 sm:rounded-xl sm:px-4 sm:py-3 sm:text-sm ${
                    index % 4 === 0
                      ? "border-[#4285F4]/20 bg-[#4285F4]/5 text-[#3367D6]"
                      : index % 4 === 1
                        ? "border-[#34A853]/20 bg-[#34A853]/5 text-[#188038]"
                        : index % 4 === 2
                          ? "border-[#EA4335]/20 bg-[#EA4335]/5 text-[#C5221F]"
                          : "border-[#202124]/10 bg-[#F1F3F4] text-[#5F6368]"
                  }`}
                >
                  {technology}
                </span>
              ))}
            </div>

            <div className="mt-6 grid grid-cols-2 gap-3 border-t border-[#202124]/10 pt-5 sm:mt-9 sm:gap-4 sm:pt-7">
              <div>
                <div className="flex items-center gap-1.5 text-[#4285F4] sm:gap-2">
                  <Globe2 size={16} className="shrink-0 sm:h-[19px] sm:w-[19px]" />
                  <span className="text-xs font-bold text-[#202124] sm:text-sm">
                    Frontend
                  </span>
                </div>
                <p className="mt-1.5 text-[10px] leading-5 text-[#9AA0A6] sm:mt-2 sm:text-xs sm:leading-6">
                  Interfaces &amp; interactions
                </p>
              </div>

              <div>
                <div className="flex items-center gap-1.5 text-[#34A853] sm:gap-2">
                  <Database size={16} className="shrink-0 sm:h-[19px] sm:w-[19px]" />
                  <span className="text-xs font-bold text-[#202124] sm:text-sm">
                    Backend
                  </span>
                </div>
                <p className="mt-1.5 text-[10px] leading-5 text-[#9AA0A6] sm:mt-2 sm:text-xs sm:leading-6">
                  APIs &amp; data management
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ==================================
          ABOUT PREVIEW
      ================================== */}

      <section className="px-5 py-16 sm:px-8 sm:py-24 lg:px-12 lg:py-32">
        <div className="mx-auto grid max-w-[1440px] gap-9 sm:gap-14 lg:grid-cols-2 lg:items-center">
          {/* Visual */}
          <div className="relative mx-auto w-full max-w-[520px]">
            <div className="relative overflow-hidden rounded-[24px] bg-[#4285F4] p-6 !text-white sm:rounded-[36px] sm:p-12">
              <div className="absolute -right-12 -top-12 h-36 w-36 rounded-full border-[20px] border-white/10 sm:h-52 sm:w-52 sm:border-[30px]" />
              <div className="absolute -bottom-16 -left-12 h-40 w-40 rounded-full bg-[#34A853] sm:h-56 sm:w-56" />

              <div className="relative !text-white">
                <span className="text-[10px] font-bold uppercase tracking-[0.2em] !text-white sm:text-xs">
                  A little about me
                </span>

                <h3 className="mt-6 font-heading text-3xl font-bold leading-tight tracking-tight !text-white sm:mt-8 sm:text-5xl">
                  Curious by nature.
                  <br />
                  Developer by choice.
                </h3>

                <p className="mt-5 max-w-sm text-xs leading-6 !text-white/90 sm:mt-7 sm:text-sm sm:leading-7">
                  Always learning, experimenting and finding better ways
                  to turn ideas into working software.
                </p>

                <div className="mt-8 flex items-center gap-2 sm:mt-12 sm:gap-3">
                  <span className="h-9 w-9 rounded-xl bg-[#FBBC05] sm:h-12 sm:w-12 sm:rounded-2xl" />
                  <span className="h-9 w-9 rounded-xl bg-[#EA4335] sm:h-12 sm:w-12 sm:rounded-2xl" />
                  <span className="h-9 w-9 rounded-xl border border-white/40 bg-white/10 sm:h-12 sm:w-12 sm:rounded-2xl" />
                  <span className="h-9 w-9 rounded-xl bg-[#34A853] sm:h-12 sm:w-12 sm:rounded-2xl" />
                </div>
              </div>
            </div>
          </div>

          {/* About content */}
          <div>
            <span className="mb-4 inline-flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.2em] text-[#4285F4] sm:mb-5 sm:text-xs">
              <Sparkles size={14} className="sm:h-4 sm:w-4" />
              Beyond the Code
            </span>

            <h2 className="font-heading text-3xl font-bold tracking-tight text-[#202124] sm:text-5xl">
              Good development starts with
              <span className="text-[#4285F4]"> curiosity.</span>
            </h2>

            <p className="mt-5 text-sm leading-7 text-[#5F6368] sm:mt-7 sm:text-base sm:leading-8">
              I&apos;m a developer with a background in Information Technology
              and an interest in creating useful, well-crafted digital
              products.
            </p>

            <p className="mt-4 text-sm leading-7 text-[#5F6368] sm:mt-5 sm:text-base sm:leading-8">
              My work combines full-stack development with an understanding
              of interface design. I enjoy exploring how things work,
              solving problems and continuously improving my skills.
            </p>

            <div className="mt-6 flex flex-wrap gap-2 sm:mt-8 sm:gap-3">
              <span className="rounded-full bg-[#4285F4]/10 px-3.5 py-2 text-[10px] font-bold text-[#4285F4] sm:px-4 sm:text-xs">
                Web Development
              </span>
              <span className="rounded-full bg-[#34A853]/10 px-3.5 py-2 text-[10px] font-bold text-[#188038] sm:px-4 sm:text-xs">
                Problem Solving
              </span>
              <span className="rounded-full bg-[#FBBC05]/20 px-3.5 py-2 text-[10px] font-bold text-[#9A7000] sm:px-4 sm:text-xs">
                UI/UX
              </span>
            </div>

            <Link
              href="/about"
              className="mt-7 inline-flex items-center gap-2.5 rounded-full bg-[#202124] px-5 py-3.5 text-xs font-bold !text-white transition-all hover:bg-[#4285F4] hover:!text-white sm:mt-9 sm:gap-3 sm:px-7 sm:py-4 sm:text-sm"
            >
              Get to Know Me
              <ArrowUpRight size={17} className="!text-white sm:h-[18px] sm:w-[18px]" />
            </Link>
          </div>
        </div>
      </section>

      {/* ==================================
          FINAL CONTACT CTA
      ================================== */}

      <section className="px-5 pb-16 sm:px-8 sm:pb-24 lg:px-12 lg:pb-32">
        <div className="relative mx-auto max-w-[1440px] overflow-hidden rounded-[24px] bg-[#4285F4] px-6 py-10 !text-white sm:rounded-[36px] sm:px-12 sm:py-20 lg:px-20 lg:py-24">
          {/* Decorative shapes */}
          <div className="pointer-events-none absolute -right-16 -top-24 h-40 w-40 rounded-full border-[20px] border-white/10 sm:h-72 sm:w-72 sm:border-[35px]" />
          <div className="pointer-events-none absolute -bottom-36 right-1/3 h-48 w-48 rounded-full bg-[#34A853]/30 blur-2xl sm:h-72 sm:w-72" />
          <div className="pointer-events-none absolute -left-16 bottom-0 h-28 w-28 rounded-full bg-[#FBBC05]/30 blur-2xl sm:h-40 sm:w-40" />

          <div className="relative max-w-3xl !text-white">
            <span className="inline-flex items-center gap-2 rounded-full border border-white/30 bg-white/10 px-3 py-2 text-[10px] font-bold uppercase tracking-[0.18em] !text-white sm:px-4 sm:text-xs">
              <Sparkles size={13} className="!text-white sm:h-[15px] sm:w-[15px]" />
              Have an idea?
            </span>

            <h2 className="mt-5 font-heading text-3xl font-bold leading-tight tracking-tight !text-white sm:mt-7 sm:text-5xl lg:text-7xl">
              Let&apos;s make something meaningful.
            </h2>

            <p className="mt-4 max-w-xl text-sm leading-7 !text-white/90 sm:mt-6 sm:text-lg sm:leading-8">
              Whether you have a project in mind or just want to discuss
              an idea, I&apos;d be glad to hear from you.
            </p>

            <div className="mt-7 flex flex-wrap gap-3 sm:mt-9 sm:gap-4">
              <a
                href="mailto:eli4707273@gmail.com"
                className="group inline-flex items-center gap-2 rounded-full bg-white px-5 py-3.5 text-xs font-bold !text-[#202124] shadow-lg transition-all duration-300 hover:-translate-y-1 hover:bg-[#F1F3F4] hover:shadow-xl sm:gap-3 sm:px-7 sm:py-4 sm:text-sm"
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
                className="group inline-flex items-center gap-2 rounded-full border border-white/50 bg-white/10 px-5 py-3.5 text-xs font-bold !text-white transition-all duration-300 hover:-translate-y-1 hover:bg-white/20 sm:gap-3 sm:px-7 sm:py-4 sm:text-sm"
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
