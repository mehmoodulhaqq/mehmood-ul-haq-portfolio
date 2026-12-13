
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  Code2,
  Database,
  Check,
  GraduationCap,
  BriefcaseBusiness,
  Mail,
  Layers3,
  Lightbulb,
  Palette,
  Rocket,
  Server,
  Sparkles,
  Workflow,
  Wrench,
} from "lucide-react";

const skillGroups = [
  {
    title: "Frontend Development",
    description: "Building responsive interfaces and interactive web experiences.",
    icon: Layers3,
    color: "bg-[#4285F4]/10 text-[#4285F4]",
    skills: [
      "HTML",
      "CSS",
      "JavaScript",
      "TypeScript",
      "React",
      "Next.js",
      "Tailwind CSS",
    ],
  },
  {
    title: "Backend Development",
    description: "Developing application logic, APIs and server-side functionality.",
    icon: Server,
    color: "bg-[#34A853]/10 text-[#188038]",
    skills: ["Node.js", "Express.js", "REST APIs"],
  },
  {
    title: "Databases & Backend Platforms",
    description: "Managing application data, authentication and backend services.",
    icon: Database,
    color: "bg-[#FBBC05]/20 text-[#9A7000]",
    skills: ["PostgreSQL", "MongoDB", "Supabase", "Firebase"],
  },
  {
    title: "Tools & Integrations",
    description: "Working with development tools, deployment platforms and integrations.",
    icon: Wrench,
    color: "bg-[#EA4335]/10 text-[#EA4335]",
    skills: [
      "Git",
      "GitHub",
      "Vercel",
      "Docker",
      "Cloudinary",
      "Gemini",
      "Cloudflare Workers AI",
      "n8n",
    ],
  },
];

const designSkills = [
  "Figma",
  "Adobe Illustrator",
  "UI Design",
  "UI/UX Design",
  "Wireframing",
  "Prototyping",
];

const principles = [
  {
    number: "01",
    title: "Understand the problem",
    description:
      "Start by understanding the purpose of a product, the people using it and the problem it needs to solve.",
    color: "text-[#4285F4]",
  },
  {
    number: "02",
    title: "Plan the experience",
    description:
      "Think through the structure, user experience, interface and technical approach before building.",
    color: "text-[#EA4335]",
  },
  {
    number: "03",
    title: "Build the solution",
    description:
      "Bring the frontend, backend, data and integrations together into a working application.",
    color: "text-[#34A853]",
  },
  {
    number: "04",
    title: "Improve continuously",
    description:
      "Review the result, identify improvements and keep learning through practical development.",
    color: "text-[#9A7000]",
  },
];

