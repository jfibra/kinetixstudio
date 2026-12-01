"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";

const NAV = [
  { label: "Home", href: "/" },
  { label: "Showcase", href: "/work" },
  { label: "Services", href: "/services" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
];

export function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-blue-100/80 bg-[#F3F7FF]/90 backdrop-blur-md">
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Exact 7creative Blue + Outline Wordmark */}
        <Link href="/" className="text-2xl font-extrabold tracking-tight">
          <span className="text-[#0066FF]">7</span>
          <span className="wordmark-outline">kinetix</span>
        </Link>

        {/* Centered Clean Nav with Top Electric-Blue Active Bar */}
        <nav className="hidden h-full items-center gap-8 md:flex">
          {NAV.map((n) => {
            const active = pathname === n.href;
            return (
              <Link
                key={n.href}
                href={n.href}
                className={`relative flex h-full items-center text-sm font-semibold transition ${
                  active
                    ? "text-[#0066FF]"
                    : "text-[#0F172A] hover:text-[#0066FF]"
                }`}
              >
                {active && (
                  <span className="absolute top-0 right-0 left-0 h-[3px] bg-[#0066FF]" />
                )}
                {n.label}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-3">
          <Link
            href="/contact"
            className="hidden rounded-full bg-[#0066FF] px-6 py-2.5 text-xs font-semibold text-white shadow-md shadow-blue-500/20 transition hover:bg-[#0052CC] sm:inline-block"
          >
            Book a consultation
          </Link>
          <button
            type="button"
            onClick={() => setOpen((o) => !o)}
            aria-label="Toggle menu"
            className="rounded-lg border border-blue-200 p-2 text-[#0F172A] md:hidden"
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {open && (
        <div className="border-t border-blue-100 bg-white px-6 py-5 md:hidden">
          <nav className="flex flex-col space-y-3">
            {NAV.map((n) => (
              <Link
                key={n.href}
                href={n.href}
                onClick={() => setOpen(false)}
                className="text-sm font-semibold text-[#0F172A]"
              >
                {n.label}
              </Link>
            ))}
          </nav>
        </div>
      )}
    </header>
  );
}
