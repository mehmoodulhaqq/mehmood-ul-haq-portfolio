
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  Mail,
  MessageCircle,
  Send,
  Sparkles,
  BriefcaseBusiness,
  Clock,
  Code2,
  Workflow,
  Store,
  Layers3,
} from "lucide-react";

/* ========================================
   CONTACT DETAILS
======================================== */

const CONTACT_EMAIL = "eli4707273@gmail.com";
const GITHUB_URL = "https://github.com/mehmoodulhaqq";
const FIVERR_URL = "https://www.fiverr.com/sellers/mehmoodulhaq22";

const contactMethods = [
  {
    title: "Email",
    description: "For project inquiries, collaborations and professional conversations.",
    value: CONTACT_EMAIL,
    color: "bg-[#4285F4]/10 text-[#8AB4F8]",
    href: `mailto:${CONTACT_EMAIL}`,
    icon: "email",
  },
  {
    title: "GitHub",
    description: "Explore my repositories, projects and development work.",
    value: "github.com/mehmoodulhaqq",
    color: "bg-white/10 text-white",
    href: GITHUB_URL,
    icon: "github",
  },
  {
    title: "Fiverr",
    description: "Explore my freelance profile and get in touch about your project.",
    value: "fiverr.com/sellers/mehmoodulhaq22",
    color: "bg-[#34A853]/10 text-[#34A853]",
    href: FIVERR_URL,
    icon: "fiverr",
  },
];

const inquirySteps = [
  {
    number: "01",
    title: "Tell me about your idea",
    description:
      "Share what you're planning, the problem you're solving and what you want to achieve.",
  },
  {
    number: "02",
    title: "Discuss the requirements",
    description:
      "We'll discuss the features, technical requirements, scope and expected deliverables.",
  },
  {
    number: "03",
    title: "Plan the next steps",
    description:
      "Once the requirements are clear, we can agree on a suitable approach and move forward.",
  },
];

/* ========================================
   BRAND ICONS
======================================== */

