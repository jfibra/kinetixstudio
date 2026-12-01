import type { Metadata } from "next";
import Link from "next/link";
import { SERVICES } from "@/data/studio";

export const metadata: Metadata = {
  title: "Services",
};

export default function ServicesPage() {
  return (
    <div className="py-16 lg:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <h1 className="font-brutal text-5xl font-extrabold uppercase sm:text-6xl">
          Studio Capabilities
        </h1>
        <div className="mt-12 grid gap-6 md:grid-cols-2">
          {SERVICES.map((s) => (
            <div key={s.num} className="border border-[#0D0D0D] bg-white p-8">
              <div className="font-code text-sm font-bold text-[#FF3D00]">
                [{s.num}]
              </div>
              <h2 className="mt-3 font-brutal text-2xl font-bold uppercase">
                {s.name}
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-neutral-700">
                {s.desc}
              </p>
            </div>
          ))}
        </div>
        <div className="mt-10">
          <Link
            href="/contact"
            className="inline-block bg-[#0D0D0D] px-7 py-4 font-code text-xs font-semibold uppercase tracking-widest text-[#F4F3EE] hover:bg-[#FF3D00]"
          >
            Estimate Your Project →
          </Link>
        </div>
      </div>
    </div>
  );
}
