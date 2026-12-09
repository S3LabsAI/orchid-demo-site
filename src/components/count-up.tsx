"use client";

import { useEffect, useRef, useState } from "react";

/** Counts from zero to `to` the first time it scrolls into view. Renders the final number until then. */
export function CountUp({ to }: { to: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const [value, setValue] = useState(to);

  useEffect(() => {
    const el = ref.current;
    if (!el || !("IntersectionObserver" in window)) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let timer: number | undefined;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        observer.disconnect();
        let n = 0;
        setValue(0);
        timer = window.setInterval(() => {
          n += 1;
          setValue(n);
          if (n >= to) window.clearInterval(timer);
        }, 60);
      },
      { threshold: 0.5 },
    );
    observer.observe(el);
    return () => {
      observer.disconnect();
      window.clearInterval(timer);
    };
  }, [to]);

  return (
    <>
      <span className="sr-only">{to}</span>
      <span ref={ref} aria-hidden className="tabular-nums">
        {value}
      </span>
    </>
  );
}
