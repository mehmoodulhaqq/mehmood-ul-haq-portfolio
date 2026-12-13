
import Link from "next/link";
import {
  ArrowUp,
  Mail,
  BriefcaseBusiness,
} from "lucide-react";

const navigation = [
  { name: "Home", href: "/" },
  { name: "Projects", href: "/projects" },
  { name: "About", href: "/about" },
  { name: "Services", href: "/services" },
  { name: "Contact", href: "/contact" },
];

const technologies = [
  "Next.js",
  "React",
  "TypeScript",
  "Node.js",
  "Express",
  "PostgreSQL",
  "MongoDB",
  "Supabase",
  "Firebase",
  "AI Integration",
];

export default function Footer() {
  return (
    <footer
      id="top"
      className="relative overflow-hidden bg-[#202124] text-white"
    >
      {/* Decorative accents */}
      <div className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-[#4285F4]/20 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-32 left-1/4 h-72 w-72 rounded-full bg-[#34A853]/10 blur-3xl" />

      <div className="relative mx-auto max-w-[1440px] px-4 sm:px-8 lg:px-12">

        {/* Footer information */}
        <div className="grid grid-cols-2 gap-x-6 gap-y-8 py-9 sm:gap-12 sm:py-14 md:grid-cols-2 lg:grid-cols-[1.5fr_0.8fr_1fr] lg:gap-16 lg:py-16">

          {/* Brand */}
          <div className="col-span-1 flex flex-col items-start gap-3 sm:gap-5 lg:col-span-1">

            <Link href="/" className="inline-flex items-center gap-2">
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#4285F4] font-heading text-lg font-bold text-white sm:h-11 sm:w-11 sm:text-xl">
                M.
              </span>

              <span className="font-heading text-base font-bold sm:text-xl">
                Mehmood<span className="text-[#4285F4]">.</span>
              </span>
            </Link>

            <p className="max-w-xs text-[11px] leading-5 text-white/55 sm:text-sm sm:leading-7">
              Full-Stack Web Developer building modern, functional and thoughtful digital experiences through clean code and purposeful design.
            </p>

            {/* Social Links */}
            <div className="flex items-center gap-2">

              <a
                href="https://github.com/mehmoodulhaqq"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub profile"
                className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-white/15 text-white/70 transition-all hover:border-[#4285F4] hover:bg-[#4285F4] hover:text-white sm:h-11 sm:w-11"
              >
                <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor" aria-hidden="true">
                  <path d="M12 .9a11.1 11.1 0 0 0-3.51 21.63c.56.1.76-.24.76-.54v-2.1c-3.1.68-3.76-1.32-3.76-1.32-.51-1.3-1.24-1.65-1.24-1.65-1.02-.7.08-.69.08-.69 1.13.08 1.72 1.16 1.72 1.16 1 .1.76 2.18 3.27 1.66.1-.73.4-1.23.72-1.51-2.47-.28-5.07-1.24-5.07-5.5 0-1.22.44-2.22 1.16-3-.12-.28-.5-1.42.11-2.96 0 0 .95-.3 3.05 1.15a10.6 10.6 0 0 1 5.56 0c2.1-1.45 3.05-1.15 3.05-1.15.61 1.54.23 2.68.11 2.96.72.78 1.16 1.78 1.16 3 0 4.27-2.61 5.21-5.09 5.49.4.35.76 1.03.76 2.08v3.08c0 .3.2.65.77.54A11.1 11.1 0 0 0 12 .9Z" />
                </svg>
              </a>

              <a
                href="https://www.fiverr.com/sellers/mehmoodulhaq22"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Fiverr profile"
                className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-white/15 text-white/70 transition-all hover:border-[#34A853] hover:bg-[#34A853] hover:text-white sm:h-11 sm:w-11"
              >
                <BriefcaseBusiness size={17} />
              </a>

              <a
                href="mailto:eli4707273@gmail.com"
                aria-label="Email me"
                className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-white/15 text-white/70 transition-all hover:border-[#EA4335] hover:bg-[#EA4335] hover:text-white sm:h-11 sm:w-11"
              >
                <Mail size={17} />
              </a>
            </div>
          </div>

          {/* Navigation */}
          <div className="col-span-1 flex flex-col items-start lg:col-span-1 lg:pl-6">
            <h3 className="font-heading text-xs font-bold uppercase tracking-[0.16em] text-white sm:text-sm">
              Explore
            </h3>

            <ul className="mt-4 flex flex-col gap-2.5 sm:mt-6 sm:gap-4">
              {navigation.map((item) => (
                <li key={item.name}>
                  <Link
                    href={item.href}
                    className="text-xs text-white/55 transition-colors hover:text-[#8AB4F8] sm:text-sm"
                  >
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Technologies */}
          <div className="col-span-2 flex flex-col items-start lg:col-span-1">
            <h3 className="font-heading text-xs font-bold uppercase tracking-[0.16em] text-white sm:text-sm">
              Technologies
            </h3>

            <div className="mt-3 flex flex-wrap gap-1.5 sm:mt-6 sm:gap-2">
              {technologies.map((technology) => (
                <span
                  key={technology}
                  className="rounded-full border border-white/10 bg-white/5 px-2.5 py-1.5 text-[10px] font-medium text-white/65 transition-colors hover:border-[#4285F4]/50 hover:text-[#8AB4F8] sm:px-3 sm:py-2 sm:text-xs"
                >
                  {technology}
                </span>
              ))}
            </div>
          </div>

        </div>

        {/* Bottom bar */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-white/10 py-4 sm:py-6">

          <p className="text-[10px] text-white/45 sm:text-xs">
            © 2026 Mehmood Ul Haq. All rights reserved.
          </p>

          <Link
            href="#top"
            className="group inline-flex items-center gap-2 text-[10px] font-semibold text-white/65 transition-colors hover:text-[#8AB4F8] sm:text-xs"
          >
            Back to top
            <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-white/15 transition-all group-hover:border-[#4285F4] group-hover:bg-[#4285F4] group-hover:text-white">
              <ArrowUp size={13} />
            </span>
          </Link>

        </div>

      </div>
    </footer>
  );
}
