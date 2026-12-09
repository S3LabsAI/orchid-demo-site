// Photos and logos, imported statically so next/image knows their size and can blur them in.
// Server components only: keep this out of client bundles.
import type { StaticImageData } from "next/image";

import skylineImage from "@/assets/des-moines-skyline.jpg";
import family1 from "@/assets/family/family-1.jpg";
import family2 from "@/assets/family/family-2.jpg";
import family3 from "@/assets/family/family-3.jpg";
import family4 from "@/assets/family/family-4.jpg";
import family5 from "@/assets/family/family-5.jpg";
import family6 from "@/assets/family/family-6.jpg";
import lan from "@/assets/team/lan.jpg";
import phi from "@/assets/team/phi.jpg";
import attune from "@/assets/carriers/attune.png";
import bhhc from "@/assets/carriers/bhhc.png";
import biberk from "@/assets/carriers/biberk.png";
import canal from "@/assets/carriers/canal.png";
import chubb from "@/assets/carriers/chubb.png";
import coverwhale from "@/assets/carriers/coverwhale.png";
import ergonext from "@/assets/carriers/ergonext.png";
import geico from "@/assets/carriers/geico.png";
import guard from "@/assets/carriers/guard.png";
import hartford from "@/assets/carriers/hartford.png";
import hiscox from "@/assets/carriers/hiscox.png";
import hoa from "@/assets/carriers/hoa.png";
import iat from "@/assets/carriers/iat.png";
import liberty from "@/assets/carriers/liberty.png";
import nationwide from "@/assets/carriers/nationwide.png";
import northland from "@/assets/carriers/northland.png";
import pie from "@/assets/carriers/pie.png";
import progressive from "@/assets/carriers/progressive.png";
import rta from "@/assets/carriers/rta.png";
import starmutual from "@/assets/carriers/starmutual.png";
import travelers from "@/assets/carriers/travelers.png";

/** Des Moines skyline at night. Confirm the licence for this photo before launch. */
export const skyline = skylineImage;

export type Carrier = { name: string; logo: StaticImageData; height: number };

/** Display heights are tuned per logo so the marks read at a similar weight. */
export const carriers: Carrier[] = [
  { name: "Travelers", logo: travelers, height: 64 },
  { name: "Progressive", logo: progressive, height: 72 },
  { name: "Chubb", logo: chubb, height: 84 },
  { name: "The Hartford", logo: hartford, height: 70 },
  { name: "GEICO", logo: geico, height: 72 },
  { name: "Liberty Mutual", logo: liberty, height: 64 },
  { name: "Nationwide", logo: nationwide, height: 66 },
  { name: "Canal Insurance", logo: canal, height: 58 },
  { name: "Hiscox", logo: hiscox, height: 84 },
  { name: "Berkshire Hathaway GUARD", logo: guard, height: 56 },
  { name: "Northland Insurance", logo: northland, height: 76 },
  { name: "biBERK", logo: biberk, height: 72 },
  { name: "Attune", logo: attune, height: 52 },
  { name: "Cover Whale", logo: coverwhale, height: 76 },
  { name: "Pie Insurance", logo: pie, height: 50 },
  { name: "ERGO NEXT", logo: ergonext, height: 90 },
  { name: "IAT Insurance Group", logo: iat, height: 80 },
  { name: "Homeowners of America", logo: hoa, height: 70 },
  { name: "Star Mutual RRG", logo: starmutual, height: 80 },
  { name: "Berkshire Hathaway Homestate Companies", logo: bhhc, height: 72 },
  { name: "Reliable Transportation Association", logo: rta, height: 72 },
];

export type Person = {
  name: string;
  role: string;
  since: number;
  bio: string;
  phone: string;
  phoneHref: string;
  email: string;
  photo: StaticImageData;
  /** The source is a circular crop on white, so it is clipped and blended onto the tile. */
  circular: boolean;
  alt: string;
};

export const team: Person[] = [
  {
    name: "Phi Dang",
    role: "Owner and sales producer",
    since: 2014,
    bio: "Phi built his sales and leadership experience with Nationwide Insurance, Northwestern Mutual and Gallagher Risk Management Services. A proud Iowa State University graduate, he is passionate about helping clients protect what matters most.",
    phone: "(515) 949-4100",
    phoneHref: "tel:+15159494100",
    email: "Phi@OrchidAG.com",
    photo: phi,
    circular: true,
    alt: "Phi Dang, smiling, in a blue suit",
  },
  {
    name: "Lan Nguyen",
    role: "Owner and account manager",
    since: 2015,
    bio: "Lan gained her customer service and policy processing experience with Nationwide Insurance. An Iowa State University graduate, she is dedicated to attentive support and a smooth experience for every client.",
    phone: "(515) 809-9320",
    phoneHref: "tel:+15158099320",
    email: "info@OrchidAG.com",
    photo: lan,
    circular: false,
    alt: "Lan Nguyen, smiling, with dark hair in a black top",
  },
];

/** `position` is the CSS object-position that keeps faces in a square crop. */
export const familyPhotos: { src: StaticImageData; position: string }[] = [
  { src: family1, position: "50% 50%" },
  { src: family2, position: "50% 20%" },
  { src: family3, position: "50% 30%" },
  { src: family4, position: "50% 45%" },
  { src: family5, position: "50% 30%" },
  { src: family6, position: "50% 88%" },
];
