import Image from "next/image";
import { skyline } from "@/lib/media";

/** Skyline photo, readability veil and drifting glows behind a page hero. The parent must be `relative isolate`. */
export function HeroBackdrop({ deep = false, position = "50% 50%" }: { deep?: boolean; position?: string }) {
  return (
    <div aria-hidden className="absolute inset-0 -z-10 overflow-hidden">
      <div className="hero-parallax absolute inset-0">
        <Image
          src={skyline}
          alt=""
          fill
          preload
          sizes="100vw"
          placeholder="blur"
          className="hero-photo object-cover"
          style={{ objectPosition: position }}
        />
      </div>
      <div className={`absolute inset-0 ${deep ? "hero-veil-deep" : "hero-veil"}`} />
      <div className="hero-glow" />
    </div>
  );
}
