
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  Code2,
  Database,
  Globe2,
  Layers3,
  Palette,
  Server,
  ShieldCheck,
  Sparkles,
  Workflow,
  Zap,
  Mail,
  Store,
} from "lucide-react";

const CONTACT_EMAIL = "eli4707273@gmail.com";
const FIVERR_URL = "https://www.fiverr.com/sellers/mehmoodulhaq22";

const services = [
  {
    number: "01",
    title: "Full-Stack Web Development",
    subtitle: "Complete web applications",
    description:
      "From the user interface to the backend infrastructure, I build complete web applications that bring your product idea together.",
    icon: Layers3,
    color: "bg-[#4285F4]/10 text-[#4285F4]",
    features: [
      "Responsive frontend development",
      "Backend logic and REST APIs",
      "Database design and integration",
      "Authentication and user accounts",
      "Third-party service integrations",
      "Deployment and configuration",
    ],
    technologies: ["Next.js", "React", "Node.js", "Express", "PostgreSQL", "Supabase"],
  },
  {
    number: "02",
    title: "Frontend Development",
    subtitle: "Interfaces that feel right",
    description:
      "I develop modern, responsive interfaces that make your website or application easy to navigate and enjoyable to use.",
    icon: Globe2,
    color: "bg-[#EA4335]/10 text-[#EA4335]",
    features: [
      "Responsive website development",
      "Interactive user interfaces",
      "Reusable UI elements",
      "API integration",
      "Navigation and application layouts",
      "Cross-device interface refinement",
    ],
    technologies: ["React", "Next.js", "TypeScript", "JavaScript", "Tailwind CSS"],
  },
  {
    number: "03",
    title: "Backend & API Development",
    subtitle: "The logic behind the product",
    description:
      "I work on the server-side functionality that powers applications, manages data and connects different services.",
    icon: Server,
    color: "bg-[#34A853]/10 text-[#188038]",
    features: [
      "REST API development",
      "Database integration",
      "Authentication workflows",
      "Server-side application logic",
      "External API integrations",
      "Cloud-based backend services",
    ],
    technologies: ["Node.js", "Express.js", "PostgreSQL", "MongoDB", "Supabase", "Firebase"],
  },
  {
    number: "04",
    title: "UI Design & Prototyping",
    subtitle: "Planning the experience",
    description:
      "I can help shape the visual direction and structure of a digital product through interface design, wireframes and interactive prototypes.",
    icon: Palette,
    color: "bg-[#FBBC05]/20 text-[#9A7000]",
    features: [
      "Website and application UI design",
      "Wireframe creation",
      "Interactive prototypes",
      "Layout and visual hierarchy",
      "Design refinement",
      "Developer-friendly design handoff",
    ],
    technologies: ["Figma", "Adobe Illustrator", "UI Design", "Prototyping"],
  },
];

const process = [
  {
    number: "01",
    title: "Discovery",
    description:
      "Understand your idea, requirements, audience and the problem your product needs to solve.",
    icon: Sparkles,
    color: "text-[#4285F4]",
  },
  {
    number: "02",
    title: "Planning",
    description:
      "Define the features, application structure, technical approach and development priorities.",
    icon: Workflow,
    color: "text-[#EA4335]",
  },
  {
    number: "03",
    title: "Development",
    description:
      "Build the interface, implement application logic and connect the necessary services and data.",
    icon: Code2,
    color: "text-[#34A853]",
  },
  {
    number: "04",
    title: "Review & Delivery",
    description:
      "Review the implementation, address agreed changes and prepare the application for delivery.",
    icon: ShieldCheck,
    color: "text-[#9A7000]",
  },
];

const faqs = [
  {
    question: "What types of projects can you work on?",
    answer:
      "I can work on business websites, web applications, dashboards, SaaS-style products, frontend interfaces, backend functionality and API integrations.",
  },
  {
    question: "Can you work on an existing application?",
    answer:
      "Yes. I can work on existing projects to implement features, integrate APIs, improve interfaces, fix bugs and extend application functionality.",
  },
  {
    question: "Can you handle both frontend and backend?",
    answer:
      "Yes. Full-stack development is my primary focus. I can work across the user interface, server-side functionality, databases and integrations.",
  },
  {
    question: "Which technologies do you use?",
    answer:
      "My main technologies include React, Next.js, TypeScript, Node.js, Express, PostgreSQL, MongoDB, Supabase and Firebase. The stack depends on the project's requirements.",
  },
  {
    question: "How do we get started?",
    answer:
      "Start by sharing your idea, requirements and expected outcome through the contact page. We can discuss the scope and determine a suitable approach.",
  },
];

