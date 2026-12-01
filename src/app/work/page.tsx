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
    <div className="py-16 lg:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <h1 className="font-brutal text-5xl font-extrabold uppercase sm:text-6xl">
          Selected Work
        </h1>
        <div className="mt-6 flex flex-wrap gap-2">
          {DISC.map((d) => (
            <button
              key={d}
              type="button"
              onClick={() => setFilter(d)}
              className={`border border-[#0D0D0D] px-4 py-2 font-code text-xs font-semibold uppercase tracking-widest transition ${
                filter === d
                  ? "bg-[#0D0D0D] text-[#F4F3EE]"
                  : "bg-white text-[#0D0D0D] hover:bg-[#FF3D00] hover:text-white"
              }`}
            >
              {d}
            </button>
          ))}
        </div>

        <div className="mt-10 grid gap-8 md:grid-cols-2">
          {list.map((c) => (
            <Link
              key={c.slug}
              href={`/work/${c.slug}`}
              className="group border border-[#0D0D0D] bg-white transition hover:-translate-y-1 hover:shadow-[8px_8px_0_#0D0D0D]"
            >
              <div className="h-72 overflow-hidden border-b border-[#0D0D0D]">
                <img
                  src={c.image}
                  alt={c.title}
                  className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
                />
              </div>
              <div className="p-6">
                <div className="flex justify-between font-code text-xs">
                  <span>{c.client} • {c.year}</span>
                  <span className="font-bold text-[#FF3D00]">{c.impact}</span>
                </div>
                <h2 className="mt-2 font-brutal text-2xl font-bold uppercase">
                  {c.title}
                </h2>
                <p className="mt-2 text-sm text-neutral-600">{c.summary}</p>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
