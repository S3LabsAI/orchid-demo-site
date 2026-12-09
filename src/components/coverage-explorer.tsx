"use client";

import { useState } from "react";
import { ArrowRight } from "@phosphor-icons/react";
import { contact, coverage, INTEREST_EVENT, type CoverageId } from "@/lib/site";

/** Pick a line of coverage on the left; see what it includes, in plain English, on the right. */
export function CoverageExplorer() {
  const [active, setActive] = useState<CoverageId>("commercial");
  const line = coverage.find((l) => l.id === active) ?? coverage[0];

  return (
    <div className="flex flex-wrap items-stretch gap-6">
      <div role="group" aria-label="Lines of coverage" className="flex flex-[1_1_360px] flex-col gap-3">
        {coverage.map((l, i) => {
          const on = l.id === active;
          return (
            <button
              key={l.id}
              type="button"
              aria-pressed={on}
              onClick={() => setActive(l.id)}
              className={`flex flex-1 cursor-pointer flex-col gap-2.5 rounded-md border px-[30px] py-7 text-left transition-colors duration-300 ${
                on
                  ? "border-orchid-950 bg-orchid-950 text-paper"
                  : "border-[#d9d5df] bg-paper text-ink-900 hover:border-orchid-400"
              }`}
            >
              <span className={`label flex justify-between gap-3 ${on ? "text-orchid-200" : "text-slate"}`}>
                <span>{String(i + 1).padStart(2, "0")}</span>
                <span>{l.tag}</span>
              </span>
              <span className="font-serif text-[32px] leading-[1.08] font-medium tracking-[-0.015em]">{l.title}</span>
              <span className={`text-[15.5px] leading-normal ${on ? "text-orchid-200" : "text-slate"}`}>{l.short}</span>
            </button>
          );
        })}
      </div>

      <div
        aria-live="polite"
        className="flex min-w-0 flex-[999_1_560px] flex-col gap-7 rounded-md bg-surface p-[clamp(28px,3.4vw,48px)]"
      >
        <div className="flex flex-col gap-2.5">
          <h3 className="font-serif text-[38px] leading-[1.05] font-medium tracking-[-0.02em] text-orchid-950">
            {line.title}
          </h3>
          <p className="text-body">{line.intro}</p>
        </div>
        {/* Keyed by line so the list fades in again each time the selection changes. */}
        <ul key={line.id} className="grid animate-fade-up grid-cols-[repeat(auto-fit,minmax(min(300px,100%),1fr))] gap-x-10 [animation-duration:500ms]">
          {line.items.map(([name, meaning]) => (
            <li key={name} className="flex flex-col gap-0.5 border-t border-[#dcd8e2] py-4">
              <span className="font-bold text-ink-900">{name}</span>
              <span className="text-[15px] text-slate">{meaning}</span>
            </li>
          ))}
        </ul>
        <div className="mt-auto flex flex-wrap items-center gap-x-6 gap-y-3">
          <a
            href="#quote"
            onClick={() => window.dispatchEvent(new CustomEvent(INTEREST_EVENT, { detail: line.id }))}
            className="inline-flex h-[54px] items-center gap-2.5 rounded-sm bg-orchid-600 px-[26px] font-bold text-paper transition-[transform,background-color] duration-200 hover:-translate-y-0.5 hover:bg-orchid-800"
          >
            {line.cta}
            <ArrowRight size={18} weight="bold" aria-hidden />
          </a>
          <a
            href={contact.phoneHref}
            className="font-semibold text-orchid-800 underline underline-offset-4 hover:text-orchid-600"
          >
            or call {contact.phone}
          </a>
        </div>
      </div>
    </div>
  );
}
