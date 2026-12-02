"use client";

import React, { useState } from "react";
import Link from "next/link";
import { CASES, type CaseStudy } from "@/data/studio";

const DISC: Array<"All" | CaseStudy["discipline"]> = [
  "All",
  "Branding",
  "Web Platform",
  "Product",
  "Motion",
];

export default function WorkPage() {
  const [filter, setFilter] = useState<"All" | CaseStudy["discipline"]>("All");
  const list = CASES.filter((c) => filter === "All" || c.discipline === filter);

  return (
    <div className="bg-[#EFF4FD] py-16 lg:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <span className="text-xs font-semibold uppercase tracking-widest text-[#0068FF]">
            Portfolio Showcase
          </span>
          <h1 className="mt-2 text-4xl font-bold text-[#001A40] sm:text-5xl">
            Selected cases
          </h1>
          <div className="mt-8 flex flex-wrap justify-center gap-2.5">
            {DISC.map((d) => (
              <button
                key={d}
                type="button"
                onClick={() => setFilter(d)}
                className={`rounded-full px-5 py-2 text-xs font-semibold transition ${
                  filter === d
                    ? "bg-[#0068FF] text-white shadow-sm"
                    : "bg-white text-[#001A40]/75 hover:text-[#0068FF]"
                }`}
              >
                {d}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-12 grid gap-8 md:grid-cols-2">
          {list.map((c) => (
            <Link
              key={c.slug}
              href={`/work/${c.slug}`}
              className="group overflow-hidden rounded-2xl border border-[#001A40]/8 bg-white shadow-xs transition hover:-translate-y-1 hover:shadow-xl"
            >
              <div className="relative h-72 overflow-hidden">
                <img
                  src={c.image}
                  alt={c.title}
                  className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
                />
                <span className="absolute top-4 left-4 rounded-full bg-white/95 px-3.5 py-1 text-xs font-medium text-[#0068FF]">
                  {c.discipline}
                </span>
              </div>
              <div className="p-7">
                <div className="flex justify-between text-xs text-[#001A40]/60">
                  <span>{c.client} • {c.year}</span>
                  <span className="font-semibold text-[#0068FF]">{c.impact}</span>
                </div>
                <h2 className="mt-2 text-2xl font-semibold text-[#001A40] group-hover:text-[#0068FF]">
                  {c.title}
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-[#001A40]/70">{c.summary}</p>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
