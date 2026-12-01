import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { CASES, SERVICES } from "@/data/studio";

export default function HomePage() {
  return (
    <>
      {/* Exact The7 Elementor Creative Light Luminous Orb & 3D Spheres Hero */}
      <section className="relative flex min-h-[82vh] items-center justify-center overflow-hidden bg-[#F3F7FF] px-4 py-24 text-center">
        {/* Luminous Pastel Ambient Glow Orbs */}
        <div className="pointer-events-none absolute top-1/2 left-[42%] h-[420px] w-[420px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#60A5FA]/40 blur-[95px]" />
        <div className="pointer-events-none absolute top-[62%] left-[58%] h-[320px] w-[320px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#67E8F9]/40 blur-[85px]" />

        {/* Floating Matte 3D White Spheres (matching 7creative reference) */}
        <div className="sphere-3d pointer-events-none absolute top-16 left-[12%] h-28 w-28 rounded-full sm:h-36 sm:w-36" />
        <div className="sphere-3d pointer-events-none absolute bottom-16 left-[22%] h-14 w-14 rounded-full" />
        <div className="sphere-3d pointer-events-none absolute top-[40%] right-[8%] h-32 w-32 rounded-full sm:h-44 sm:w-44" />
        <div className="sphere-3d pointer-events-none absolute bottom-10 right-[32%] h-20 w-20 rounded-full" />

        <div className="relative z-10 mx-auto max-w-4xl">
          <span className="inline-block rounded-full bg-white/85 px-4 py-1.5 text-xs font-semibold text-[#0066FF] shadow-xs backdrop-blur-xs">
            Websites • Branding • Digital Marketing
          </span>
          <h1 className="mt-6 font-brutal text-3xl leading-[1.08] font-extrabold tracking-tight text-[#0F172A] sm:text-5xl lg:text-7xl">
            We build <span className="text-[#0066FF]">digital</span> experiences
          </h1>
          <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-slate-600 sm:text-lg">
            The last digital agency you&apos;ll ever need — combining brand
            strategy, flagship Next.js engineering, and measurable growth.
          </p>
          <div className="mt-9 flex flex-wrap justify-center gap-4">
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 rounded-full bg-[#0066FF] px-8 py-4 text-sm font-semibold text-white shadow-lg shadow-blue-500/25 transition hover:bg-[#0052CC]"
            >
              Book a consultation <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              href="/work"
              className="inline-flex items-center gap-2 rounded-full border border-slate-300 bg-white/80 px-8 py-4 text-sm font-semibold text-[#0F172A] backdrop-blur-xs transition hover:border-[#0066FF] hover:text-[#0066FF]"
            >
              View Showcase
            </Link>
          </div>
        </div>
      </section>

      {/* Selected Showcase Grid */}
      <section className="bg-white py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex items-end justify-between">
            <div>
              <span className="text-xs font-bold uppercase tracking-widest text-[#0066FF]">
                Selected Showcase
              </span>
              <h2 className="mt-1 font-brutal text-3xl font-extrabold text-[#0F172A] sm:text-4xl">
                Recent Client Work
              </h2>
            </div>
            <Link href="/work" className="text-sm font-semibold text-[#0066FF] hover:underline">
              All Projects →
            </Link>
          </div>

          <div className="mt-12 grid gap-8 md:grid-cols-2">
            {CASES.map((c) => (
              <Link
                key={c.slug}
                href={`/work/${c.slug}`}
                className="group overflow-hidden rounded-3xl border border-slate-200/80 bg-[#F8FAFF] transition hover:-translate-y-1 hover:shadow-xl"
              >
                <div className="relative h-72 overflow-hidden">
                  <img
                    src={c.image}
                    alt={c.title}
                    className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
                  />
                  <span className="absolute top-4 left-4 rounded-full bg-white/95 px-3.5 py-1 text-xs font-semibold text-[#0066FF]">
                    {c.discipline}
                  </span>
                </div>
                <div className="p-7">
                  <div className="flex items-center justify-between text-xs text-slate-500">
                    <span>{c.client}</span>
                    <span className="font-semibold text-[#0066FF]">{c.impact}</span>
                  </div>
                  <h3 className="mt-2 font-brutal text-2xl font-bold text-[#0F172A] group-hover:text-[#0066FF]">
                    {c.title}
                  </h3>
                  <p className="mt-2 text-sm text-slate-600">{c.summary}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Our Expertise */}
      <section className="bg-[#F3F7FF] py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="font-brutal text-3xl font-extrabold text-[#0F172A] sm:text-4xl">
            Our Expertise
          </h2>
          <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {SERVICES.map((s) => (
              <div key={s.num} className="rounded-2xl border border-blue-100 bg-white p-6 shadow-xs">
                <span className="font-code text-xs font-bold text-[#0066FF]">
                  {s.num}
                </span>
                <h3 className="mt-3 font-brutal text-xl font-bold text-[#0F172A]">
                  {s.name}
                </h3>
                <p className="mt-2 text-sm text-slate-600">{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
