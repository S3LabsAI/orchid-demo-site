import type { CSSProperties } from "react";

/** Sets the `--i` index that staggers reveal and headline animations. */
export const stagger = (i: number) => ({ "--i": i }) as CSSProperties;
