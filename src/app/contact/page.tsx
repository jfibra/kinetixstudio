"use client";

import React, { useState } from "react";
import { CheckCircle2 } from "lucide-react";

const SCOPES = [
  { label: "Brand Identity", cost: 18000 },
  { label: "Flagship Website", cost: 28000 },
  { label: "Design System", cost: 22000 },
  { label: "Motion & 3D", cost: 14000 },
];

export default function ContactPage() {
  const [selected, setSelected] = useState<string[]>(["Flagship Website"]);
  const [sent, setSent] = useState(false);

  const toggle = (l: string) =>
    setSelected((p) => (p.includes(l) ? p.filter((x) => x !== l) : [...p, l]));

  const estimate = SCOPES.filter((s) => selected.includes(s.label)).reduce(
    (sum, s) => sum + s.cost,
    0
  );

  return (
    <div className="py-16 lg:py-20">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <h1 className="font-brutal text-5xl font-extrabold uppercase">
          Scope Your Project
        </h1>
        <p className="mt-2 font-code text-xs text-neutral-600">
          Interactive scope estimator (portfolio demo).
        </p>

        <div className="mt-10 border border-[#0D0D0D] bg-white p-8">
          {sent ? (
            <div className="py-8 text-center">
              <CheckCircle2 className="mx-auto h-10 w-10 text-[#FF3D00]" />
              <h2 className="mt-3 font-brutal text-3xl font-bold uppercase">
                Brief Received
              </h2>
              <p className="mt-2 text-sm text-neutral-600">
                Estimated scope: <strong>${estimate.toLocaleString()}</strong> ({selected.join(", ")}).
              </p>
              <button
                type="button"
                onClick={() => setSent(false)}
                className="mt-6 bg-[#0D0D0D] px-6 py-3 font-code text-xs uppercase tracking-widest text-white"
              >
                New Brief
              </button>
            </div>
          ) : (
            <form
              onSubmit={(e) => {
                e.preventDefault();
                setSent(true);
              }}
              className="space-y-6"
            >
              <div>
                <div className="font-code text-xs font-bold uppercase tracking-widest">
                  Select Deliverables (Est. ${estimate.toLocaleString()})
                </div>
                <div className="mt-3 grid gap-3 sm:grid-cols-2">
                  {SCOPES.map((s) => {
                    const on = selected.includes(s.label);
                    return (
                      <button
                        key={s.label}
                        type="button"
                        onClick={() => toggle(s.label)}
                        className={`flex justify-between border border-[#0D0D0D] p-4 font-code text-xs font-semibold uppercase ${
                          on
                            ? "bg-[#0D0D0D] text-[#F4F3EE]"
                            : "bg-[#F4F3EE] text-[#0D0D0D]"
                        }`}
                      >
                        <span>{s.label}</span>
                        <span className={on ? "text-[#FF3D00]" : ""}>
                          ${(s.cost / 1000).toFixed(0)}K
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <input required placeholder="Your Name *" className="h-12 border border-[#0D0D0D] bg-[#F4F3EE] px-4 text-sm outline-none" />
                <input required type="email" placeholder="Work Email *" className="h-12 border border-[#0D0D0D] bg-[#F4F3EE] px-4 text-sm outline-none" />
              </div>
              <textarea rows={4} required placeholder="Tell us about your timeline and goals..." className="w-full border border-[#0D0D0D] bg-[#F4F3EE] p-4 text-sm outline-none" />
              <button type="submit" className="h-13 w-full bg-[#FF3D00] font-code text-xs font-bold uppercase tracking-[0.2em] text-white transition hover:bg-[#0D0D0D]">
                Send Brief — Est. ${estimate.toLocaleString()}
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
