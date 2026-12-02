import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, Check } from "lucide-react";
import { CASES } from "@/data/studio";

export function generateStaticParams() {
  return CASES.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const item = CASES.find((c) => c.slug === slug);
  return { title: item ? item.title : "Case Study" };
}

export default async function CaseDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const item = CASES.find((c) => c.slug === slug);
  if (!item) notFound();

  return (
    <div className="bg-[#EFF4FD] py-16 lg:py-20">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <Link
          href="/work"
          className="mb-8 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-[#0068FF] hover:underline"
        >
          <ArrowLeft className="h-4 w-4" /> Back to Showcase
        </Link>

        <div className="text-xs font-semibold uppercase tracking-widest text-[#0068FF]">
          {item.client} · {item.discipline} · {item.year}
        </div>
        <h1 className="mt-2 text-4xl font-bold text-[#001A40] sm:text-5xl">
          {item.title}
        </h1>

        <div className="mt-8 overflow-hidden rounded-2xl border border-[#001A40]/8 bg-white shadow-sm">
          <img src={item.image} alt={item.title} className="h-[440px] w-full object-cover" />
        </div>

        <div className="mt-10 grid gap-8 md:grid-cols-12">
          <div className="rounded-2xl border border-[#001A40]/8 bg-white p-8 md:col-span-7">
            <h2 className="text-2xl font-semibold text-[#001A40]">Overview</h2>
            <p className="mt-3 text-base leading-relaxed text-[#001A40]/70">
              {item.summary}
            </p>
            <div className="mt-6 rounded-xl bg-[#EFF4FD] p-5 text-sm font-semibold text-[#0068FF]">
              Measured Outcome: {item.impact}
            </div>
          </div>
          <div className="rounded-2xl border border-[#001A40]/8 bg-white p-8 md:col-span-5">
            <h3 className="text-xs font-semibold uppercase tracking-widest text-[#0068FF]">
              Deliverables
            </h3>
            <ul className="mt-4 space-y-3 text-sm font-medium text-[#001A40]">
              {item.deliverables.map((d) => (
                <li key={d} className="flex items-center gap-2.5">
                  <Check className="h-4 w-4 text-[#0068FF]" />
                  {d}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
