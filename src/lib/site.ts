// All copy and facts come from orchidag.com (fetched 27 Oct 2026) or the Orchid design canvas.
// Text-only data lives here so client components can import it; images are in `media.ts`.

export const contact = {
  phone: "(515) 809-9099",
  phoneHref: "tel:+15158099099",
  email: "info@OrchidAG.com",
  emailHref: "mailto:info@OrchidAG.com",
};

export const hours = {
  summary: "Monday to Friday, 9 AM to 5 PM Central",
  weekends: "Closed weekends, but we stay responsive by mobile and email.",
  timeZone: "America/Chicago",
  openHour: 9,
  closeHour: 17,
};

export type CoverageId = "commercial" | "personal" | "trucking";

export type CoverageLine = {
  id: CoverageId;
  /** Short name for tabs and chips. */
  label: string;
  /** Mono tag shown beside the number in the explorer. */
  tag: string;
  title: string;
  short: string;
  intro: string;
  cta: string;
  /** Hero entry card. */
  audience: string;
  teaser: string;
  /** Five carriers the hero panel "shops" for this line. */
  shopped: string[];
  /** Coverage name, then what it means in plain English. */
  items: [name: string, meaning: string][];
};

export const coverage: CoverageLine[] = [
  {
    id: "commercial",
    label: "Commercial",
    tag: "",
    title: "Commercial lines",
    short: "Business owner's policies, liability, property, auto and workers' comp.",
    intro: "Comprehensive protection for business owners across industries.",
    cta: "Get a commercial quote",
    audience: "For your business",
    teaser: "BOP, liability, property, auto and workers' comp",
    shopped: ["Travelers", "Chubb", "The Hartford", "Liberty Mutual", "Nationwide"],
    items: [
      ["Business Owner's Policy (BOP)", "Liability and property in one"],
      ["General liability", "Injury and damage claims from others"],
      ["Commercial property", "Buildings, equipment and inventory"],
      ["Commercial auto", "Vehicles your business uses"],
      ["Commercial umbrella", "Higher limits on top"],
      ["Inland marine and equipment", "Tools and gear on the move"],
      ["Crime coverage", "Theft, fraud and forgery"],
      ["Workers' compensation", "Employee injuries on the job"],
      ["Flood insurance", "Water damage standard policies exclude"],
    ],
  },
  {
    id: "personal",
    label: "Personal",
    tag: "",
    title: "Personal lines",
    short: "Auto, home and dwelling, umbrella, and the boat or RV in the driveway.",
    intro: "Personal coverage designed for security and peace of mind.",
    cta: "Get a personal quote",
    audience: "For your family",
    teaser: "Auto, home, umbrella and the boat or RV",
    shopped: ["Progressive", "Nationwide", "Travelers", "Liberty Mutual", "Homeowners of America"],
    items: [
      ["Auto insurance", "Your cars and the people in them"],
      ["Homeowners and dwelling", "The house and what's inside it"],
      ["Umbrella protection", "Extra liability above home and auto"],
      ["Motorcycle, RV and watercraft", "Everything else in the driveway"],
      ["Valuable property", "Jewelry, art and collectibles"],
      ["Flood insurance", "Water damage home policies exclude"],
    ],
  },
  {
    id: "trucking",
    label: "Trucking",
    tag: "Our specialty",
    title: "Trucking and transportation",
    short: "Owner-operators, fleets and transportation businesses.",
    intro: "Tailored insurance for owner-operators, fleets and transportation businesses.",
    cta: "Get a trucking quote",
    audience: "For the road · our specialty",
    teaser: "Owner-operators, fleets and transportation businesses",
    shopped: ["Progressive", "Canal Insurance", "Northland Insurance", "Cover Whale", "IAT Insurance Group"],
    items: [
      ["Commercial auto liability", "Injury and damage you cause on the road"],
      ["Physical damage", "Repairs to your own truck and trailer"],
      ["Motor truck cargo", "The freight you haul"],
      ["Non-trucking liability", "When you drive off dispatch"],
      ["Trailer interchange", "Trailers you pull but don't own"],
      ["Workers' compensation", "Drivers hurt on the job"],
    ],
  },
];

export const whyPoints = [
  {
    icon: "scales",
    title: "We shop, you choose",
    body: "No more chasing quotes. We compare 20+ top-rated carriers side by side and bring back the options that fit your risks.",
  },
  {
    icon: "magnifier",
    title: "We find the gaps",
    body: "Unexpected events can disrupt everything you've worked for. We analyze your risks and identify coverage gaps, so you're secure today and prepared for tomorrow.",
  },
  {
    icon: "truck",
    title: "Trucking specialists",
    body: "Owner-operators, fleets and transportation businesses get coverage built for the road, from cargo to trailer interchange.",
  },
] as const;

