import Image from "next/image";
import type { Person } from "@/lib/media";

/** Square portrait on a lavender tile. */
export function Headshot({ person, sizes, className = "" }: { person: Person; sizes: string; className?: string }) {
  return (
    <div className={`relative aspect-square w-full overflow-hidden rounded-[6px] bg-lavender ${className}`}>
      {person.circular ? (
        // Phi's photo is a circle on white: clip to the circle, enlarge it past the tile, and let multiply drop the white.
        <div className="absolute -top-[4%] -left-1/4 size-[150%] mix-blend-multiply [clip-path:circle(45.5%_at_50%_49.5%)]">
          <Image src={person.photo} alt={person.alt} fill sizes={sizes} className="object-cover" />
        </div>
      ) : (
        <Image
          src={person.photo}
          alt={person.alt}
          fill
          sizes={sizes}
          className="object-cover"
          style={{ objectPosition: person.position ?? "50% 15%" }}
        />
      )}
    </div>
  );
}
