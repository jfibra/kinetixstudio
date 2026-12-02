import type { Metadata } from "next";
import Link from "next/link";
import { SERVICES } from "@/data/studio";

export const metadata: Metadata = {
  title: "Services",
};

export default function ServicesPage() {
  return (
    <div className="bg-[#EFF4FD] py-16 lg:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <span className="text-xs font-semibold uppercase tracking-widest text-[#0068FF]">
            Our Expertise
          </span>
          <h1 className="mt-2 text-4xl font-bold text-[#001A40] sm:text-5xl">
            Studio Capabilities
          </h1>
        </div>
        <div className="mt-12 grid gap-6 md:grid-cols-2">
          {SERVICES.map((s) => (
            <div
              key={s.num}
              className="rounded-2xl border border-[#001A40]/8 bg-white p-8 shadow-xs transition hover:shadow-lg"
            >
              <div className="text-xs font-semibold text-[#0068FF]">{s.num}</div>
              <h2 className="mt-3 text-2xl font-semibold text-[#001A40]">
                {s.name}
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[#001A40]/70">
                {s.desc}
              </p>
            </div>
          ))}
        </div>
        <div className="mt-12 text-center">
          <Link
            href="/contact"
            className="inline-block rounded-full bg-[#0068FF] px-8 py-3.5 text-xs font-semibold text-white shadow-md shadow-blue-500/20 transition hover:bg-[#0052CC]"
          >
            Estimate Your Project →
          </Link>
        </div>
      </div>
    </div>
  );
}