/** What matters, going direct to one carrier, with Orchid. */
export const comparison: [topic: string, direct: string, orchid: string][] = [
  ["Quotes", "One company, one price", "20+ top-rated carriers, side by side"],
  ["Coverage gaps", "Yours to find", "We analyze your risks and point them out"],
  ["Who you talk to", "Often a call queue", "Phi or Lan, the owners, by name"],
  ["Trucking", "One line among many", "Our specialty, from cargo to trailer interchange"],
];

export const licensedStates = ["AZ", "CA", "CO", "FL", "IA", "IL", "MD", "MI", "NE", "NM", "OH", "SC", "TN", "TX"];

export const licensedStateNames =
  "Arizona, California, Colorado, Florida, Iowa, Illinois, Maryland, Michigan, Nebraska, New Mexico, Ohio, South Carolina, Tennessee and Texas.";

/**
 * A box map of the US on a 32 x 17 grid: each state is one rectangle,
 * given as [code, first column, width, first row, height], zero-based.
 */
export const stateTiles: [code: string, col: number, width: number, row: number, height: number][] = [
  ["WA", 0, 4, 0, 2], ["OR", 0, 4, 2, 3], ["CA", 0, 3, 5, 7], ["NV", 3, 3, 5, 3], ["ID", 4, 3, 0, 5],
  ["MT", 7, 5, 0, 3], ["WY", 7, 5, 3, 2], ["UT", 6, 2, 5, 3], ["CO", 8, 4, 5, 3], ["AZ", 3, 4, 8, 4],
  ["NM", 7, 4, 8, 4], ["ND", 12, 3, 0, 2], ["SD", 12, 3, 2, 2], ["NE", 12, 4, 4, 2], ["KS", 12, 4, 6, 2],
  ["OK", 11, 5, 8, 2], ["TX", 11, 5, 10, 6], ["MN", 15, 3, 0, 4], ["IA", 16, 3, 4, 2], ["MO", 16, 3, 6, 3],
  ["AR", 16, 3, 9, 2], ["LA", 16, 3, 11, 3], ["WI", 18, 2, 1, 3], ["IL", 19, 2, 4, 5], ["MI", 21, 2, 1, 3],
  ["IN", 21, 2, 4, 3], ["OH", 23, 2, 4, 3], ["KY", 21, 4, 7, 2], ["TN", 19, 6, 9, 2], ["MS", 19, 2, 11, 3],
  ["AL", 21, 2, 11, 3], ["GA", 23, 3, 11, 3], ["FL", 24, 2, 14, 3], ["SC", 26, 2, 11, 2], ["NC", 25, 4, 9, 2],
  ["VA", 25, 3, 7, 2], ["WV", 25, 2, 6, 1], ["MD", 27, 2, 6, 1], ["DE", 29, 1, 6, 1], ["PA", 25, 3, 4, 2],
  ["NJ", 28, 1, 4, 2], ["NY", 25, 3, 2, 2], ["CT", 29, 1, 4, 1], ["RI", 30, 1, 4, 1], ["MA", 28, 3, 3, 1],
  ["VT", 28, 1, 1, 2], ["NH", 29, 1, 1, 2], ["ME", 30, 2, 0, 3], ["AK", 0, 4, 13, 2], ["HI", 5, 2, 15, 1],
];

export const teamFacts = [
  { label: "Owner-run", value: "Phi and Lan", body: "The two owners run the agency and work with clients themselves." },
  { label: "Experience", value: "20+ years", body: "Combined, working in insurance since 2014 and 2015." },
  { label: "Roots", value: "Iowa State", body: "Both owners are Iowa State University graduates." },
];

/** The demo site lives under /demo; the project overview owns the root. */
export const DEMO = "/demo";
export const demo = (path: `/${string}` | `#${string}` | "" = "") => `${DEMO}${path}`;

export const TEAM_PATH = demo("/meet-the-team-1");

export const nav = [
  { href: demo("#coverage"), label: "Coverage" },
  { href: demo("#why"), label: "Why Orchid" },
  { href: demo("#carriers"), label: "Carriers" },
  { href: demo("#states"), label: "States" },
  { href: TEAM_PATH, label: "Team" },
];

/** Fired by a coverage call-to-action so the quote form can preselect that line. */
export const INTEREST_EVENT = "orchid:interest";
