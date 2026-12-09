"use client";

import { useEffect, useState } from "react";
import { usePrefersReducedMotion } from "@/lib/use-reduced-motion";
import { coverage, type CoverageId } from "@/lib/site";

/** One pass: carriers move from queued to requesting to quoted, hold, then start over. */
const LAST_TICK = 12;

/** An illustration of what the brokerage does: no real quotes are requested. */
export function HeroQuotePanel() {
  const [tab, setTab] = useState<CoverageId>("commercial");
  const [tick, setTick] = useState(0);
  const reducedMotion = usePrefersReducedMotion();

  useEffect(() => {
    if (reducedMotion) return;
    const id = window.setInterval(() => setTick((t) => (t >= LAST_TICK ? 0 : t + 1)), 700);
    return () => window.clearInterval(id);
  }, [reducedMotion]);

  const step = reducedMotion ? LAST_TICK : tick;
  const line = coverage.find((l) => l.id === tab) ?? coverage[0];

  return (
    <div className="min-w-0 flex-[0_1_470px] animate-fade-up rounded-xl border border-orchid-200/20 bg-midnight/50 shadow-[0_30px_80px_rgb(0_0_0/0.35)] backdrop-blur-[18px] [animation-delay:500ms]">
      <div className="flex items-center justify-between gap-3 border-b border-orchid-200/15 px-6 py-5">
        <p className="label text-orchid-200">Shopping your coverage</p>
        <p className="label flex items-center gap-2 text-paper" aria-hidden>
          <span className="size-[7px] rounded-full bg-[#9be0a8]" />
          {step > 5 ? "5 options ready" : "Comparing"}
        </p>
      </div>

      <div role="group" aria-label="Line of coverage" className="flex gap-2 px-6 pt-[18px] pb-1.5">
        {coverage.map((l) => {
          const on = l.id === tab;
          return (
            <button
              key={l.id}
              type="button"
              aria-pressed={on}
              onClick={() => {
                setTab(l.id);
                setTick(0);
              }}
              className={`h-11 flex-1 cursor-pointer rounded-sm border text-sm font-semibold transition-colors duration-200 ${
                on
                  ? "border-orchid-200 bg-orchid-200 text-midnight"
                  : "border-orchid-200/30 text-mist hover:border-orchid-200/70 hover:text-paper"
              }`}
            >
              {l.label}
            </button>
          );
        })}
      </div>

      <p className="sr-only">
        For {line.title.toLowerCase()} we compare carriers such as {line.shopped.join(", ")}.
      </p>
      <ul aria-hidden className="flex flex-col px-6 pt-2 pb-1.5">
        {line.shopped.map((name, i) => {
          const quoted = step > i + 1;
          const requesting = step === i + 1;
          return (
            <li key={name} className="flex flex-col gap-2.5 border-b border-orchid-200/10 py-[15px]">
              <div className="flex items-baseline justify-between gap-3">
                <span className="font-serif text-[21px] leading-tight font-medium text-paper">{name}</span>
                <span
                  className={`label text-[10.5px] transition-colors duration-300 ${
                    quoted ? "text-[#9be0a8]" : requesting ? "text-paper" : "text-[#c4b8d6]"
                  }`}
                >
                  {quoted ? "Quoted" : requesting ? "Requesting" : "Queued"}
                </span>
              </div>
              <div className="h-0.5 bg-orchid-200/15">
                <div
                  className="h-0.5 bg-orchid-200 transition-[width] duration-[650ms] ease-sheet"
                  style={{ width: quoted ? "100%" : requesting ? "55%" : "0%" }}
                />
              </div>
            </li>
          );
        })}
      </ul>

      <p className="px-6 pt-3.5 pb-[22px] text-sm leading-normal text-haze">
        One conversation with us replaces five with them. You see the options side by side and pick the one that fits.
      </p>
    </div>
  );
}
