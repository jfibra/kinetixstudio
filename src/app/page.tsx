import Link from "next/link";
import { History, Share2, FolderCheck, UserCheck, ArrowUpRight } from "lucide-react";
import { CASES, SERVICES } from "@/data/studio";

const PILLARS = [
  { icon: History, text: "10+ years of market experience" },
  { icon: Share2, text: "Unique technologies & modern approach" },
  { icon: FolderCheck, text: "100+ successful cases in portfolio" },
  { icon: UserCheck, text: "Customer satisfaction is our top priority" },
];

export default function HomePage() {
  return (
    <>
      {/* Exact The7 Elementor Creative Light Hero (Sora 700 Uppercase + Centered Logo + Orbs) */}
      <section className="relative flex min-h-[82vh] items-center justify-center overflow-hidden bg-[#EFF4FD] px-4 py-24 text-center">
        <div className="pointer-events-none absolute top-1/2 left-[43%] h-[460px] w-[460px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#60A5FA]/42 blur-[95px]" />
        <div className="pointer-events-none absolute top-[64%] left-[60%] h-[340px] w-[340px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#67E8F9]/42 blur-[85px]" />

        <div className="sphere-3d pointer-events-none absolute top-14 left-[13%] h-24 w-24 rounded-full sm:h-36 sm:w-36" />
        <div className="sphere-3d pointer-events-none absolute top-[54%] left-[22%] h-14 w-14 rounded-full" />
        <div className="sphere-3d pointer-events-none absolute top-[44%] right-[8%] h-28 w-28 rounded-full sm:h-44 sm:w-44" />
        <div className="sphere-3d pointer-events-none absolute bottom-10 right-[33%] h-20 w-20 rounded-full" />

        <div className="relative z-10 mx-auto max-w-4xl">
          <div className="text-3xl font-bold tracking-tight sm:text-4xl">
            <span className="text-[#0068FF]">7</span>
            <span className="wordmark-outline">kinetix</span>
          </div>

          <h1 className="mt-6 text-4xl leading-[1.12] font-bold tracking-tight uppercase text-[#001A40] sm:text-6xl lg:text-[72px]">
            WE BUILD DIGITAL
            <br />
            EXPERIENCES
          </h1>

          <div className="mt-7 flex flex-wrap items-center justify-center gap-3 text-xs font-semibold tracking-[0.22em] uppercase text-[#001A40] sm:text-sm">
            <span>WEBSITES</span>
            <span className="text-[#0068FF]">•</span>
            <span>BRANDING</span>
            <span className="text-[#0068FF]">•</span>
            <span>DIGITAL MARKETING</span>
          </div>
        </div>
      </section>

      {/* Section 2: "The last digital agency you'll ever need" + 4 Top-Bordered Pillars */}
      <section className="bg-[#EFF4FD] py-20 lg:py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-3xl text-center">
            <h2 className="text-3xl leading-snug font-semibold text-[#001A40] sm:text-[37px]">
              The last digital agency you&apos;ll ever need
            </h2>
            <p className="mt-5 text-base leading-[1.8] text-[#001A40]/70">
              We pair principal brand designers with staff Next.js engineers to
              deliver cohesive brand identities, flagship websites, and
              measurable digital growth under one roof.
            </p>
          </div>

          <div className="mt-16 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {PILLARS.map((p) => (
              <div key={p.text} className="border-t border-[#001A40]/12 pt-6">
                <p.icon className="h-6 w-6 text-[#0068FF]" strokeWidth={1.75} />
                <h3 className="mt-4 text-[17px] leading-snug font-semibold text-[#001A40]">
                  {p.text}
                </h3>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Section 3: Our Expertise */}
      <section className="bg-[#EFF4FD] py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="text-3xl font-semibold text-[#001A40] sm:text-[37px]">
              Our expertise
            </h2>
            <p className="mt-4 text-base text-[#001A40]/70">
              Multidisciplinary strategy, design, and engineering tailored for
              ambitious brands.
            </p>
          </div>

          <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {SERVICES.map((s) => (
              <div
                key={s.num}
                className="rounded-2xl border border-[#001A40]/8 bg-white p-7 shadow-xs transition hover:-translate-y-0.5 hover:shadow-lg"
              >
                <span className="text-xs font-semibold text-[#0068FF]">{s.num}</span>
                <h3 className="mt-3 text-lg font-semibold text-[#001A40]">{s.name}</h3>
                <p className="mt-2 text-sm leading-relaxed text-[#001A40]/70">{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Signature Floating Luminous CTA Card (7creative Light) */}
      <section className="bg-[#EFF4FD] py-14">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <div className="relative overflow-hidden rounded-2xl border border-white bg-gradient-to-r from-white via-[#E4F1FE] to-[#D7F5FC] p-8 shadow-xl shadow-blue-900/5 sm:p-12">
            <div className="relative z-10 flex flex-col items-start justify-between gap-6 md:flex-row md:items-center">
              <div>
                <p className="text-sm font-semibold text-[#0068FF]">
                  We&apos;re looking forward to start a new project
                </p>
                <h2 className="mt-1.5 text-2xl font-bold text-[#001A40] sm:text-3xl">
                  Let&apos;s take your business to the next level!
                </h2>
              </div>
              <Link
                href="/contact"
                className="inline-flex shrink-0 items-center gap-2 rounded-full bg-[#0068FF] px-7 py-3.5 text-xs font-semibold text-white shadow-md shadow-blue-500/25 transition hover:bg-[#0052CC]"
              >
                Request a call-back <ArrowUpRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Section 4: Selected Cases */}
      <section className="bg-[#EFF4FD] py-20 lg:py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h2 className="text-3xl font-semibold text-[#001A40] sm:text-[37px]">
              Selected cases
            </h2>
          </div>

          <div className="mt-12 grid gap-8 md:grid-cols-2">
            {CASES.map((c) => (
              <Link
                key={c.slug}
                href={`/work/${c.slug}`}
                className="group overflow-hidden rounded-2xl border border-[#001A40]/8 bg-white shadow-xs transition hover:shadow-xl"
              >
                <div className="relative h-68 overflow-hidden">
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
                    <span>{c.client}</span>
                    <span className="font-semibold text-[#0068FF]">{c.impact}</span>
                  </div>
                  <h3 className="mt-2 text-xl font-semibold text-[#001A40] group-hover:text-[#0068FF]">
                    {c.title}
                  </h3>
                  <p className="mt-2 text-sm text-[#001A40]/70">{c.summary}</p>
                </div>
              </Link>
            ))}
          </div>

          <div className="mt-10 text-right">
            <Link
              href="/work"
              className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-widest text-[#0068FF] hover:underline"
            >
              View all cases →
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
