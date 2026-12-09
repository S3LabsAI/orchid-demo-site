"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { List, X } from "@phosphor-icons/react";
import { OrchidLogo } from "@/components/orchid-logo";
import { contact, demo, nav } from "@/lib/site";

/** Sits over the photo hero at the top of each demo page. */
export function SiteHeader() {
  const pathname = usePathname();
  // The menu belongs to the route it was opened on, so navigating closes it.
  const [openOn, setOpenOn] = useState<string | null>(null);
  const open = openOn === pathname;
  const close = () => setOpenOn(null);
  const toggleRef = useRef<HTMLButtonElement>(null);

  // Escape closes the menu and returns focus to the toggle.
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      setOpenOn(null);
      toggleRef.current?.focus();
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header className="on-dark absolute inset-x-0 top-0 z-30 text-paper">
      <div className="wrap flex items-center justify-between gap-6 py-[26px]">
        <Link href={demo()} aria-label="Orchid Agency Group, home" onClick={close}>
          <OrchidLogo />
        </Link>

        <nav aria-label="Main" className="hidden items-center gap-[38px] text-[15px] font-medium text-mist lg:flex">
          {nav.map((item) => {
            const current = item.href === pathname;
            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={current ? "page" : undefined}
                className={
                  current
                    ? "border-b-2 border-orchid-200 pb-1 text-paper"
                    : "transition-colors duration-150 hover:text-paper"
                }
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-3 lg:gap-[22px]">
          <a
            href={contact.phoneHref}
            className="hidden text-[15px] font-semibold transition-colors duration-150 hover:text-orchid-200 lg:inline"
          >
            {contact.phone}
          </a>
          <a
            href="#quote"
            onClick={close}
            className="hidden h-[46px] items-center rounded-sm bg-orchid-200 px-[22px] text-[15px] font-bold text-midnight transition-[transform,background-color] duration-200 hover:-translate-y-0.5 hover:bg-paper sm:inline-flex"
          >
            Get a quote
          </a>
          <button
            ref={toggleRef}
            type="button"
            className="flex size-11 items-center justify-center rounded-sm border border-orchid-200/30 lg:hidden"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpenOn(open ? null : pathname)}
          >
            {open ? <X size={22} aria-hidden /> : <List size={22} aria-hidden />}
          </button>
        </div>
      </div>

      <div
        id="mobile-menu"
        hidden={!open}
        className="border-y border-orchid-200/20 bg-midnight/95 shadow-[0_30px_60px_rgb(0_0_0/0.45)] backdrop-blur-xl lg:hidden"
      >
        <nav aria-label="Mobile" className="wrap flex flex-col pt-2 pb-7">
          {nav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              onClick={close}
              aria-current={item.href === pathname ? "page" : undefined}
              className="flex min-h-14 items-center border-b border-orchid-200/15 font-serif text-[26px] leading-none"
            >
              {item.label}
            </Link>
          ))}
          <div className="mt-6 grid gap-3 sm:grid-cols-2">
            <a
              href="#quote"
              onClick={close}
              className="flex h-[52px] items-center justify-center rounded-sm bg-orchid-200 font-bold text-midnight"
            >
              Get a quote
            </a>
            <a
              href={contact.phoneHref}
              className="flex h-[52px] items-center justify-center rounded-sm border border-orchid-200/60 font-bold"
            >
              Call {contact.phone}
            </a>
          </div>
        </nav>
      </div>
    </header>
  );
}