function GitHubIcon({ size = 25 }: { size?: number }) {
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
   CONTACT PAGE
======================================== */

export default function ContactPage() {
  return (
    <main className="overflow-hidden">

      {/* ==================================
          HERO
      ================================== */}

      <section className="relative px-4 pb-14 pt-16 sm:px-8 sm:pb-24 sm:pt-24 lg:px-12 lg:pb-32 lg:pt-32">
        <div className="pointer-events-none absolute -right-32 top-10 h-[400px] w-[400px] rounded-full bg-[#4285F4]/10 blur-[110px]" />
        <div className="pointer-events-none absolute -left-32 bottom-0 h-[300px] w-[300px] rounded-full bg-[#FBBC05]/15 blur-[100px]" />

        <div className="relative mx-auto grid max-w-[1440px] items-center gap-8 sm:gap-16 lg:grid-cols-[1.15fr_0.85fr]">

          <div className="max-w-4xl">

            <span className="mb-5 inline-flex items-center gap-2 rounded-full border border-[#202124]/10 bg-white/70 px-3 py-2 text-[10px] font-bold uppercase tracking-[0.16em] text-[#4285F4] shadow-sm sm:mb-7 sm:gap-3 sm:px-4 sm:py-2.5 sm:text-xs">
              <MessageCircle size={14} />
              Get in Touch
            </span>

            <h1 className="font-heading text-[clamp(2.65rem,9vw,7rem)] font-bold leading-[1.04] tracking-[-0.065em] text-[#202124] sm:text-[clamp(3.5rem,8vw,7rem)] sm:leading-[1.02]">
              Have an idea?
              <br />
              Let&apos;s make it
              <span className="relative ml-2 inline-block text-[#4285F4] sm:ml-3">
                happen.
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
              Have a web application in mind, need help with an existing
              project or simply want to discuss an idea? I&apos;m a full-stack
              web developer, and I&apos;d be glad to hear what you&apos;re working on.
            </p>

            <div className="mt-7 flex flex-wrap gap-3 sm:mt-10 sm:gap-4">
              <a
                href={`mailto:${CONTACT_EMAIL}`}
                className="inline-flex items-center gap-2 rounded-full bg-[#4285F4] px-5 py-3 text-xs font-bold !text-white shadow-lg shadow-[#4285F4]/20 transition-all hover:-translate-y-1 hover:bg-[#3367D6] sm:gap-3 sm:px-7 sm:py-4 sm:text-sm"
              >
                Let&apos;s Talk
                <ArrowUpRight size={16} />
              </a>

              <Link
                href="/projects"
                className="inline-flex items-center gap-2 rounded-full border border-[#202124]/15 bg-white/60 px-5 py-3 text-xs font-bold text-[#202124] transition-all hover:border-[#4285F4] hover:text-[#4285F4] sm:gap-3 sm:px-7 sm:py-4 sm:text-sm"
              >
                View My Projects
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
                Frontend &amp; Backend
              </div>
            </div>
          </div>

          {/* Hero contact card */}

          <div className="relative mx-auto w-full max-w-[480px] lg:ml-auto">
            <div className="absolute -right-3 -top-3 h-20 w-20 rounded-full border-[13px] border-[#FBBC05]/20 sm:-right-5 sm:-top-5 sm:h-28 sm:w-28 sm:border-[18px]" />
            <div className="absolute -bottom-5 -left-5 h-24 w-24 rounded-full bg-[#4285F4]/10 blur-2xl sm:-bottom-7 sm:-left-7 sm:h-32 sm:w-32" />

            <div className="relative rounded-[24px] border border-[#202124]/10 bg-white/80 p-5 shadow-xl shadow-[#202124]/5 backdrop-blur-sm sm:rounded-[32px] sm:p-9">

              <div className="flex items-center justify-between gap-3">
                <span className="rounded-full bg-[#4285F4]/10 px-3 py-2 text-[10px] font-bold uppercase tracking-[0.12em] text-[#4285F4] sm:px-4 sm:text-xs sm:tracking-[0.14em]">
                  Start a Conversation
                </span>

                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#FBBC05]/20 text-[#9A7000] sm:h-11 sm:w-11 sm:rounded-2xl">
                  <Sparkles size={18} />
                </div>
              </div>

              <h2 className="mt-5 font-heading text-2xl font-bold leading-tight tracking-tight text-[#202124] sm:mt-8 sm:text-4xl">
                Good things start with a simple hello.
              </h2>

              <p className="mt-3 text-xs leading-6 text-[#5F6368] sm:mt-4 sm:text-sm sm:leading-7">
                Whether you have a clear project brief or just an idea,
                let&apos;s talk about how we can bring it to life.
              </p>

              <div className="mt-5 grid grid-cols-1 gap-2.5 sm:mt-8 sm:space-y-3">

                <a
                  href={`mailto:${CONTACT_EMAIL}`}
                  className="group flex items-center gap-3 rounded-xl border border-[#202124]/10 bg-white p-3 transition-all hover:-translate-y-0.5 hover:border-[#4285F4]/40 hover:shadow-md sm:gap-4 sm:rounded-2xl sm:p-4"
                >
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#4285F4]/10 text-[#4285F4] sm:h-11 sm:w-11 sm:rounded-xl">
                    <Mail size={18} />
                  </div>

                  <div className="min-w-0 flex-1">
                    <p className="text-[10px] font-bold uppercase tracking-wider text-[#5F6368] sm:text-xs">
                      Email Me
                    </p>
                    <p className="mt-1 break-all text-xs font-bold text-[#202124] sm:text-sm">
                      {CONTACT_EMAIL}
                    </p>
                  </div>

                  <ArrowUpRight size={16} className="shrink-0 text-[#4285F4] transition-transform group-hover:translate-x-1 group-hover:-translate-y-1 sm:size-18" />
                </a>

                <a
                  href={FIVERR_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center gap-3 rounded-xl border border-[#202124]/10 bg-white p-3 transition-all hover:-translate-y-0.5 hover:border-[#34A853]/40 hover:shadow-md sm:gap-4 sm:rounded-2xl sm:p-4"
                >
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#34A853]/10 text-[#34A853] sm:h-11 sm:w-11 sm:rounded-xl">
                    <Store size={18} />
                  </div>

                  <div className="min-w-0 flex-1">
                    <p className="text-[10px] font-bold uppercase tracking-wider text-[#5F6368] sm:text-xs">
                      Find Me on Fiverr
                    </p>
                    <p className="mt-1 text-xs font-bold text-[#202124] sm:text-sm">
                      View My Freelance Profile
                    </p>
                  </div>

                  <ArrowUpRight size={16} className="shrink-0 text-[#34A853] transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
                </a>

              </div>

              <div className="mt-5 rounded-xl bg-[#F1F3F4] p-3 sm:mt-7 sm:rounded-2xl sm:p-4">
                <p className="text-[11px] leading-5 text-[#5F6368] sm:text-xs sm:leading-6">
                  <span className="font-bold text-[#202124]">A helpful tip:</span>{" "}
                  Include a short description of your idea, the features
                  you need and your preferred timeline when reaching out.
                </p>
              </div>

            </div>
          </div>
        </div>
      </section>

      {/* ==================================
          CONTACT METHODS
      ================================== */}

      <section
        id="contact-details"
        className="bg-[#202124] px-4 py-14 text-white sm:px-8 sm:py-24 lg:px-12 lg:py-28"
      >
        <div className="mx-auto max-w-[1440px]">

          <div className="mb-8 max-w-2xl sm:mb-14">
            <span className="mb-4 inline-flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.2em] text-[#8AB4F8] sm:mb-5 sm:text-xs">
              <Mail size={15} />
              Contact Information
            </span>

            <h2 className="font-heading text-3xl font-bold tracking-tight sm:text-5xl">
              Let&apos;s start a
              <span className="text-[#8AB4F8]"> conversation.</span>
            </h2>

            <p className="mt-4 text-sm leading-7 text-white/55 sm:mt-6 sm:text-base sm:leading-8">
              Reach out directly through email, explore my development
              work on GitHub or find me on Fiverr for freelance projects.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-3">
            {contactMethods.map((method) => (
              <div
                key={method.title}
                className="group flex min-w-0 flex-col rounded-2xl border border-white/10 bg-white/[0.04] p-3 transition-all hover:-translate-y-1 hover:border-white/20 hover:bg-white/[0.07] sm:rounded-[28px] sm:p-7 lg:p-9"
              >
                <div className="flex items-start justify-between">
                  <div className={`flex h-9 w-9 items-center justify-center rounded-xl ${method.color} sm:h-14 sm:w-14 sm:rounded-2xl`}>
                    {method.icon === "email" && <Mail size={19} className="sm:size-25" />}
                    {method.icon === "github" && <GitHubIcon size={19} />}
                    {method.icon === "fiverr" && <Store size={19} className="sm:size-25" />}
                  </div>

                  <ArrowUpRight
                    size={16}
                    className="text-white/35 transition-transform group-hover:-translate-y-1 group-hover:translate-x-1 sm:size-20"
                  />
                </div>

                <h3 className="mt-4 font-heading text-base font-bold sm:mt-7 sm:text-xl">
                  {method.title}
                </h3>

                <p className="mt-2 text-[11px] leading-5 text-white/55 sm:mt-3 sm:min-h-[56px] sm:text-sm sm:leading-7">
                  {method.description}
                </p>

                <div className="mt-4 border-t border-white/10 pt-3 sm:mt-auto sm:pt-6">
                  <a
                    href={method.href}
                    target={method.icon === "email" ? undefined : "_blank"}
                    rel={method.icon === "email" ? undefined : "noopener noreferrer"}
                    className="inline-flex items-start gap-1 break-all text-[10px] font-bold leading-4 text-[#8AB4F8] transition-colors hover:text-white sm:items-center sm:gap-2 sm:text-sm"
                  >
                    {method.value}
                    <ArrowUpRight size={13} className="mt-0.5 shrink-0 sm:mt-0 sm:size-16" />
                  </a>
                </div>
              </div>
            ))}
          </div>

          {/* Fiverr highlight */}

          <div className="mt-4 flex flex-col gap-4 rounded-2xl border border-[#34A853]/20 bg-[#34A853]/[0.07] p-4 sm:mt-8 sm:gap-6 sm:rounded-[28px] sm:p-7 lg:flex-row lg:items-center lg:justify-between lg:p-9">
            <div className="flex items-start gap-3 sm:gap-4">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#34A853]/15 text-[#34A853] sm:h-12 sm:w-12 sm:rounded-2xl">
                <BriefcaseBusiness size={19} />
              </div>

              <div>
                <h3 className="font-heading text-sm font-bold text-white sm:text-lg">
                  Prefer working through Fiverr?
                </h3>

                <p className="mt-1 max-w-2xl text-xs leading-6 text-white/55 sm:mt-2 sm:text-sm sm:leading-7">
                  Visit my Fiverr profile to explore my freelance services
                  and discuss your project directly through the platform.
                </p>
              </div>
            </div>

            <a
              href={FIVERR_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex w-full shrink-0 items-center justify-center gap-2 rounded-full bg-[#34A853] px-5 py-3 text-xs font-bold text-white transition-all hover:-translate-y-0.5 hover:bg-[#188038] sm:w-fit sm:gap-3 sm:px-6 sm:py-3.5 sm:text-sm"
            >
              Visit My Fiverr
              <ArrowUpRight size={16} />
            </a>
          </div>
        </div>
      </section>

      {/* ==================================
          PROJECT INQUIRY
      ================================== */}

      <section className="px-4 py-14 sm:px-8 sm:py-24 lg:px-12 lg:py-32">
        <div className="mx-auto grid max-w-[1440px] gap-8 lg:grid-cols-[0.85fr_1.15fr] lg:items-start lg:gap-14">

          <div>
            <span className="mb-4 inline-flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.2em] text-[#4285F4] sm:mb-5 sm:text-xs">
              <BriefcaseBusiness size={15} />
              Project Inquiries
            </span>

            <h2 className="font-heading text-3xl font-bold tracking-tight text-[#202124] sm:text-5xl">
              What are you
              <span className="text-[#4285F4]"> looking to build?</span>
            </h2>

            <p className="mt-4 text-sm leading-7 text-[#5F6368] sm:mt-6 sm:text-base sm:leading-8">
              Whether you have a detailed specification or just an
              early-stage idea, a little context helps us start the
              conversation.
            </p>

            <div className="mt-7 grid grid-cols-2 gap-4 sm:mt-10 sm:gap-5 lg:grid-cols-1 lg:gap-5">
              <div className="flex items-start gap-2.5 sm:gap-4">
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#4285F4]/10 text-[#4285F4] sm:h-11 sm:w-11 sm:rounded-xl">
                  <Code2 size={17} />
                </div>
                <div>
                  <h3 className="font-heading text-xs font-bold text-[#202124] sm:text-base">
                    Project requirements
                  </h3>
                  <p className="mt-1 text-[11px] leading-5 text-[#5F6368] sm:text-sm sm:leading-6">
                    Explain the features and functionality you need.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-2.5 sm:gap-4">
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#34A853]/10 text-[#188038] sm:h-11 sm:w-11 sm:rounded-xl">
                  <Clock size={17} />
                </div>
                <div>
                  <h3 className="font-heading text-xs font-bold text-[#202124] sm:text-base">
                    Timeline
                  </h3>
                  <p className="mt-1 text-[11px] leading-5 text-[#5F6368] sm:text-sm sm:leading-6">
                    Share any preferred deadlines or milestones.
                  </p>
                </div>
              </div>

              <div className="col-span-2 flex items-start gap-2.5 sm:gap-4 lg:col-span-1">
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#FBBC05]/20 text-[#9A7000] sm:h-11 sm:w-11 sm:rounded-xl">
                  <Sparkles size={17} />
                </div>
                <div>
                  <h3 className="font-heading text-xs font-bold text-[#202124] sm:text-base">
                    Your vision
                  </h3>
                  <p className="mt-1 text-[11px] leading-5 text-[#5F6368] sm:text-sm sm:leading-6">
                    Tell me what success looks like for your project.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Project brief guidance */}

          <div className="rounded-2xl border border-[#202124]/10 bg-white p-5 shadow-sm sm:rounded-[30px] sm:p-10">
            <div className="flex items-center justify-between gap-3">
              <span className="text-[10px] font-bold uppercase tracking-[0.16em] text-[#4285F4] sm:text-xs">
                Your Project Brief
              </span>

              <span className="rounded-full bg-[#34A853]/10 px-2.5 py-1 text-[10px] font-bold text-[#188038] sm:px-3 sm:py-1.5 sm:text-xs">
                Getting Started
              </span>
            </div>

            <h3 className="mt-5 font-heading text-xl font-bold text-[#202124] sm:mt-7 sm:text-3xl">
              A few things worth sharing.
            </h3>

            <p className="mt-3 text-xs leading-6 text-[#5F6368] sm:mt-4 sm:text-sm sm:leading-7">
              When you email me, including these details will help
              me understand your project more clearly.
            </p>

            <div className="mt-5 grid grid-cols-1 gap-0 sm:mt-8 sm:space-y-5">
              {[
                "What are you trying to build?",
                "What features do you need?",
                "Do you already have a design or reference?",
                "Do you need frontend, backend or both?",
                "Do you have a preferred timeline?",
              ].map((question, index) => (
                <div
                  key={question}
                  className="flex items-start gap-3 border-b border-[#202124]/10 py-3 last:border-0 last:pb-0 sm:gap-4 sm:pb-5 sm:pt-0"
                >
                  <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-md bg-[#4285F4]/10 text-[10px] font-bold text-[#4285F4] sm:h-7 sm:w-7 sm:rounded-lg sm:text-xs">
                    {String(index + 1).padStart(2, "0")}
                  </span>

                  <p className="pt-0.5 text-xs font-medium leading-5 text-[#5F6368] sm:pt-1 sm:text-sm sm:leading-6">
                    {question}
                  </p>
                </div>
              ))}
            </div>

            <a
              href={`mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent("Project Inquiry")}`}
              className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#4285F4] px-4 py-3 text-xs font-bold !text-white transition-all hover:bg-[#3367D6] sm:mt-9 sm:gap-3 sm:px-6 sm:py-4 sm:text-sm"
            >
              <Send size={15} />
              Email Your Project Brief
              <ArrowUpRight size={16} />
            </a>
          </div>
        </div>
      </section>

      {/* ==================================
          WORKING PROCESS
      ================================== */}

      <section className="bg-[#E8EAED] px-4 py-14 sm:px-8 sm:py-24 lg:px-12 lg:py-28">
        <div className="mx-auto max-w-[1440px]">

          <div className="mb-8 max-w-2xl sm:mb-14">
            <span className="mb-4 inline-flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.2em] text-[#4285F4] sm:mb-5 sm:text-xs">
              <Workflow size={15} />
              What Happens Next
            </span>

            <h2 className="font-heading text-3xl font-bold tracking-tight text-[#202124] sm:text-5xl">
              Simple steps.
              <span className="text-[#4285F4]"> Clear direction.</span>
            </h2>
          </div>

          <div className="grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-3">
            {inquirySteps.map((step, index) => (
              <div
                key={step.number}
                className={`rounded-2xl border border-white bg-white p-4 sm:rounded-[26px] sm:p-7 lg:p-9 ${
                  index === 2 ? "col-span-2 lg:col-span-1" : ""
                }`}
              >
                <div className="flex items-center justify-between">
                  <span
                    className={`font-heading text-3xl font-bold sm:text-4xl ${
                      index === 0
                        ? "text-[#4285F4]"
                        : index === 1
                          ? "text-[#EA4335]"
                          : "text-[#34A853]"
                    }`}
                  >
                    {step.number}
                  </span>

                  {index === 0 ? (
                    <MessageCircle size={18} className="text-[#4285F4] sm:size-22" />
                  ) : index === 1 ? (
                    <Code2 size={18} className="text-[#EA4335] sm:size-22" />
                  ) : (
                    <ArrowRight size={18} className="text-[#34A853] sm:size-22" />
                  )}
                </div>

                <h3 className="mt-5 font-heading text-sm font-bold text-[#202124] sm:mt-8 sm:text-xl">
                  {step.title}
                </h3>

                <p className="mt-2 text-[11px] leading-5 text-[#5F6368] sm:mt-4 sm:text-sm sm:leading-7">
                  {step.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ==================================
          FINAL CTA
      ================================== */}

      <section className="px-4 pb-14 pt-14 sm:px-8 sm:pb-24 sm:pt-24 lg:px-12 lg:pb-32">
        <div className="relative mx-auto max-w-[1440px] overflow-hidden rounded-[26px] bg-[#4285F4] px-5 py-10 text-white sm:rounded-[36px] sm:px-12 sm:py-20 lg:px-20">

          <div className="pointer-events-none absolute -right-16 -top-20 h-40 w-40 rounded-full border-[22px] border-white/10 sm:h-64 sm:w-64 sm:border-[35px]" />
          <div className="pointer-events-none absolute -bottom-20 right-1/3 h-40 w-40 rounded-full bg-[#34A853]/30 blur-2xl sm:-bottom-32 sm:h-64 sm:w-64" />

          <div className="relative z-10 max-w-3xl">
            <span className="inline-flex items-center gap-2 rounded-full border border-white/40 bg-white/15 px-3 py-2 text-[10px] font-bold uppercase tracking-[0.16em] !text-white sm:px-4 sm:text-xs">
              <Sparkles size={14} />
              One Last Thing
            </span>

            <h2 className="mt-5 font-heading text-3xl font-bold leading-tight tracking-tight !text-white sm:mt-7 sm:text-5xl lg:text-6xl">
              Every great project starts somewhere.
            </h2>

            <p className="mt-4 max-w-xl text-sm leading-7 !text-white/85 sm:mt-6 sm:text-base sm:leading-8">
              Maybe this is where yours begins. Tell me about your idea
              and let&apos;s explore what&apos;s possible.
            </p>

            <div className="mt-6 flex flex-wrap gap-3 sm:mt-9 sm:gap-4">
              <a
                href={`mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent("Let's Discuss a Project")}`}
                className="group inline-flex items-center gap-2 rounded-full bg-white px-5 py-3 text-xs font-bold !text-[#202124] shadow-lg transition-all hover:-translate-y-1 hover:bg-[#F1F3F4] hover:shadow-xl sm:gap-3 sm:px-7 sm:py-4 sm:text-sm"
              >
                Send Me an Email
                <ArrowUpRight
                  size={16}
                  className="!text-[#202124] transition-transform group-hover:translate-x-1 group-hover:-translate-y-1"
                />
              </a>

              <a
                href={FIVERR_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-white/40 bg-white/10 px-5 py-3 text-xs font-bold !text-white transition-all hover:-translate-y-1 hover:bg-white/20 sm:gap-3 sm:px-7 sm:py-4 sm:text-sm"
              >
                Find Me on Fiverr
                <ArrowUpRight size={16} />
              </a>
            </div>
          </div>
        </div>
      </section>

    </main>
  );
}