export default function AboutPage() {
  return (
    <main className="overflow-hidden">

      {/* ==================================
          HERO
      ================================== */}

      <section className="relative px-5 pb-16 pt-16 sm:px-8 sm:pb-24 sm:pt-32 lg:px-12 lg:pb-32">
        <div className="pointer-events-none absolute -right-32 top-10 h-[260px] w-[260px] rounded-full bg-[#4285F4]/10 blur-[80px] sm:h-[400px] sm:w-[400px] sm:blur-[110px]" />
        <div className="pointer-events-none absolute -left-32 bottom-0 h-[220px] w-[220px] rounded-full bg-[#FBBC05]/15 blur-[80px] sm:h-[300px] sm:w-[300px] sm:blur-[100px]" />

        <div className="relative mx-auto max-w-[1440px]">
          <div className="grid items-center gap-8 sm:gap-14 lg:grid-cols-[1.1fr_0.9fr] lg:gap-8">

            {/* Left side */}
            <div>
              <span className="mb-5 inline-flex items-center gap-2 rounded-full border border-[#202124]/10 bg-white/70 px-3 py-2 text-[10px] font-bold uppercase tracking-[0.16em] text-[#4285F4] shadow-sm sm:mb-7 sm:gap-3 sm:px-4 sm:py-2.5 sm:text-xs">
                <Sparkles size={13} className="sm:h-[15px] sm:w-[15px]" />
                A Little About Me
              </span>

              <h1 className="font-heading text-[clamp(2.65rem,9vw,7rem)] font-bold leading-[1.02] tracking-[-0.065em] text-[#202124] sm:text-[clamp(3.5rem,8vw,7rem)]">
                The person
                <br />
                behind the{" "}
                <span className="relative inline-block text-[#4285F4]">
                  pixels.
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
                I&apos;m Mehmood, a Full-Stack Web Developer with a background in
                Information Technology. I enjoy building modern web
                applications, understanding how systems work and turning
                ideas into useful digital products.
              </p>

              <div className="mt-7 flex flex-wrap gap-3 sm:mt-10 sm:gap-4">
                <Link
                  href="/projects"
                  className="inline-flex items-center gap-2 rounded-full bg-[#4285F4] px-5 py-3.5 text-xs font-bold !text-white shadow-lg shadow-[#4285F4]/20 transition-all hover:-translate-y-1 hover:bg-[#3367D6] sm:gap-3 sm:px-7 sm:py-4 sm:text-sm"
                >
                  Explore My Work
                  <ArrowUpRight size={16} className="sm:h-[18px] sm:w-[18px]" />
                </Link>

                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 rounded-full border border-[#202124]/15 bg-white/60 px-5 py-3.5 text-xs font-bold text-[#202124] transition-all hover:border-[#4285F4] hover:text-[#4285F4] sm:gap-3 sm:px-7 sm:py-4 sm:text-sm"
                >
                  Get in Touch
                  <ArrowRight size={15} className="sm:h-[17px] sm:w-[17px]" />
                </Link>
              </div>
            </div>

            {/* Right side - Creative identity composition */}
            <div className="relative mx-auto flex h-[290px] w-full max-w-[420px] items-center justify-center sm:h-[420px]">

              {/* Background shapes */}
              <div className="absolute right-8 top-5 h-24 w-24 rounded-full bg-[#FBBC05]/35 blur-[2px] sm:h-32 sm:w-32" />
              <div className="absolute bottom-5 left-7 h-28 w-28 rounded-full bg-[#34A853]/15 blur-[2px] sm:h-36 sm:w-36" />

              {/* Decorative circle */}
              <div className="absolute h-[220px] w-[220px] rounded-full border border-[#4285F4]/15 sm:h-[340px] sm:w-[340px]" />

              {/* Main composition */}
              <div className="relative flex h-[190px] w-[190px] rotate-[-6deg] items-center justify-center rounded-[38px] bg-[#4285F4] shadow-[0_30px_70px_-25px_rgba(66,133,244,0.5)] sm:h-[280px] sm:w-[280px] sm:rounded-[54px]">

                {/* Inner decorative outline */}
                <div className="absolute inset-3 rounded-[30px] border border-white/20 sm:inset-4 sm:rounded-[42px]" />

                {/* Large initials */}
                <span className="relative font-heading text-[115px] font-bold leading-none tracking-[-0.12em] text-white sm:text-[175px]">
                  M<span className="text-[#FBBC05]">.</span>
                </span>

                {/* Small corner detail */}
                <div className="absolute bottom-5 right-5 flex h-9 w-9 items-center justify-center rounded-xl bg-white text-[#4285F4] shadow-lg sm:bottom-7 sm:right-7 sm:h-12 sm:w-12 sm:rounded-2xl">
                  <Code2 size={20} className="sm:h-[25px] sm:w-[25px]" />
                </div>
              </div>

              {/* Floating top label */}
              <div className="absolute left-0 top-7 flex items-center gap-2 rounded-xl border border-[#202124]/10 bg-white px-2.5 py-2 shadow-lg shadow-[#202124]/5 sm:left-[-5px] sm:top-10 sm:gap-3 sm:rounded-2xl sm:px-4 sm:py-3">
                <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-[#34A853]/10 text-[#188038] sm:h-9 sm:w-9 sm:rounded-xl">
                  <Check size={15} className="sm:h-[19px] sm:w-[19px]" />
                </div>
                <div>
                  <p className="text-[10px] font-bold text-[#202124] sm:text-xs">Building ideas</p>
                  <p className="mt-0.5 text-[9px] text-[#9AA0A6] sm:text-[10px]">Into real products</p>
                </div>
              </div>

              {/* Floating bottom label */}
              <div className="absolute bottom-7 right-0 rounded-xl border border-[#202124]/10 bg-white px-2.5 py-2 shadow-lg shadow-[#202124]/5 sm:bottom-10 sm:right-[-5px] sm:rounded-2xl sm:px-4 sm:py-3">
                <div className="flex items-center gap-1.5 sm:gap-2">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#34A853] sm:h-2 sm:w-2" />
                  <span className="text-[10px] font-bold text-[#202124] sm:text-xs">
                    Full-Stack Developer
                  </span>
                </div>
                <div className="mt-1.5 flex gap-1 sm:mt-2 sm:gap-1.5">
                  <span className="rounded-md bg-[#4285F4]/10 px-1.5 py-1 text-[8px] font-bold text-[#4285F4] sm:px-2 sm:text-[9px]">
                    Frontend
                  </span>
                  <span className="rounded-md bg-[#FBBC05]/20 px-1.5 py-1 text-[8px] font-bold text-[#9A7000] sm:px-2 sm:text-[9px]">
                    Backend
                  </span>
                </div>
              </div>

              {/* Small decorative accent */}
              <div className="absolute right-12 top-2 h-3 w-3 rounded-full bg-[#EA4335] sm:right-16 sm:h-4 sm:w-4" />
              <div className="absolute bottom-5 left-14 h-2.5 w-2.5 rounded-full bg-[#FBBC05] sm:h-3 sm:w-3" />
            </div>

          </div>
        </div>
      </section>

      {/* ==================================
          INTRODUCTION
      ================================== */}

      <section className="bg-[#202124] px-5 py-16 text-white sm:px-8 sm:py-24 lg:px-12 lg:py-32">
        <div className="mx-auto grid max-w-[1440px] gap-8 sm:gap-14 lg:grid-cols-[0.8fr_1.2fr] lg:gap-24">

          <div>
            <span className="mb-4 inline-flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.2em] text-[#8AB4F8] sm:mb-5 sm:text-xs">
              <Code2 size={14} className="sm:h-4 sm:w-4" />
              My Introduction
            </span>

            <h2 className="font-heading text-3xl font-bold leading-tight tracking-tight sm:text-5xl">
              I enjoy making
              <span className="text-[#8AB4F8]"> things work.</span>
            </h2>
          </div>

          <div className="space-y-4 text-sm leading-7 text-white/65 sm:space-y-6 sm:text-base sm:leading-8">
            <p>
              My interest in technology goes beyond writing code. I like
              understanding how digital products are structured, how
              different parts communicate and how thoughtful decisions
              can make an application more useful.
            </p>

            <p>
              My focus is full-stack web development. I work across
              frontend interfaces, backend functionality, databases and
              integrations, with the goal of bringing complete
              applications together.
            </p>

            <p>
              I also have experience with interface design and
              prototyping. This gives me another perspective when
              developing products: I can consider both how an
              application works and how people interact with it.
            </p>

            <div className="border-l-4 border-[#FBBC05] pl-4 pt-2 sm:pl-6">
              <p className="font-heading text-lg font-semibold leading-7 text-white sm:text-2xl sm:leading-8">
                &quot;Build with purpose. Keep learning. Make every project
                better than the last.&quot;
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ==================================
          EDUCATION
      ================================== */}

      <section className="px-5 py-16 sm:px-8 sm:py-24 lg:px-12 lg:py-28">
        <div className="mx-auto max-w-[1440px]">
          <div className="grid gap-8 sm:gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:items-start">

            <div>
              <span className="mb-4 inline-flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.2em] text-[#4285F4] sm:mb-5 sm:text-xs">
                <GraduationCap size={15} className="sm:h-[17px] sm:w-[17px]" />
                Education
              </span>

              <h2 className="font-heading text-3xl font-bold tracking-tight text-[#202124] sm:text-5xl">
                Building a
                <span className="text-[#4285F4]"> foundation.</span>
              </h2>

              <p className="mt-4 max-w-md text-sm leading-7 text-[#5F6368] sm:mt-6 sm:text-base sm:leading-8">
                My academic background gave me a foundation in
                information technology and helped shape my interest in
                software and web development.
              </p>
            </div>

            <div className="rounded-[22px] border border-[#202124]/10 bg-white p-5 shadow-sm sm:rounded-[30px] sm:p-10">
              <div className="flex flex-row items-start justify-between gap-3 sm:gap-6">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#4285F4]/10 text-[#4285F4] sm:h-14 sm:w-14 sm:rounded-2xl">
                  <GraduationCap size={22} className="sm:h-[27px] sm:w-[27px]" />
                </div>

                <span className="w-fit rounded-full bg-[#34A853]/10 px-3 py-1.5 text-[10px] font-bold text-[#188038] sm:px-4 sm:py-2 sm:text-xs">
                  2021 — 2026
                </span>
              </div>

              <h3 className="mt-6 font-heading text-xl font-bold text-[#202124] sm:mt-8 sm:text-3xl">
                Bachelor of Science
              </h3>

              <p className="mt-2 text-sm font-semibold text-[#4285F4] sm:text-lg">
                Information Technology
              </p>

              <p className="mt-4 max-w-xl text-xs leading-6 text-[#5F6368] sm:mt-5 sm:text-sm sm:leading-7">
                BS Information Technology, providing an academic
                foundation for my continued development in software
                engineering and web technologies.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ==================================
          TECHNICAL SKILLS
      ================================== */}

      <section className="bg-[#E8EAED] px-5 py-16 sm:px-8 sm:py-24 lg:px-12 lg:py-32">
        <div className="mx-auto max-w-[1440px]">

          <div className="mb-9 max-w-2xl sm:mb-14">
            <span className="mb-4 inline-flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.2em] text-[#4285F4] sm:mb-5 sm:text-xs">
              <Wrench size={14} className="sm:h-4 sm:w-4" />
              Technical Skills
            </span>

            <h2 className="font-heading text-3xl font-bold tracking-tight text-[#202124] sm:text-5xl lg:text-6xl">
              My development
              <span className="text-[#4285F4]"> toolkit.</span>
            </h2>

            <p className="mt-4 text-sm leading-7 text-[#5F6368] sm:mt-6 sm:text-base sm:leading-8">
              Technologies and tools I use across different parts of
              application development.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-3 sm:gap-5 md:grid-cols-2">
            {skillGroups.map((group) => {
              const Icon = group.icon;

              return (
                <div
                  key={group.title}
                  className="min-w-0 rounded-2xl border border-white bg-white p-3.5 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-[#202124]/5 sm:rounded-[28px] sm:p-9"
                >
                  <div className="flex items-start justify-between gap-2">
                    <div className={`flex h-9 w-9 items-center justify-center rounded-xl sm:h-14 sm:w-14 sm:rounded-2xl ${group.color}`}>
                      <Icon size={18} className="sm:h-[25px] sm:w-[25px]" />
                    </div>

                    <span className="text-[9px] font-bold uppercase tracking-widest text-[#C5C9CC] sm:text-xs">
                      {String(skillGroups.indexOf(group) + 1).padStart(2, "0")}
                    </span>
                  </div>

                  <h3 className="mt-4 font-heading text-sm font-bold leading-snug text-[#202124] sm:mt-7 sm:text-2xl">
                    {group.title}
                  </h3>

                  <p className="mt-2 text-[10px] leading-5 text-[#5F6368] sm:mt-3 sm:text-sm sm:leading-7">
                    {group.description}
                  </p>

                  <div className="mt-4 flex flex-wrap gap-1.5 sm:mt-6 sm:gap-2">
                    {group.skills.map((skill) => (
                      <span
                        key={skill}
                        className="rounded-md border border-[#202124]/10 bg-[#F1F3F4] px-2 py-1.5 text-[9px] font-semibold text-[#5F6368] sm:rounded-lg sm:px-3 sm:py-2 sm:text-xs"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ==================================
          DESIGN CAPABILITIES
      ================================== */}

      <section className="px-5 py-16 sm:px-8 sm:py-24 lg:px-12 lg:py-32">
        <div className="mx-auto grid max-w-[1440px] gap-8 sm:gap-14 lg:grid-cols-[1fr_1fr] lg:items-center">

          <div>
            <span className="mb-4 inline-flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.2em] text-[#EA4335] sm:mb-5 sm:text-xs">
              <Palette size={14} className="sm:h-4 sm:w-4" />
              A Complementary Skill
            </span>

            <h2 className="font-heading text-3xl font-bold tracking-tight text-[#202124] sm:text-5xl">
              Development meets
              <span className="text-[#EA4335]"> design.</span>
            </h2>

            <p className="mt-4 text-sm leading-7 text-[#5F6368] sm:mt-6 sm:text-base sm:leading-8">
              My primary focus is web development, but my background
              in UI design helps me think about the complete product
              experience.
            </p>

            <p className="mt-4 text-sm leading-7 text-[#5F6368] sm:mt-5 sm:text-base sm:leading-8">
              I can work with interface layouts, wireframes and
              prototypes, helping connect the visual direction of a
              product with its actual implementation.
            </p>

            <p className="mt-4 text-xs font-semibold leading-6 text-[#202124] sm:mt-5 sm:text-sm">
              Design supports my development work; it isn&apos;t my primary
              professional direction.
            </p>
          </div>

          <div className="relative overflow-hidden rounded-[24px] bg-[#202124] p-5 text-white sm:rounded-[32px] sm:p-10">
            <div className="pointer-events-none absolute -right-12 -top-12 h-36 w-36 rounded-full bg-[#EA4335]/20 blur-3xl sm:h-48 sm:w-48" />

            <div className="relative">
              <div className="flex items-center justify-between gap-2">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#EA4335] text-white sm:h-14 sm:w-14 sm:rounded-2xl">
                  <Palette size={21} className="sm:h-[26px] sm:w-[26px]" />
                </div>

                <span className="text-[9px] font-bold uppercase tracking-widest text-white/40 sm:text-xs">
                  Design Toolkit
                </span>
              </div>

              <h3 className="mt-6 font-heading text-xl font-bold sm:mt-8 sm:text-3xl">
                Creative capabilities
              </h3>

              <p className="mt-3 text-xs leading-6 text-white/55 sm:mt-4 sm:text-sm sm:leading-7">
                Design tools and practices that complement my
                development workflow.
              </p>

              <div className="mt-6 flex flex-wrap gap-2 sm:mt-8 sm:gap-3">
                {designSkills.map((skill) => (
                  <span
                    key={skill}
                    className="rounded-lg border border-white/15 bg-white/5 px-2.5 py-2 text-[10px] font-semibold text-white/85 sm:rounded-xl sm:px-4 sm:py-3 sm:text-sm"
                  >
                    {skill}
                  </span>
                ))}
              </div>

              <div className="mt-7 grid grid-cols-3 gap-2 sm:mt-10 sm:gap-3">
                <div className="h-1.5 rounded-full bg-[#4285F4] sm:h-2" />
                <div className="h-1.5 rounded-full bg-[#FBBC05] sm:h-2" />
                <div className="h-1.5 rounded-full bg-[#34A853] sm:h-2" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ==================================
          DEVELOPMENT APPROACH
      ================================== */}

      <section className="bg-[#202124] px-5 py-16 text-white sm:px-8 sm:py-24 lg:px-12 lg:py-32">
        <div className="mx-auto max-w-[1440px]">

          <div className="mb-9 max-w-2xl sm:mb-16">
            <span className="mb-4 inline-flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.2em] text-[#8AB4F8] sm:mb-5 sm:text-xs">
              <Workflow size={14} className="sm:h-4 sm:w-4" />
              How I Approach Development
            </span>

            <h2 className="font-heading text-3xl font-bold tracking-tight sm:text-5xl lg:text-6xl">
              From an idea to
              <span className="text-[#8AB4F8]"> an application.</span>
            </h2>

            <p className="mt-4 text-sm leading-7 text-white/55 sm:mt-6 sm:text-base sm:leading-8">
              A practical approach to understanding, planning,
              developing and improving digital products.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-3 sm:gap-5 md:grid-cols-2 xl:grid-cols-4">
            {principles.map((principle) => (
              <div
                key={principle.number}
                className="min-w-0 rounded-2xl border border-white/10 bg-white/[0.04] p-4 transition-all hover:-translate-y-1 hover:bg-white/[0.07] sm:rounded-[26px] sm:p-7"
              >
                <span className={`font-heading text-2xl font-bold sm:text-4xl ${principle.color}`}>
                  {principle.number}
                </span>

                <h3 className="mt-5 font-heading text-base font-bold leading-snug sm:mt-8 sm:text-xl">
                  {principle.title}
                </h3>

                <p className="mt-2 text-[10px] leading-5 text-white/55 sm:mt-4 sm:text-sm sm:leading-7">
                  {principle.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ==================================
          LEARNING MINDSET
      ================================== */}

      <section className="px-5 py-16 sm:px-8 sm:py-24 lg:px-12 lg:py-28">
        <div className="mx-auto grid max-w-[1440px] gap-5 rounded-[24px] border border-[#202124]/10 bg-white p-5 sm:gap-10 sm:rounded-[32px] sm:p-12 lg:grid-cols-[auto_1fr] lg:items-center lg:gap-12">

          <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#FBBC05]/20 text-[#9A7000] sm:h-16 sm:w-16 sm:rounded-2xl">
            <Lightbulb size={23} className="sm:h-[30px] sm:w-[30px]" />
          </div>

          <div>
            <span className="text-[10px] font-bold uppercase tracking-[0.18em] text-[#9A7000] sm:text-xs">
              Always Exploring
            </span>

            <h2 className="mt-2 font-heading text-2xl font-bold tracking-tight text-[#202124] sm:mt-3 sm:text-4xl">
              Learning doesn&apos;t stop at the next project.
            </h2>

            <p className="mt-3 max-w-3xl text-xs leading-6 text-[#5F6368] sm:mt-5 sm:text-base sm:leading-7">
              Technology keeps evolving, and so do I. I enjoy
              experimenting with new tools, exploring different
              approaches and taking on projects that challenge me to
              grow as a developer.
            </p>
          </div>
        </div>
      </section>

      {/* ==================================
          FINAL CTA
      ================================== */}

      <section className="px-5 pb-16 sm:px-8 sm:pb-24 lg:px-12 lg:pb-32">
        <div className="relative mx-auto max-w-[1440px] overflow-hidden rounded-[24px] bg-[#4285F4] px-6 py-10 text-white sm:rounded-[36px] sm:px-12 sm:py-20 lg:px-20">

          <div className="pointer-events-none absolute -right-16 -top-20 h-40 w-40 rounded-full border-[20px] border-white/10 sm:h-64 sm:w-64 sm:border-[35px]" />
          <div className="pointer-events-none absolute -bottom-32 right-1/3 h-48 w-48 rounded-full bg-[#34A853]/30 blur-2xl sm:h-64 sm:w-64" />

          <div className="relative z-10 max-w-3xl">
            <span className="inline-flex items-center gap-2 rounded-full border border-white/40 bg-white/15 px-3 py-2 text-[10px] font-bold uppercase tracking-[0.16em] !text-white sm:px-4 sm:text-xs">
              <Rocket size={13} className="sm:h-[15px] sm:w-[15px]" />
              Let&apos;s Connect
            </span>

            <h2 className="mt-5 font-heading text-3xl font-bold leading-tight tracking-tight !text-white sm:mt-7 sm:text-5xl lg:text-6xl">
              Have a project worth building?
            </h2>

            <p className="mt-4 max-w-xl text-sm leading-7 !text-white sm:mt-6 sm:text-lg sm:leading-8">
              I&apos;d love to hear about what you&apos;re working on and explore
              how we could bring your idea to life.
            </p>

            <div className="mt-7 flex flex-wrap gap-3 sm:mt-9 sm:gap-4">
              <a
                href="mailto:eli4707273@gmail.com"
                className="group inline-flex items-center gap-2 rounded-full bg-white px-5 py-3.5 text-xs font-bold !text-[#202124] shadow-lg transition-all hover:-translate-y-1 hover:bg-[#F1F3F4] hover:shadow-xl sm:gap-3 sm:px-7 sm:py-4 sm:text-sm"
              >
                <Mail size={16} className="sm:h-[18px] sm:w-[18px]" />
                Email Me
                <ArrowUpRight
                  size={16}
                  className="transition-transform group-hover:translate-x-1 group-hover:-translate-y-1 sm:h-[17px] sm:w-[17px]"
                />
              </a>

              <a
                href="https://www.fiverr.com/sellers/mehmoodulhaq22"
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-2 rounded-full border border-white/50 bg-white/10 px-5 py-3.5 text-xs font-bold !text-white transition-all hover:-translate-y-1 hover:bg-white/20 sm:gap-3 sm:px-7 sm:py-4 sm:text-sm"
              >
                <BriefcaseBusiness size={16} className="sm:h-[18px] sm:w-[18px]" />
                Fiverr Profile
                <ArrowUpRight
                  size={16}
                  className="transition-transform group-hover:translate-x-1 group-hover:-translate-y-1 sm:h-[17px] sm:w-[17px]"
                />
              </a>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
