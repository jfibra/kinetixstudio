import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "About",
};

export default function AboutPage() {
  return (
    <div className="bg-[#EFF4FD] py-16 lg:py-20">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <div className="rounded-2xl border border-[#001A40]/8 bg-white p-10 shadow-xs sm:p-14">
          <span className="text-xs font-semibold uppercase tracking-widest text-[#0068FF]">
            About 7kinetix
          </span>
          <h1 className="mt-3 text-4xl font-bold text-[#001A40] sm:text-5xl">
            Small Senior Teams. Zero Layers.
          </h1>
          <p className="mt-6 text-base leading-[1.8] text-[#001A40]/75">
            Operating across Zurich and Brooklyn, 7kinetix pairs principal brand
            designers directly with staff Next.js engineers so nothing gets lost
            between art direction and production code.
          </p>
          <div className="mt-10 grid gap-6 border-t border-[#001A40]/10 pt-8 sm:grid-cols-3">
            {[
              { v: "10+", l: "Years in digital design" },
              { v: "100+", l: "Shipped client platforms" },
              { v: "98%", l: "Long-term partner retention" },
            ].map((m) => (
              <div key={m.l}>
                <div className="text-3xl font-bold text-[#0068FF]">{m.v}</div>
                <div className="mt-1 text-xs text-[#001A40]/65">{m.l}</div>
              </div>
            ))}
          </div>
          <Link
            href="/contact"
            className="mt-9 inline-block rounded-full bg-[#0068FF] px-7 py-3 text-xs font-semibold text-white transition hover:bg-[#0052CC]"
          >
            Book a consultation
          </Link>
        </div>
      </div>
    </div>
  );
}
