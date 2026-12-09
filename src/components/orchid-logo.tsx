import Image from "next/image";

/** The demo site's lockup: the orchid mark on a white disc, for dark backgrounds. */
export function OrchidLogo() {
  return (
    <span className="flex items-center gap-3 text-paper">
      <span className="flex size-[46px] flex-none items-center justify-center rounded-full bg-paper">
        <Image src="/orchid-mark.png" alt="" width={36} height={36} />
      </span>
      <span className="flex flex-col gap-[3px] leading-none">
        <span className="font-serif text-[23px] leading-none font-medium tracking-[0.16em]">ORCHID</span>
        <span className="label text-[9px] leading-none text-orchid-200">Agency Group Inc.</span>
      </span>
    </span>
  );
}
