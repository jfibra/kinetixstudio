"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";

const NAV = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Services", href: "/services" },
  { label: "Showcase", href: "/work" },
  { label: "Contact", href: "/contact" },
];

export function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-[#001A40]/8 bg-[#EFF4FD]/92 backdrop-blur-md">
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link href="/" className="text-2xl font-bold tracking-tight">
          <span className="text-[#0068FF]">7</span>
          <span className="wordmark-outline">kinetix</span>
        </Link>

        <nav className="hidden h-full items-center gap-8 md:flex">
          {NAV.map((n) => {
            const active = pathname === n.href;
            return (
              <Link
                key={n.href}
                href={n.href}
                className={`relative flex h-full items-center text-[15px] font-medium transition ${
                  active
                    ? "text-[#0068FF]"
                    : "text-[#001A40] hover:text-[#0068FF]"
                }`}
              >
                {active && (
                  <span className="absolute top-0 right-0 left-0 h-[3px] bg-[#0068FF]" />
                )}
                {n.label}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-3">
          <Link
            href="/contact"
            className="hidden rounded-full bg-[#0068FF] px-6 py-3 text-[14px] leading-none font-medium text-[#EFF4FD] transition hover:bg-[#0052CC] sm:inline-block"
          >
            Book a consultation
          </Link>
          <button
            type="button"
            onClick={() => setOpen((o) => !o)}
            aria-label="Toggle menu"
            className="rounded-lg border border-[#001A40]/15 p-2 text-[#001A40] md:hidden"
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {open && (
        <div className="border-t border-[#001A40]/10 bg-[#EFF4FD] px-6 py-5 md:hidden">
          <nav className="flex flex-col space-y-3">
            {NAV.map((n) => (
              <Link
                key={n.href}
                href={n.href}
                onClick={() => setOpen(false)}
                className="text-sm font-medium text-[#001A40]"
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
