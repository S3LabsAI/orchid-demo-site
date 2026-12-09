"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";

const FROM: Record<string, Keyframe> = {
  left: { opacity: 0, transform: "translateX(-32px)" },
  scale: { opacity: 0, transform: "scale(0.96)" },
  below: { opacity: 0, transform: "translateY(28px)" },
};

/** Elements that have already been dealt with, so a route change does not hide them again. */
const handled = new WeakSet<Element>();

/**
 * Fades `[data-reveal]` elements up as they scroll into view, staggered by their `--i` index.
 *
 * It drives the Web Animations API instead of toggling classes, so it never edits markup that
 * React may still be hydrating. Without JavaScript, or with reduced motion, nothing is hidden.
 */
export function RevealObserver({ rootId }: { rootId: string }) {
  const pathname = usePathname();

  useEffect(() => {
    const root = document.getElementById(rootId);
    if (!root || !("IntersectionObserver" in window)) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const waiting = new Map<Element, Animation>();
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          waiting.get(entry.target)?.play();
          waiting.delete(entry.target);
          observer.unobserve(entry.target);
        }
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.08 },
    );

    for (const el of root.querySelectorAll<HTMLElement>("[data-reveal]")) {
      if (handled.has(el)) continue;
      handled.add(el);
      // Whatever is already on screen stays put instead of blinking out and back in.
      if (el.getBoundingClientRect().top < window.innerHeight) continue;

      const index = Number(getComputedStyle(el).getPropertyValue("--i")) || 0;
      const animation = el.animate([FROM[el.dataset.reveal ?? ""] ?? FROM.below, { opacity: 1, transform: "none" }], {
        duration: 900,
        delay: index * 70,
        easing: "cubic-bezier(0.16, 1, 0.3, 1)",
        fill: "backwards",
      });
      // Paused on its first frame, the element waits hidden until it scrolls into view.
      animation.pause();
      waiting.set(el, animation);
      observer.observe(el);
    }

    return () => {
      observer.disconnect();
      for (const [el, animation] of waiting) {
        animation.cancel();
        handled.delete(el);
      }
    };
  }, [pathname, rootId]);

  return null;
}
