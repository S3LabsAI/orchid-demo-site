"use client";

import Image, { type StaticImageData } from "next/image";
import { useState } from "react";

type Photo = { src: StaticImageData; position: string };

/** Six square tiles; the selected photo takes the large two-by-two slot. */
export function FamilyGallery({ photos }: { photos: Photo[] }) {
  const [selected, setSelected] = useState(0);

  return (
    <div className="flex flex-wrap items-start gap-x-20 gap-y-12">
      <div className="flex flex-[1_1_340px] flex-col gap-[22px]" data-reveal="left">
        <p className="label text-orchid-800">Outside the office</p>
        <h2 className="font-serif text-[clamp(36px,4.4vw,62px)] leading-[1.02] font-medium tracking-[-0.02em] text-balance text-orchid-950">
          What we protect <em className="font-normal text-orchid-600">at home.</em>
        </h2>
        <p className="max-w-[420px] text-orchid-900">
          A few photos from the families behind Orchid. Select one to view it larger.
        </p>
        <p className="label border-t border-orchid-200 pt-[18px] text-orchid-800" aria-live="polite">
          Showing photo {selected + 1} of {photos.length}
        </p>
      </div>
      <div className="grid min-w-0 flex-[999_1_560px] grid-cols-3 gap-3" data-reveal>
        {photos.map((photo, i) => {
          const on = i === selected;
          return (
            <button
              key={photo.src.src}
              type="button"
              aria-pressed={on}
              aria-label={`Family photo ${i + 1} of ${photos.length}, view larger`}
              onClick={() => setSelected(i)}
              style={{ gridArea: on ? "1 / 1 / span 2 / span 2" : "auto" }}
              className="group relative aspect-square min-w-0 cursor-pointer overflow-hidden rounded-[6px] bg-orchid-200"
            >
              <Image
                src={photo.src}
                alt=""
                fill
                placeholder="blur"
                sizes={on ? "(min-width: 1100px) 560px, 66vw" : "(min-width: 1100px) 280px, 33vw"}
                className="object-cover transition-transform duration-[600ms] ease-sheet group-hover:scale-[1.04]"
                style={{ objectPosition: photo.position }}
              />
            </button>
          );
        })}
      </div>
    </div>
  );
}
