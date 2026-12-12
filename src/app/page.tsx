
"use client";

import { motion } from "framer-motion";
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  Github,
  Globe,
  Layers3,
  Code2,
  Database,
  Server,
  Terminal,
  Mail,
  Menu,
  X,
  Sparkles,
  Check,
  ExternalLink,
  Monitor,
  Workflow,
} from "lucide-react";
import { useState } from "react";

const projects = [
  {
    number: "01",
    name: "Fable AI",
    category: "AI PLATFORM",
    description:
      "An AI-powered character platform where users can discover characters, create their own, and have ongoing conversations.",
    image: "from-violet-500/30 via-fuchsia-500/10 to-transparent",
    tags: ["Next.js", "TypeScript", "Supabase", "Gemini"],
    live: "https://fable-verse.vercel.app",
    github: "https://github.com/mehmoodulhaqq/Fable",
    featured: true,
  },
  {
    number: "02",
    name: "Nexus Workroom",
    category: "SAAS / BUSINESS MANAGEMENT",
    description:
      "A freelancer workspace for managing clients, projects, tasks, proposals, invoices, payments, and files.",
    image: "from-blue-500/30 via-cyan-500/10 to-transparent",
    tags: ["Next.js", "Supabase", "Gemini", "TypeScript"],
    live: "https://nexus-workroom.vercel.app",
    github: "https://github.com/mehmoodulhaqq/Nexus",
  },
  {
    number: "03",
    name: "Bookwell",
    category: "FULL-STACK E-COMMERCE",
    description:
      "A full-stack online bookstore with a modern shopping experience and a connected backend.",
    image: "from-orange-500/30 via-amber-500/10 to-transparent",
    tags: ["React", "Node.js", "PostgreSQL", "Cloudinary"],
    live: "https://bookwell-haven.vercel.app",
    github: "https://github.com/mehmoodulhaqq/Bookwell",
  },
  {
    number: "04",
    name: "Everleaf",
    category: "WEB APPLICATION",
    description:
      "A personal reading tracker built to help readers organize books and keep track of their reading journey.",
    image: "from-emerald-500/30 via-green-500/10 to-transparent",
    tags: ["React", "Firebase", "Vite"],
    live: "https://everleafreads.vercel.app",
    github: "https://github.com/mehmoodulhaqq/everleaf",
  },
  {
    number: "05",
    name: "Generative Art Playground",
    category: "INTERACTIVE WEB EXPERIENCE",
    description:
      "An interactive playground for generating and exploring digital artwork using creative JavaScript techniques.",
    image: "from-pink-500/30 via-rose-500/10 to-transparent",
    tags: ["HTML", "CSS", "JavaScript", "Canvas"],
    live: "https://my-art-playground.vercel.app",
    github: "https://github.com/mehmoodulhaqq/generative-art-playground",
  },
  {
    number: "06",
    name: "Personal Portfolio",
    category: "WEB DEVELOPMENT",
    description:
      "My earlier portfolio website, built to present my work and professional experience.",
    image: "from-slate-500/30 via-gray-500/10 to-transparent",
    tags: ["HTML", "CSS", "JavaScript"],
    live: "https://mehmoodulhaq-portfolio.vercel.app",
    github: "",
  },
];

const skillGroups = [
  {
    icon: Code2,
    title: "Frontend",
    description: "Building responsive, interactive user interfaces.",
    skills: ["HTML", "CSS", "JavaScript", "TypeScript", "React", "Next.js", "Tailwind CSS"],
  },
  {
    icon: Server,
    title: "Backend",
    description: "Developing application logic and server-side systems.",
    skills: ["Node.js", "Express.js", "REST APIs"],
  },
  {
    icon: Database,
    title: "Databases",
    description: "Working with structured and managed databases.",
    skills: ["PostgreSQL", "MongoDB", "Supabase", "Firebase"],
  },
  {
    icon: Workflow,
    title: "Tools & Platforms",
    description: "Development, collaboration, and deployment tools.",
    skills: ["Git", "GitHub", "Vercel", "Cloudinary", "Docker", "n8n"],
  },
];