export default function ServicesPage() {
  return (
    <main className="overflow-hidden">
      {/* ==================================
          HERO
      ================================== */}

      <section className="relative px-4 pb-14 pt-16 sm:px-8 sm:pb-24 sm:pt-32 lg:px-12 lg:pb-32">
        <div className="pointer-events-none absolute -right-32 top-10 h-[400px] w-[400px] rounded-full bg-[#4285F4]/10 blur-[110px]" />
        <div className="pointer-events-none absolute -left-32 bottom-0 h-[300px] w-[300px] rounded-full bg-[#FBBC05]/15 blur-[100px]" />

        <div className="relative mx-auto grid max-w-[1440px] items-center gap-9 sm:gap-16 lg:grid-cols-[1.1fr_0.9fr]">
          {/* Hero Content */}

          <div className="max-w-4xl">
            <span className="mb-5 inline-flex items-center gap-2 rounded-full border border-[#202124]/10 bg-white/70 px-3 py-2 text-[10px] font-bold uppercase tracking-[0.16em] text-[#4285F4] shadow-sm sm:mb-7 sm:gap-3 sm:px-4 sm:py-2.5 sm:text-xs">
              <Zap size={14} />
              What I Can Help With
            </span>

            <h1 className="font-heading text-[clamp(2.7rem,9vw,7rem)] font-bold leading-[1.04] tracking-[-0.065em] text-[#202124] sm:text-[clamp(3.5rem,8vw,7rem)] sm:leading-[1.02]">
              Building your
              <br />
              next{" "}
              <span className="relative inline-block text-[#4285F4]">
                big idea.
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
              I help turn ideas into functional digital products through
              full-stack development, modern frontend experiences and
              reliable backend integrations.
            </p>

            <div className="mt-7 flex flex-wrap gap-3 sm:mt-10 sm:gap-4">
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 rounded-full bg-[#4285F4] px-5 py-3 text-xs font-bold !text-white shadow-lg shadow-[#4285F4]/20 transition-all hover:-translate-y-1 hover:bg-[#3367D6] sm:gap-3 sm:px-7 sm:py-4 sm:text-sm"
              >
                Discuss Your Project
                <ArrowUpRight size={16} />
              </Link>

              <Link
                href="/projects"
                className="inline-flex items-center gap-2 rounded-full border border-[#202124]/15 bg-white/60 px-5 py-3 text-xs font-bold text-[#202124] transition-all hover:border-[#4285F4] hover:text-[#4285F4] sm:gap-3 sm:px-7 sm:py-4 sm:text-sm"
              >
                View My Work
                <ArrowRight size={16} />
              </Link>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-x-5 gap-y-3 border-t border-[#202124]/10 pt-5 sm:mt-12 sm:gap-x-7 sm:gap-y-4 sm:pt-7">
              <div className="flex items-center gap-2 text-xs font-semibold text-[#5F6368] sm:gap-2.5 sm:text-sm">
                <Code2 size={16} className="text-[#4285F4]" />
                Full-Stack Development
              </div>

              <div className="flex items-center gap-2 text-xs font-semibold text-[#5F6368] sm:gap-2.5 sm:text-sm">
                <Layers3 size={16} className="text-[#34A853]" />
                Frontend & Backend
              </div>
            </div>
          </div>

          {/* Development Blueprint Visual */}

          <div className="relative mx-auto w-full max-w-[520px] lg:ml-auto">
            <div className="pointer-events-none absolute -right-10 -top-10 h-40 w-40 rounded-full bg-[#4285F4]/10 blur-3xl" />
            <div className="pointer-events-none absolute -bottom-10 -left-10 h-40 w-40 rounded-full bg-[#FBBC05]/20 blur-3xl" />

            <div className="relative overflow-hidden rounded-[24px] border border-[#202124]/10 bg-white/80 p-4 shadow-2xl shadow-[#202124]/[0.07] backdrop-blur-sm sm:rounded-[32px] sm:p-8">
              <div className="flex items-center justify-between gap-3 border-b border-[#202124]/10 pb-4 sm:pb-5">
                <div className="min-w-0">
                  <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-[#4285F4] sm:text-xs">
                    Behind the build
                  </p>
                  <h2 className="mt-1.5 font-heading text-base font-bold text-[#202124] sm:mt-2 sm:text-xl">
                    How it comes together
                  </h2>
                </div>

                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#4285F4]/10 text-[#4285F4] sm:h-11 sm:w-11 sm:rounded-2xl">
                  <Workflow size={19} />
                </div>
              </div>

              <div className="relative mt-5 space-y-2.5 sm:mt-7 sm:space-y-4">
                {/* Frontend Node */}

                <div className="relative z-10 flex min-w-0 items-center gap-3 rounded-xl border border-[#4285F4]/20 bg-[#4285F4]/[0.06] p-3 sm:gap-4 sm:rounded-2xl sm:p-4">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#4285F4]/15 text-[#4285F4] sm:h-12 sm:w-12 sm:rounded-xl">
                    <Globe2 size={20} />
                  </div>

                  <div className="min-w-0 flex-1">
                    <p className="text-[10px] font-bold uppercase tracking-wider text-[#4285F4] sm:text-xs">
                      Layer 01
                    </p>
                    <h3 className="mt-0.5 font-heading text-sm font-bold text-[#202124] sm:mt-1 sm:text-base">
                      Frontend Experience
                    </h3>
                    <p className="mt-1 text-[10px] text-[#5F6368] sm:text-xs">
                      React · Next.js · TypeScript
                    </p>
                  </div>

                  <span className="shrink-0 rounded-md bg-[#4285F4]/10 px-2 py-1 text-[9px] font-bold text-[#4285F4] sm:rounded-lg sm:px-2.5 sm:py-1.5 sm:text-[10px]">
                    UI
                  </span>
                </div>

                <div className="flex justify-center">
                  <div className="h-5 w-px border-l-2 border-dashed border-[#4285F4]/30 sm:h-7" />
                </div>

                {/* Backend Node */}

                <div className="relative z-10 flex min-w-0 items-center gap-3 rounded-xl border border-[#34A853]/20 bg-[#34A853]/[0.06] p-3 sm:gap-4 sm:rounded-2xl sm:p-4">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#34A853]/15 text-[#188038] sm:h-12 sm:w-12 sm:rounded-xl">
                    <Server size={20} />
                  </div>

                  <div className="min-w-0 flex-1">
                    <p className="text-[10px] font-bold uppercase tracking-wider text-[#188038] sm:text-xs">
                      Layer 02
                    </p>
                    <h3 className="mt-0.5 font-heading text-sm font-bold text-[#202124] sm:mt-1 sm:text-base">
                      Application Logic
                    </h3>
                    <p className="mt-1 text-[10px] text-[#5F6368] sm:text-xs">
                      Node.js · Express · APIs
                    </p>
                  </div>

                  <span className="shrink-0 rounded-md bg-[#34A853]/10 px-2 py-1 text-[9px] font-bold text-[#188038] sm:rounded-lg sm:px-2.5 sm:py-1.5 sm:text-[10px]">
                    API
                  </span>
                </div>

                <div className="flex justify-center">
                  <div className="h-5 w-px border-l-2 border-dashed border-[#34A853]/30 sm:h-7" />
                </div>

                {/* Database Node */}

                <div className="relative z-10 flex min-w-0 items-center gap-3 rounded-xl border border-[#FBBC05]/30 bg-[#FBBC05]/[0.08] p-3 sm:gap-4 sm:rounded-2xl sm:p-4">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#FBBC05]/20 text-[#9A7000] sm:h-12 sm:w-12 sm:rounded-xl">
                    <Database size={20} />
                  </div>

                  <div className="min-w-0 flex-1">
                    <p className="text-[10px] font-bold uppercase tracking-wider text-[#9A7000] sm:text-xs">
                      Layer 03
                    </p>
                    <h3 className="mt-0.5 font-heading text-sm font-bold text-[#202124] sm:mt-1 sm:text-base">
                      Data & Integrations
                    </h3>
                    <p className="mt-1 text-[10px] text-[#5F6368] sm:text-xs">
                      PostgreSQL · Supabase · Firebase
                    </p>
                  </div>

                  <span className="shrink-0 rounded-md bg-[#FBBC05]/20 px-2 py-1 text-[9px] font-bold text-[#9A7000] sm:rounded-lg sm:px-2.5 sm:py-1.5 sm:text-[10px]">
                    DATA
                  </span>
                </div>
              </div>

              {/* Bottom Blueprint Footer */}

              <div className="mt-5 flex items-center justify-between gap-3 rounded-xl border border-[#4285F4]/10 bg-[#4285F4]/[0.06] px-3 py-3 sm:mt-7 sm:rounded-2xl sm:px-5 sm:py-4">
                <div className="flex min-w-0 items-center gap-2.5 sm:gap-3">
                  <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#4285F4]/10 text-[#4285F4] sm:h-9 sm:w-9 sm:rounded-xl">
                    <Layers3 size={16} />
                  </div>

                  <div className="min-w-0">
                    <p className="text-[11px] font-bold text-[#202124] sm:text-xs">
                      One connected product
                    </p>
                    <p className="mt-0.5 text-[9px] text-[#5F6368] sm:mt-1 sm:text-[10px]">
                      From interface to infrastructure
                    </p>
                  </div>
                </div>

                <ArrowUpRight size={18} className="shrink-0 text-[#4285F4] sm:size-20" />
              </div>
            </div>

            <div className="absolute -bottom-5 -right-3 -z-10 h-20 w-20 rounded-full border-[13px] border-[#FBBC05]/20 sm:h-24 sm:w-24 sm:border-[16px]" />
          </div>
        </div>
      </section>

      {/* ==================================
          SERVICES
      ================================== */}

      <section className="bg-[#202124] px-4 py-14 text-white sm:px-8 sm:py-24 lg:px-12 lg:py-32">
        <div className="mx-auto max-w-[1440px]">
          <div className="mb-8 max-w-3xl sm:mb-16">
            <span className="mb-4 inline-flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.2em] text-[#8AB4F8] sm:mb-5 sm:text-xs">
              <Layers3 size={15} />
              My Services
            </span>

            <h2 className="font-heading text-3xl font-bold tracking-tight sm:text-5xl lg:text-6xl">
              From frontend to
              <span className="text-[#8AB4F8]"> full-stack.</span>
            </h2>

            <p className="mt-4 text-sm leading-7 text-white/55 sm:mt-6 sm:text-base sm:leading-8">
              Different services for different stages of a digital
              product, with full-stack development at the centre of
              my work.
            </p>
          </div>

          <div className="space-y-3 sm:space-y-6">
            {services.map((service) => {
              const Icon = service.icon;

              return (
                <article
                  key={service.number}
                  className="grid min-w-0 gap-5 rounded-2xl border border-white/10 bg-white/[0.04] p-4 transition-all duration-300 hover:border-white/20 hover:bg-white/[0.06] sm:gap-9 sm:rounded-[30px] sm:p-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-14"
                >
                  <div className="flex min-w-0 flex-col gap-4 sm:gap-6">
                    <div className="flex items-center justify-between">
                      <div className={`flex h-10 w-10 items-center justify-center rounded-xl sm:h-14 sm:w-14 sm:rounded-2xl ${service.color}`}>
                        <Icon size={21} className="sm:size-26" />
                      </div>

                      <span className="font-heading text-xs font-bold text-white/30 sm:text-sm">
                        {service.number}
                      </span>
                    </div>

                    <div>
                      <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-[#8AB4F8] sm:text-xs">
                        {service.subtitle}
                      </p>

                      <h3 className="mt-2 font-heading text-lg font-bold leading-tight sm:mt-3 sm:text-3xl">
                        {service.title}
                      </h3>

                      <p className="mt-3 text-xs leading-6 text-white/55 sm:mt-5 sm:max-w-xl sm:text-sm sm:leading-7">
                        {service.description}
                      </p>
                    </div>
                  </div>

                  <div className="min-w-0 border-t border-white/10 pt-4 sm:pt-0 lg:border-t-0">
                    <h4 className="text-[10px] font-bold uppercase tracking-[0.16em] text-white/45 sm:text-xs">
                      What this includes
                    </h4>

                    <div className="mt-3 grid grid-cols-2 gap-x-3 gap-y-3 sm:mt-5 sm:gap-x-6 sm:gap-y-4">
                      {service.features.map((feature) => (
                        <div
                          key={feature}
                          className="flex min-w-0 items-start gap-2 text-[11px] leading-5 text-white/75 sm:gap-3 sm:text-sm"
                        >
                          <Check
                            size={14}
                            className="mt-0.5 shrink-0 text-[#34A853] sm:size-16"
                          />
                          <span>{feature}</span>
                        </div>
                      ))}
                    </div>

                    <div className="mt-5 border-t border-white/10 pt-4 sm:mt-8 sm:pt-6">
                      <p className="mb-3 text-[10px] font-bold uppercase tracking-[0.16em] text-white/40 sm:mb-4 sm:text-xs">
                        Technologies
                      </p>

                      <div className="flex flex-wrap gap-1.5 sm:gap-2">
                        {service.technologies.map((technology) => (
                          <span
                            key={technology}
                            className="rounded-md border border-white/10 bg-white/5 px-2 py-1.5 text-[10px] font-semibold text-white/70 sm:rounded-lg sm:px-3 sm:py-2 sm:text-xs"
                          >
                            {technology}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* ==================================
          DEVELOPMENT PROCESS
      ================================== */}

      <section className="px-4 py-14 sm:px-8 sm:py-24 lg:px-12 lg:py-32">
        <div className="mx-auto max-w-[1440px]">
          <div className="mb-8 max-w-2xl sm:mb-16">
            <span className="mb-4 inline-flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.2em] text-[#4285F4] sm:mb-5 sm:text-xs">
              <Workflow size={15} />
              How We Work
            </span>

            <h2 className="font-heading text-3xl font-bold tracking-tight text-[#202124] sm:text-5xl lg:text-6xl">
              A clear path from
              <span className="text-[#4285F4]"> idea to launch.</span>
            </h2>

            <p className="mt-4 text-sm leading-7 text-[#5F6368] sm:mt-6 sm:text-base sm:leading-8">
              A straightforward development process keeps the work
              organized and makes sure we&apos;re aligned on what needs
              to be built.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-3 sm:gap-5 xl:grid-cols-4">
            {process.map((step) => {
              const Icon = step.icon;

              return (
                <div
                  key={step.number}
                  className="min-w-0 rounded-2xl border border-[#202124]/10 bg-white p-4 transition-all hover:-translate-y-1 hover:shadow-xl hover:shadow-[#202124]/5 sm:rounded-[26px] sm:p-7"
                >
                  <div className="flex items-center justify-between">
                    <Icon size={20} className={step.color} />
                    <span className="font-heading text-xs font-bold text-[#C5C9CC] sm:text-sm">
                      {step.number}
                    </span>
                  </div>

                  <h3 className="mt-5 font-heading text-sm font-bold text-[#202124] sm:mt-8 sm:text-xl">
                    {step.title}
                  </h3>

                  <p className="mt-2 text-[11px] leading-5 text-[#5F6368] sm:mt-4 sm:text-sm sm:leading-7">
                    {step.description}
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

      <section className="bg-[#E8EAED] px-4 py-14 sm:px-8 sm:py-24 lg:px-12 lg:py-28">
        <div className="mx-auto grid max-w-[1440px] gap-7 sm:gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:items-center">
          <div>
            <span className="mb-4 inline-flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.2em] text-[#4285F4] sm:mb-5 sm:text-xs">
              <Database size={15} />
              Technology
            </span>

            <h2 className="font-heading text-3xl font-bold tracking-tight text-[#202124] sm:text-5xl">
              The right tools for
              <span className="text-[#4285F4]"> the job.</span>
            </h2>

            <p className="mt-4 text-sm leading-7 text-[#5F6368] sm:mt-6 sm:text-base sm:leading-8">
              I choose technologies according to the needs of a
              project, considering its features, architecture and
              long-term maintainability.
            </p>
          </div>

          <div className="rounded-2xl border border-white bg-white p-4 sm:rounded-[30px] sm:p-10">
            <div className="grid grid-cols-2 gap-x-4 gap-y-6 sm:gap-x-8 sm:gap-y-8">
              <div className="min-w-0">
                <div className="flex items-center gap-2 sm:gap-3">
                  <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#4285F4]/10 text-[#4285F4] sm:h-10 sm:w-10 sm:rounded-xl">
                    <Globe2 size={17} />
                  </div>
                  <h3 className="font-heading text-sm font-bold text-[#202124] sm:text-base">
                    Frontend
                  </h3>
                </div>

                <div className="mt-3 flex flex-wrap gap-1.5 sm:mt-5 sm:gap-2">
                  {["React", "Next.js", "TypeScript", "Tailwind CSS"].map((item) => (
                    <span key={item} className="rounded-md bg-[#4285F4]/10 px-2 py-1.5 text-[10px] font-semibold text-[#3367D6] sm:rounded-lg sm:px-3 sm:py-2 sm:text-xs">
                      {item}
                    </span>
                  ))}
                </div>
              </div>

              <div className="min-w-0">
                <div className="flex items-center gap-2 sm:gap-3">
                  <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#34A853]/10 text-[#188038] sm:h-10 sm:w-10 sm:rounded-xl">
                    <Server size={17} />
                  </div>
                  <h3 className="font-heading text-sm font-bold text-[#202124] sm:text-base">
                    Backend
                  </h3>
                </div>

                <div className="mt-3 flex flex-wrap gap-1.5 sm:mt-5 sm:gap-2">
                  {["Node.js", "Express.js", "REST APIs"].map((item) => (
                    <span key={item} className="rounded-md bg-[#34A853]/10 px-2 py-1.5 text-[10px] font-semibold text-[#188038] sm:rounded-lg sm:px-3 sm:py-2 sm:text-xs">
                      {item}
                    </span>
                  ))}
                </div>
              </div>

              <div className="min-w-0">
                <div className="flex items-center gap-2 sm:gap-3">
                  <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#FBBC05]/20 text-[#9A7000] sm:h-10 sm:w-10 sm:rounded-xl">
                    <Database size={17} />
                  </div>
                  <h3 className="font-heading text-sm font-bold text-[#202124] sm:text-base">
                    Databases
                  </h3>
                </div>

                <div className="mt-3 flex flex-wrap gap-1.5 sm:mt-5 sm:gap-2">
                  {["PostgreSQL", "MongoDB", "Supabase", "Firebase"].map((item) => (
                    <span key={item} className="rounded-md bg-[#FBBC05]/20 px-2 py-1.5 text-[10px] font-semibold text-[#9A7000] sm:rounded-lg sm:px-3 sm:py-2 sm:text-xs">
                      {item}
                    </span>
                  ))}
                </div>
              </div>

              <div className="min-w-0">
                <div className="flex items-center gap-2 sm:gap-3">
                  <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#EA4335]/10 text-[#EA4335] sm:h-10 sm:w-10 sm:rounded-xl">
                    <Zap size={17} />
                  </div>
                  <h3 className="font-heading text-sm font-bold text-[#202124] sm:text-base">
                    Integrations
                  </h3>
                </div>

                <div className="mt-3 flex flex-wrap gap-1.5 sm:mt-5 sm:gap-2">
                  {["Gemini", "Cloudinary", "Cloudflare AI", "n8n"].map((item) => (
                    <span key={item} className="rounded-md bg-[#EA4335]/10 px-2 py-1.5 text-[10px] font-semibold text-[#EA4335] sm:rounded-lg sm:px-3 sm:py-2 sm:text-xs">
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ==================================
          FAQ
      ================================== */}

      <section className="px-4 py-14 sm:px-8 sm:py-24 lg:px-12 lg:py-32">
        <div className="mx-auto grid max-w-[1440px] gap-8 sm:gap-14 lg:grid-cols-[0.75fr_1.25fr]">
          <div>
            <span className="mb-4 inline-flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.2em] text-[#4285F4] sm:mb-5 sm:text-xs">
              <Sparkles size={15} />
              Common Questions
            </span>

            <h2 className="font-heading text-3xl font-bold tracking-tight text-[#202124] sm:text-5xl">
              A few things
              <span className="text-[#4285F4]"> to know.</span>
            </h2>

            <p className="mt-4 text-sm leading-7 text-[#5F6368] sm:mt-6 sm:text-base sm:leading-8">
              Some answers to help you understand how I work and
              what I can help you build.
            </p>

            <Link
              href="/contact"
              className="mt-5 inline-flex items-center gap-2 text-sm font-bold text-[#4285F4] transition-all hover:gap-3 sm:mt-8"
            >
              Still have a question?
              <ArrowRight size={16} />
            </Link>
          </div>

          <div className="space-y-2.5 sm:space-y-4">
            {faqs.map((faq) => (
              <details
                key={faq.question}
                className="group rounded-xl border border-[#202124]/10 bg-white p-4 transition-all open:border-[#4285F4]/30 open:shadow-md sm:rounded-2xl sm:p-6"
              >
                <summary className="flex cursor-pointer list-none items-center justify-between gap-3 font-heading text-sm font-bold text-[#202124] marker:hidden sm:gap-5 sm:text-base">
                  <span>{faq.question}</span>

                  <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#4285F4]/10 text-[#4285F4] transition-transform group-open:rotate-45 sm:h-8 sm:w-8">
                    <span className="text-lg leading-none sm:text-xl">+</span>
                  </span>
                </summary>

                <p className="mt-3 border-t border-[#202124]/10 pt-3 text-xs leading-6 text-[#5F6368] sm:mt-5 sm:pt-5 sm:text-sm sm:leading-7">
                  {faq.answer}
                </p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* ==================================
          FINAL CTA
      ================================== */}

      <section className="px-4 pb-14 sm:px-8 sm:pb-24 lg:px-12 lg:pb-32">
        <div className="relative mx-auto max-w-[1440px] overflow-hidden rounded-[26px] bg-[#4285F4] px-5 py-10 text-white sm:rounded-[36px] sm:px-12 sm:py-20 lg:px-20">
          <div className="pointer-events-none absolute -right-16 -top-20 h-40 w-40 rounded-full border-[22px] border-white/10 sm:h-64 sm:w-64 sm:border-[35px]" />
          <div className="pointer-events-none absolute -bottom-20 right-1/3 h-40 w-40 rounded-full bg-[#34A853]/30 blur-2xl sm:-bottom-32 sm:h-64 sm:w-64" />

          <div className="relative z-10 max-w-3xl">
            <span className="inline-flex items-center gap-2 rounded-full border border-white/40 bg-white/15 px-3 py-2 text-[10px] font-bold uppercase tracking-[0.16em] !text-white sm:px-4 sm:text-xs">
              <Sparkles size={14} />
              Let&apos;s Build Something
            </span>

            <h2 className="mt-5 font-heading text-3xl font-bold leading-tight tracking-tight !text-white sm:mt-7 sm:text-5xl lg:text-6xl">
              Your idea deserves to become real.
            </h2>

            <p className="mt-4 max-w-xl text-sm leading-7 !text-white/85 sm:mt-6 sm:text-base sm:leading-8">
              Tell me what you&apos;re planning, what problem you&apos;re solving
              and what you&apos;d like to build. Let&apos;s start a conversation.
            </p>

            <div className="mt-6 flex flex-wrap gap-3 sm:mt-9 sm:gap-4">
              <a
                href={`mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent("Let's Discuss a Project")}`}
                className="group inline-flex items-center gap-2 rounded-full bg-white px-5 py-3 text-xs font-bold !text-[#202124] !opacity-100 shadow-lg transition-all hover:-translate-y-1 hover:bg-[#F1F3F4] hover:shadow-xl sm:gap-3 sm:px-7 sm:py-4 sm:text-sm"
              >
                <Mail size={15} />
                Email Me
                <ArrowUpRight
                  size={16}
                  className="!text-[#202124] transition-transform group-hover:translate-x-1 group-hover:-translate-y-1"
                />
              </a>

              <a
                href={FIVERR_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-2 rounded-full border border-white/40 bg-white/10 px-5 py-3 text-xs font-bold !text-white transition-all hover:-translate-y-1 hover:bg-white/20 sm:gap-3 sm:px-7 sm:py-4 sm:text-sm"
              >
                <Store size={15} />
                Find Me on Fiverr
                <ArrowUpRight
                  size={16}
                  className="transition-transform group-hover:translate-x-1 group-hover:-translate-y-1"
                />
              </a>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
