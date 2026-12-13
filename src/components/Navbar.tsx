
"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { ArrowUpRight, Menu, X } from "lucide-react";

const navigation = [
  { name: "Home", href: "/" },
  { name: "Projects", href: "/projects" },
  { name: "About", href: "/about" },
  { name: "Services", href: "/services" },
  { name: "Contact", href: "/contact" },
];

export default function Navbar() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);

  const isActive = (href: string) => {
    if (href === "/") return pathname === "/";
    return pathname === href || pathname.startsWith(`${href}/`);
  };

  return (
    <header className="sticky top-0 z-50 w-full border-b border-[#202124]/10 bg-[#F1F3F4]/95 backdrop-blur-xl">
      <nav className="mx-auto flex h-[66px] max-w-[1440px] items-center justify-between gap-3 px-4 sm:h-[76px] sm:gap-4 sm:px-8 lg:gap-6 lg:px-12">

        {/* Brand */}
        <Link
          href="/"
          onClick={() => setMenuOpen(false)}
          className="group flex shrink-0 items-center gap-2 sm:gap-2.5"
        >
          <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#4285F4] font-heading text-lg font-bold text-white shadow-sm transition-transform duration-300 group-hover:-rotate-6 sm:h-10 sm:w-10 sm:text-xl">
            M.
          </span>

          <span className="font-heading text-base font-bold tracking-tight text-[#202124] sm:text-lg">
            Mehmood<span className="text-[#4285F4]">.</span>
          </span>
        </Link>

        {/* Desktop Navigation */}
        <div className="hidden flex-1 items-center justify-center gap-1 xl:flex">
          {navigation.map((item) => {
            const active = isActive(item.href);

            return (
              <Link
                key={item.name}
                href={item.href}
                className={`whitespace-nowrap rounded-full px-3.5 py-2.5 text-sm font-semibold transition-all duration-200 ${
                  active
                    ? "bg-[#4285F4]/10 text-[#3367D6]"
                    : "text-[#5F6368] hover:bg-white hover:text-[#202124]"
                }`}
              >
                {item.name}
              </Link>
            );
          })}
        </div>

        {/* Desktop CTA */}
        <Link
          href="/contact"
          className="group hidden min-w-[142px] shrink-0 items-center justify-center gap-2 whitespace-nowrap rounded-full bg-[#202124] px-6 py-3.5 text-sm font-bold !text-white shadow-md shadow-[#202124]/10 transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#4285F4] hover:shadow-lg hover:shadow-[#4285F4]/25 xl:inline-flex"
        >
          <span className="!text-white">Let&apos;s Talk</span>

          <ArrowUpRight
            size={17}
            className="shrink-0 !text-white transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
          />
        </Link>

        {/* Mobile Menu Toggle */}
        <button
          type="button"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={menuOpen}
          className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-white text-[#202124] shadow-sm transition-colors hover:bg-[#4285F4]/10 sm:h-11 sm:w-11 xl:hidden"
        >
          {menuOpen ? <X size={21} /> : <Menu size={21} />}
        </button>
      </nav>

      {/* Mobile Navigation */}
      <div
        className={`overflow-hidden border-t border-[#202124]/10 bg-[#F1F3F4] transition-all duration-300 xl:hidden ${
          menuOpen
            ? "max-h-[400px] opacity-100"
            : "max-h-0 border-transparent opacity-0"
        }`}
      >
        <div className="mx-auto flex max-w-[1440px] flex-col gap-1 px-4 py-3 sm:px-8 sm:py-4">
          {navigation.map((item) => {
            const active = isActive(item.href);

            return (
              <Link
                key={item.name}
                href={item.href}
                onClick={() => setMenuOpen(false)}
                className={`rounded-xl px-4 py-2.5 text-sm font-semibold transition-colors sm:py-3 ${
                  active
                    ? "bg-[#4285F4]/10 text-[#3367D6]"
                    : "text-[#5F6368] hover:bg-white hover:text-[#202124]"
                }`}
              >
                {item.name}
              </Link>
            );
          })}

          {/* Mobile CTA */}
          <Link
            href="/contact"
            onClick={() => setMenuOpen(false)}
            className="group mt-1 flex items-center justify-center gap-2 rounded-xl bg-[#4285F4] px-5 py-3 text-sm font-bold !text-white shadow-md shadow-[#4285F4]/20 transition-all duration-200 hover:bg-[#3367D6] active:scale-[0.98] sm:mt-2 sm:py-3.5"
          >
            <span className="!text-white">Let&apos;s Talk</span>

            <ArrowUpRight
              size={17}
              className="!text-white transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
            />
          </Link>
        </div>
      </div>
    </header>
  );
}