const services = [
  {
    number: "01",
    title: "Full-Stack Development",
    description:
      "Complete web applications with frontend, backend, database, and integrations.",
    icon: Layers3,
  },
  {
    number: "02",
    title: "React & Next.js Development",
    description:
      "Modern, responsive websites and applications built with React and Next.js.",
    icon: Code2,
  },
  {
    number: "03",
    title: "SaaS & Dashboards",
    description:
      "Business tools, admin panels, management systems, and SaaS platforms.",
    icon: Monitor,
  },
  {
    number: "04",
    title: "API & Database Integration",
    description:
      "Connecting applications to databases, APIs, authentication, and third-party services.",
    icon: Database,
  },
];

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0 },
};

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);

  const navLinks = [
    ["Home", "#home"],
    ["About", "#about"],
    ["Projects", "#projects"],
    ["Services", "#services"],
    ["Contact", "#contact"],
  ];

  return (
    <main className="min-h-screen overflow-hidden bg-[#0b0b0d] text-white selection:bg-white selection:text-black">
      {/* NAVIGATION */}
      <header className="fixed left-0 top-0 z-50 w-full border-b border-white/[0.07] bg-[#0b0b0d]/85 backdrop-blur-xl">
        <div className="mx-auto flex h-[76px] max-w-7xl items-center justify-between px-6 lg:px-10">
          <a href="#home" className="text-xl font-bold tracking-tight">
            Mehmood<span className="text-white/40">.</span>
          </a>

          <nav className="hidden items-center gap-9 md:flex">
            {navLinks.map(([label, href]) => (
              <a
                key={label}
                href={href}
                className="text-sm text-white/55 transition hover:text-white"
              >
                {label}
              </a>
            ))}
          </nav>

          <a
            href="#contact"
            className="hidden items-center gap-2 rounded-full border border-white/20 px-5 py-2.5 text-sm transition hover:bg-white hover:text-black md:flex"
          >
            Let's talk <ArrowUpRight size={15} />
          </a>

          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="rounded-lg border border-white/10 p-2 md:hidden"
            aria-label="Toggle navigation"
          >
            {menuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>

        {menuOpen && (
          <nav className="border-t border-white/10 bg-[#0b0b0d] px-6 py-5 md:hidden">
            {navLinks.map(([label, href]) => (
              <a
                key={label}
                href={href}
                onClick={() => setMenuOpen(false)}
                className="block border-b border-white/[0.06] py-4 text-sm text-white/70"
              >
                {label}
              </a>
            ))}
          </nav>
        )}
      </header>

      {/* HERO */}
      <section
        id="home"
        className="relative flex min-h-[780px] items-center pt-28 lg:min-h-[850px]"
      >
        <div className="pointer-events-none absolute left-1/2 top-20 h-[550px] w-[550px] -translate-x-1/2 rounded-full bg-blue-500/[0.07] blur-[140px]" />

        <div className="relative mx-auto grid w-full max-w-7xl items-center gap-16 px-6 py-24 lg:grid-cols-[1.15fr_0.85fr] lg:px-10">
          <motion.div
            initial="hidden"
            animate="visible"
            variants={fadeUp}
            transition={{ duration: 0.7 }}
          >
            <div className="mb-8 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-4 py-2 text-xs text-white/65">
              <span className="h-2 w-2 rounded-full bg-emerald-400" />
              Full-Stack Web Developer
            </div>

            <p className="mb-5 text-sm tracking-[0.25em] text-white/40">
              HELLO, I'M MEHMOOD UL HAQ
            </p>

            <h1 className="max-w-3xl text-5xl font-semibold leading-[1.12] tracking-[-0.055em] sm:text-6xl lg:text-[76px]">
              I build digital
              <span className="block text-white/40">experiences</span>
              that work.
            </h1>

            <p className="mt-8 max-w-xl text-base leading-8 text-white/50 sm:text-lg">
              I develop modern web applications, SaaS platforms, and
              full-stack solutions — turning ideas into functional digital
              products.
            </p>

            <div className="mt-10 flex flex-wrap items-center gap-4">
              <a
                href="#projects"
                className="group flex items-center gap-3 rounded-full bg-white px-7 py-4 text-sm font-medium text-black transition hover:bg-white/85"
              >
                Explore my work
                <ArrowUpRight size={17} />
              </a>

              <a
                href="#contact"
                className="flex items-center gap-2 rounded-full border border-white/15 px-7 py-4 text-sm text-white/75 transition hover:border-white/40 hover:text-white"
              >
                Get in touch
              </a>
            </div>

            <div className="mt-16 flex flex-wrap gap-x-8 gap-y-4 border-t border-white/10 pt-7 text-sm text-white/40">
              <span className="flex items-center gap-2">
                <Code2 size={16} /> Frontend & Backend
              </span>
              <span className="flex items-center gap-2">
                <Database size={16} /> Database Integration
              </span>
              <span className="flex items-center gap-2">
                <Globe size={16} /> Web Applications
              </span>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.92 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative mx-auto w-full max-w-[470px]"
          >
            <div className="absolute -inset-8 rounded-full bg-gradient-to-br from-blue-500/10 via-purple-500/10 to-transparent blur-3xl" />

            <div className="relative overflow-hidden rounded-3xl border border-white/10 bg-[#121216] p-5 shadow-2xl shadow-black/40">
              <div className="flex items-center justify-between border-b border-white/10 pb-5">
                <div className="flex gap-2">
                  <span className="h-2.5 w-2.5 rounded-full bg-red-400/70" />
                  <span className="h-2.5 w-2.5 rounded-full bg-yellow-400/70" />
                  <span className="h-2.5 w-2.5 rounded-full bg-green-400/70" />
                </div>
                <span className="text-xs text-white/35">developer.ts</span>
                <Terminal size={15} className="text-white/35" />
              </div>

              <div className="space-y-5 py-8 font-mono text-sm leading-7">
                <div>
                  <p className="text-purple-300">const developer = {"{"}</p>
                  <p className="pl-6 text-white/65">
                    name: <span className="text-green-300">"Mehmood"</span>,
                  </p>
                  <p className="pl-6 text-white/65">
                    role: <span className="text-green-300">"Full-Stack Developer"</span>,
                  </p>
                  <p className="pl-6 text-white/65">
                    focus: <span className="text-green-300">"Web Applications"</span>,
                  </p>
                  <p className="pl-6 text-white/65">
                    mindset: <span className="text-green-300">"Build & Improve"</span>
                  </p>
                  <p className="text-purple-300">{"};"}</p>
                </div>

                <div className="rounded-xl border border-white/[0.07] bg-black/30 p-4">
                  <p className="mb-3 text-xs text-white/35">// Current toolkit</p>
                  <div className="flex flex-wrap gap-2">
                    {["React", "Next.js", "TypeScript", "Node.js", "PostgreSQL", "Supabase"].map((item) => (
                      <span
                        key={item}
                        className="rounded-md border border-white/10 bg-white/[0.04] px-2.5 py-1 text-xs text-white/65"
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                </div>

                <p className="text-white/35">
                  <span className="text-emerald-300">➜</span> Ready to build something useful.
                  <span className="ml-1 animate-pulse">_</span>
                </p>
              </div>
            </div>

            <div className="absolute -bottom-7 -left-8 hidden rounded-2xl border border-white/10 bg-[#17171b] p-4 shadow-xl sm:block">
              <div className="flex items-center gap-3">
                <div className="rounded-xl bg-emerald-400/10 p-3 text-emerald-300">
                  <Sparkles size={20} />
                </div>
                <div>
                  <p className="text-sm font-medium">Ideas into products</p>
                  <p className="mt-1 text-xs text-white/40">Design. Develop. Deploy.</p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        <a
          href="#about"
          className="absolute bottom-8 left-1/2 hidden -translate-x-1/2 items-center gap-2 text-xs text-white/35 transition hover:text-white/70 sm:flex"
        >
          Scroll to explore <ArrowDown size={14} />
        </a>
      </section>

      {/* ABOUT */}
      <section id="about" className="border-t border-white/[0.07] py-28">
        <div className="mx-auto grid max-w-7xl gap-14 px-6 lg:grid-cols-[0.7fr_1.3fr] lg:px-10">
          <div>
            <p className="mb-4 text-xs tracking-[0.25em] text-white/35">01 / ABOUT ME</p>
            <h2 className="text-4xl font-semibold tracking-tight sm:text-5xl">
              Beyond just
              <span className="block text-white/35">writing code.</span>
            </h2>
          </div>

          <div>
            <p className="text-xl leading-9 text-white/75 sm:text-2xl">
              I'm a web developer focused on building practical, modern, and
              user-friendly digital products.
            </p>
            <p className="mt-7 max-w-2xl leading-8 text-white/45">
              My work covers the complete development process — from building
              responsive interfaces to connecting databases, implementing
              application logic, integrating APIs, and deploying projects.
              I enjoy solving problems and turning complex ideas into
              applications people can actually use.
            </p>

            <div className="mt-10 grid gap-5 border-t border-white/10 pt-8 sm:grid-cols-2">
              <div>
                <p className="text-sm text-white/35">Education</p>
                <p className="mt-2 font-medium">BS Information Technology</p>
                <p className="mt-1 text-sm text-white/40">2021 – 2026</p>
              </div>
              <div>
                <p className="text-sm text-white/35">Primary focus</p>
                <p className="mt-2 font-medium">Full-Stack Web Development</p>
                <p className="mt-1 text-sm text-white/40">Frontend, backend & databases</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* PROJECTS */}
      <section id="projects" className="border-t border-white/[0.07] py-28">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <div className="mb-16 flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
            <div>
              <p className="mb-4 text-xs tracking-[0.25em] text-white/35">02 / SELECTED WORK</p>
              <h2 className="text-4xl font-semibold tracking-tight sm:text-5xl">
                Projects I've built<span className="text-white/35">.</span>
              </h2>
              <p className="mt-5 max-w-lg text-white/45">
                A selection of web applications and digital products I've
                developed using different technologies.
              </p>
            </div>
            <a
              href="https://github.com/mehmoodulhaqq"
              target="_blank"
              rel="noreferrer"
              className="flex w-fit items-center gap-2 text-sm text-white/60 transition hover:text-white"
            >
              <Github size={17} /> GitHub profile <ArrowUpRight size={15} />
            </a>
          </div>

          <div className="grid gap-6 md:grid-cols-2">
            {projects.map((project, index) => (
              <motion.article
                key={project.number}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.5, delay: (index % 2) * 0.1 }}
                className="group overflow-hidden rounded-2xl border border-white/10 bg-[#111114] transition hover:border-white/25"
              >
                <div className={`relative flex h-56 items-center justify-center overflow-hidden bg-gradient-to-br ${project.image}`}>
                  <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(255,255,255,0.08),transparent_65%)]" />
                  <div className="relative flex h-24 w-24 items-center justify-center rounded-3xl border border-white/15 bg-black/20 shadow-2xl backdrop-blur-md transition duration-500 group-hover:scale-110">
                    <Code2 size={40} strokeWidth={1.2} className="text-white/80" />
                  </div>
                  <span className="absolute left-6 top-6 text-xs tracking-widest text-white/55">
                    PROJECT {project.number}
                  </span>
                  <span className="absolute bottom-6 right-6 rounded-full border border-white/15 bg-black/20 px-3 py-1.5 text-[10px] tracking-widest text-white/65 backdrop-blur">
                    {project.category}
                  </span>
                </div>

                <div className="p-7">
                  <div className="flex items-start justify-between gap-4">
                    <h3 className="text-2xl font-semibold tracking-tight">
                      {project.name}
                    </h3>
                    <a
                      href={project.live}
                      target="_blank"
                      rel="noreferrer"
                      aria-label={`Visit ${project.name}`}
                      className="rounded-full border border-white/15 p-2.5 text-white/60 transition hover:bg-white hover:text-black"
                    >
                      <ArrowUpRight size={18} />
                    </a>
                  </div>

                  <p className="mt-4 min-h-[72px] text-sm leading-7 text-white/45">
                    {project.description}
                  </p>

                  <div className="mt-6 flex flex-wrap gap-2">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-full border border-white/10 px-3 py-1.5 text-xs text-white/50"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  <div className="mt-7 flex items-center gap-5 border-t border-white/[0.07] pt-5">
                    <a
                      href={project.live}
                      target="_blank"
                      rel="noreferrer"
                      className="flex items-center gap-2 text-xs text-white/65 transition hover:text-white"
                    >
                      Live project <ExternalLink size={13} />
                    </a>
                    {project.github && (
                      <a
                        href={project.github}
                        target="_blank"
                        rel="noreferrer"
                        className="flex items-center gap-2 text-xs text-white/65 transition hover:text-white"
                      >
                        Source code <Github size={13} />
                      </a>
                    )}
                  </div>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      {/* SKILLS */}
      <section id="skills" className="border-t border-white/[0.07] py-28">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <div className="mb-16">
            <p className="mb-4 text-xs tracking-[0.25em] text-white/35">03 / TECHNOLOGIES</p>
            <h2 className="text-4xl font-semibold tracking-tight sm:text-5xl">
              My technical toolkit<span className="text-white/35">.</span>
            </h2>
            <p className="mt-5 max-w-xl leading-7 text-white/45">
              The technologies and tools I use to build and deliver web applications.
            </p>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            {skillGroups.map((group) => {
              const Icon = group.icon;
              return (
                <div
                  key={group.title}
                  className="rounded-2xl border border-white/10 bg-[#111114] p-7 transition hover:border-white/25"
                >
                  <div className="mb-6 flex items-center gap-4">
                    <div className="rounded-xl border border-white/10 bg-white/[0.04] p-3">
                      <Icon size={22} className="text-white/70" />
                    </div>
                    <div>
                      <h3 className="font-semibold">{group.title}</h3>
                      <p className="mt-1 text-xs text-white/40">{group.description}</p>
                    </div>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {group.skills.map((skill) => (
                      <span
                        key={skill}
                        className="rounded-lg border border-white/[0.08] bg-white/[0.03] px-3 py-2 text-xs text-white/65"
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

      {/* SERVICES */}
      <section id="services" className="border-t border-white/[0.07] py-28">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <div className="mb-16">
            <p className="mb-4 text-xs tracking-[0.25em] text-white/35">04 / WHAT I DO</p>
            <h2 className="text-4xl font-semibold tracking-tight sm:text-5xl">
              How I can help<span className="text-white/35">.</span>
            </h2>
            <p className="mt-5 max-w-xl leading-7 text-white/45">
              From individual features to complete applications, I can help
              bring your next web project to life.
            </p>
          </div>

          <div className="divide-y divide-white/10 border-y border-white/10">
            {services.map((service) => {
              const Icon = service.icon;
              return (
                <div
                  key={service.number}
                  className="group grid gap-5 py-8 transition sm:grid-cols-[70px_1fr_1.1fr_40px] sm:items-center"
                >
                  <span className="text-sm text-white/30">{service.number}</span>
                  <div className="flex items-center gap-4">
                    <Icon size={21} className="text-white/45" />
                    <h3 className="text-xl font-medium transition group-hover:text-white/65">
                      {service.title}
                    </h3>
                  </div>
                  <p className="text-sm leading-7 text-white/40">
                    {service.description}
                  </p>
                  <ArrowUpRight
                    size={20}
                    className="hidden text-white/25 transition group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-white sm:block"
                  />
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* CONTACT */}
      <section id="contact" className="relative border-t border-white/[0.07] py-32">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(59,130,246,0.08),transparent_65%)]" />

        <div className="relative mx-auto max-w-4xl px-6 text-center">
          <p className="mb-6 text-xs tracking-[0.25em] text-white/35">05 / GET IN TOUCH</p>

          <h2 className="text-5xl font-semibold leading-tight tracking-[-0.05em] sm:text-7xl">
            Have an idea?
            <span className="block text-white/35">Let's build it.</span>
          </h2>

          <p className="mx-auto mt-8 max-w-xl leading-8 text-white/45">
            Looking for someone to develop your next web application,
            SaaS product, or website? I'd love to hear what you're working on.
          </p>

          <a
            href="https://github.com/mehmoodulhaqq"
            target="_blank"
            rel="noreferrer"
            className="mx-auto mt-10 flex w-fit items-center gap-3 rounded-full bg-white px-8 py-4 text-sm font-medium text-black transition hover:bg-white/85"
          >
            Connect with me <ArrowUpRight size={17} />
          </a>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="border-t border-white/[0.07]">
        <div className="mx-auto flex max-w-7xl flex-col gap-5 px-6 py-8 text-sm text-white/35 sm:flex-row sm:items-center sm:justify-between lg:px-10">
          <a href="#home" className="text-lg font-semibold text-white/80">
            Mehmood<span className="text-white/35">.</span>
          </a>

          <p>Designed & developed by Mehmood Ul Haq.</p>

          <div className="flex items-center gap-5">
            <a
              href="https://github.com/mehmoodulhaqq"
              target="_blank"
              rel="noreferrer"
              className="transition hover:text-white"
            >
              <Github size={18} />
            </a>
            <a href="#home" className="transition hover:text-white">
              Back to top ↑
            </a>
          </div>
        </div>
      </footer>
    </main>
  );
}
