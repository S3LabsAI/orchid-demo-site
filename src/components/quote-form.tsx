"use client";

import { useEffect, useState, type FormEvent } from "react";
import { CheckCircle } from "@phosphor-icons/react";
import { contact, coverage, INTEREST_EVENT, type CoverageId } from "@/lib/site";

const field =
  "h-[50px] w-full rounded-sm border border-[#a9a3b3] bg-paper px-3.5 text-base font-normal text-ink-900 transition-colors duration-150 hover:border-orchid-600";
const label = "flex flex-col gap-1.5 text-sm font-semibold text-orchid-950";

/** Demo only: no backend is wired up, so submitting just shows the confirmation. */
export function QuoteForm() {
  const [picks, setPicks] = useState<CoverageId[]>([]);
  const [sent, setSent] = useState(false);

  // A coverage call-to-action elsewhere on the page can preselect its line.
  useEffect(() => {
    const onInterest = (e: Event) => {
      const id = (e as CustomEvent<CoverageId>).detail;
      setPicks((cur) => (cur.includes(id) ? cur : [...cur, id]));
      setSent(false);
    };
    window.addEventListener(INTEREST_EVENT, onInterest);
    return () => window.removeEventListener(INTEREST_EVENT, onInterest);
  }, []);

  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setSent(true);
  }

  if (sent) {
    return (
      <div role="status" className="flex animate-fade-up flex-col gap-[18px] py-10 [animation-duration:600ms]">
        <CheckCircle size={48} weight="light" className="text-orchid-600" aria-hidden />
        <h3 className="font-serif text-[38px] leading-[1.05] font-medium tracking-[-0.02em] text-ink-900">
          Got it. We&apos;re on it.
        </h3>
        <p className="text-body">
          Phi or Lan will reach out with your options. Need it sooner? Call{" "}
          <a href={contact.phoneHref} className="font-semibold text-orchid-800 underline underline-offset-4">
            {contact.phone}
          </a>
          .
        </p>
        <p className="text-[13.5px] text-slate">Demo site: this form is not connected yet, so nothing was sent.</p>
        <button
          type="button"
          onClick={() => {
            setSent(false);
            setPicks([]);
          }}
          className="h-[46px] cursor-pointer self-start rounded-sm border border-[#a9a3b3] bg-paper px-[18px] font-semibold text-orchid-950 transition-colors duration-150 hover:border-orchid-600"
        >
          Send another request
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} className="flex flex-col gap-5">
      <h3 className="font-serif text-[34px] leading-[1.05] font-medium tracking-[-0.02em] text-ink-900">
        Tell us what to shop.
      </h3>
      <div role="group" aria-label="What do you need covered?" className="flex flex-wrap gap-2">
        {coverage.map((l) => {
          const on = picks.includes(l.id);
          return (
            <button
              key={l.id}
              type="button"
              aria-pressed={on}
              onClick={() => setPicks((cur) => (on ? cur.filter((id) => id !== l.id) : [...cur, l.id]))}
              className={`h-[46px] cursor-pointer rounded-sm border px-[18px] text-[15px] font-semibold transition-colors duration-150 ${
                on
                  ? "border-orchid-950 bg-orchid-950 text-paper"
                  : "border-[#a9a3b3] bg-paper text-orchid-950 hover:border-orchid-600"
              }`}
            >
              {l.label}
            </button>
          );
        })}
      </div>
      <div className="grid grid-cols-[repeat(auto-fit,minmax(min(200px,100%),1fr))] gap-4">
        <label className={label}>
          Name
          <input name="name" required autoComplete="name" className={field} />
        </label>
        <label className={label}>
          Phone
          <input name="phone" type="tel" required autoComplete="tel" className={field} />
        </label>
      </div>
      <label className={label}>
        Email
        <input name="email" type="email" required autoComplete="email" className={field} />
      </label>
      <label className={label}>
        Anything we should know? (optional)
        <textarea name="notes" rows={3} className={`${field} h-auto resize-y py-3`} />
      </label>
      <button
        type="submit"
        className="h-14 cursor-pointer rounded-sm bg-orchid-600 text-[17px] font-bold text-paper transition-[transform,background-color] duration-200 hover:-translate-y-0.5 hover:bg-orchid-800"
      >
        Request my quote
      </button>
      <p className="text-[13.5px] text-slate">A free consultation, with no obligation.</p>
    </form>
  );
}
