import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, MagnifyingGlass, Phone, Scales, Truck } from "@phosphor-icons/react/dist/ssr";
import { CountUp } from "@/components/count-up";
import { CoverageExplorer } from "@/components/coverage-explorer";
import { Headshot } from "@/components/headshot";
import { HeroBackdrop } from "@/components/hero-backdrop";
import { HeroQuotePanel } from "@/components/hero-quote-panel";
import { OpenStatus } from "@/components/open-status";
import { QuoteForm } from "@/components/quote-form";
import { carriers, owners } from "@/lib/media";
import { stagger } from "@/lib/motion";
import {
  comparison,
  contact,
  coverage,
  hours,
  licensedStateNames,
  licensedStates,
  stateTiles,
  TEAM_PATH,
  whyPoints,
} from "@/lib/site";

const whyIcon = { scales: Scales, magnifier: MagnifyingGlass, truck: Truck };

const h2 = "font-serif text-[clamp(36px,4.4vw,62px)] leading-[1.02] font-medium tracking-[-0.02em] text-balance";
const accent = "font-normal text-orchid-600";
const accentOnDark = "font-normal text-orchid-200";

export default function HomePage() {
  return (
    <>
      <Hero />
      <Carriers />
      <Why />
      <Coverage />
      <Comparison />
      <States />
      <Team />
      <Quote />
    </>
  );
}

function Hero() {
  return (
    <section className="on-dark relative isolate overflow-hidden bg-midnight pt-[98px] text-paper">
      <HeroBackdrop />

      <div className="wrap flex flex-wrap items-center gap-x-16 gap-y-14 pt-16 pb-[76px]">
        <div className="flex min-w-0 flex-[1_1_520px] flex-col gap-[30px]">
          <p className="label flex animate-fade-up items-center gap-3.5 text-orchid-200">
            <span aria-hidden className="h-px w-9 bg-orchid-400" />
            Independent insurance brokerage
          </p>
          <h1 className="font-serif text-[clamp(46px,7.4vw,112px)] leading-[0.94] font-medium tracking-[-0.03em]">
            <span className="line-mask">
              <span style={stagger(0)}>We shop</span>
            </span>
            <span className="line-mask">
              <span style={stagger(1)}>20+ carriers.</span>
            </span>
            <span className="line-mask">
              <span style={stagger(2)}>
                <em className={accentOnDark}>You choose.</em>
              </span>
            </span>
          </h1>
          <p className="max-w-[520px] animate-fade-up text-[19px] leading-[1.55] text-[#d5cbe3] [animation-delay:600ms]">
            Personal, commercial and trucking coverage, shopped across 20+ top-rated carriers by a brokerage built on
            trust, clarity, and results.
          </p>
          <div className="flex animate-fade-up flex-wrap items-center gap-x-[26px] gap-y-3.5 [animation-delay:750ms]">
            <a
              href="#quote"
              className="inline-flex h-14 items-center gap-2.5 rounded-sm bg-orchid-200 px-7 font-bold text-midnight transition-[transform,background-color] duration-200 hover:-translate-y-0.5 hover:bg-paper"
            >
              Get a free quote
              <ArrowRight size={18} weight="bold" aria-hidden />
            </a>
            <a
              href={contact.phoneHref}
              className="inline-flex min-h-11 items-center gap-2.5 font-semibold transition-colors duration-150 hover:text-orchid-200"
            >
              <Phone size={18} className="text-orchid-200" aria-hidden />
              Talk to Phi or Lan, {contact.phone}
            </a>
          </div>
        </div>

        <HeroQuotePanel />
      </div>

      <nav
        aria-label="Coverage"
        className="wrap grid animate-fade-up grid-cols-[repeat(auto-fit,minmax(min(300px,100%),1fr))] gap-x-10 pb-14 [animation-delay:900ms]"
      >
        {coverage.map((line) => (
          <a
            key={line.id}
            href="#coverage"
            className={`group relative flex flex-col gap-2 border-t border-orchid-200/30 py-[26px] transition-transform duration-[350ms] ease-sheet before:absolute before:-top-px before:left-0 before:h-0.5 before:bg-orchid-200 before:transition-[width] before:duration-500 before:ease-sheet hover:-translate-y-1 hover:before:w-full ${
              line.id === "trucking" ? "before:w-12" : "before:w-0"
            }`}
          >
            <span className="label text-orchid-200">{line.audience}</span>
            <span className="flex items-center justify-between gap-3 font-serif text-[30px] leading-[1.1] font-medium">
              {line.title}
              <ArrowUpRight
                size={22}
                className="flex-none text-orchid-200 transition-transform duration-300 ease-sheet group-hover:translate-x-1 group-hover:-translate-y-1"
                aria-hidden
              />
            </span>
            <span className="text-[15px] text-haze">{line.teaser}</span>
          </a>
        ))}
      </nav>

      <span
        aria-hidden
        className="absolute bottom-2 left-1/2 hidden h-[42px] w-[26px] -translate-x-1/2 rounded-[20px] border-[1.5px] border-paper/35 xl:block"
      >
        <span className="absolute top-2 left-1/2 -ml-[1.5px] h-2 w-[3px] animate-cue rounded-[2px] bg-orchid-200" />
      </span>
    </section>
  );
}

function Carriers() {
  return (
    <section id="carriers" aria-labelledby="carriers-heading" className="bg-paper pt-24">
      <div className="wrap flex flex-wrap items-center gap-x-[72px] gap-y-6 pb-[72px]">
        <p
          className="font-serif text-[clamp(120px,15vw,220px)] leading-[0.8] font-medium tracking-[-0.05em] text-orchid-900"
          data-reveal="scale"
        >
          <CountUp to={20} />
          <span className="text-orchid-400">+</span>
        </p>
        <div className="flex min-w-0 flex-[1_1_420px] flex-col gap-[18px]" data-reveal style={stagger(1)}>
          <p className="label text-orchid-600">Brokering power that works for you</p>
          <h2
            id="carriers-heading"
            className="font-serif text-[clamp(32px,3.6vw,50px)] leading-[1.05] font-medium tracking-[-0.02em] text-balance text-ink-900"
          >
            Top-rated carriers, compared side by side so you don&apos;t have to.
          </h2>
          <p className="max-w-[640px] text-body">
            No more chasing quotes. We shop your coverage across 20+ top-rated carriers to secure competitive pricing
            and the right protection for your specific risks.
          </p>
        </div>
      </div>

      <div className="overflow-hidden border-y border-line py-[26px]">
        <div className="flex w-max animate-marquee items-center hover:[animation-play-state:paused]">
          {[false, true].map((copy) => (
            <ul key={String(copy)} aria-hidden={copy || undefined} className="flex h-24 items-center gap-[72px] pr-[72px]">
              {carriers.map((c) => (
                <li key={c.name} className="flex-none">
                  <Image
                    src={c.logo}
                    alt={copy ? "" : c.name}
                    height={c.height}
                    width={Math.round((c.logo.width / c.logo.height) * c.height)}
                    className="opacity-80 grayscale transition-[filter,opacity] duration-300 hover:opacity-100 hover:grayscale-0"
                  />
                </li>
              ))}
            </ul>
          ))}
        </div>
      </div>
    </section>
  );
}

function Why() {
  return (
    <section id="why" aria-label="Why Orchid" className="bg-lavender py-[120px]">
      <div className="wrap flex flex-col items-center gap-[72px]">
        <div className="flex flex-col items-center gap-[26px] text-center" data-reveal>
          <p className="label text-orchid-800">What we stand for</p>
          <p className="max-w-[960px] font-serif text-[clamp(34px,4.6vw,64px)] leading-[1.1] font-normal tracking-[-0.02em] text-pretty text-orchid-950 italic">
            An insurance brokerage built on trust, clarity, and results.
          </p>
        </div>
        <ul className="grid w-full grid-cols-[repeat(auto-fit,minmax(min(320px,100%),1fr))] gap-6">
          {whyPoints.map((point, i) => {
            const Icon = whyIcon[point.icon];
            const dark = point.icon === "truck";
            return (
              <li
                key={point.title}
                data-reveal
                style={stagger(i)}
                className={`flex flex-col gap-4 rounded-md p-9 ${dark ? "bg-orchid-950" : "bg-paper"}`}
              >
                <Icon size={34} weight="light" className={dark ? "text-orchid-200" : "text-orchid-600"} aria-hidden />
                <h3
                  className={`font-serif text-[30px] leading-[1.1] font-medium tracking-[-0.02em] ${
                    dark ? "text-paper" : "text-ink-900"
                  }`}
                >
                  {point.title}
                </h3>
                <p className={dark ? "text-mist" : "text-body"}>{point.body}</p>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}

function Coverage() {
  return (
    <section id="coverage" aria-labelledby="coverage-heading" className="bg-paper py-[120px]">
      <div className="wrap flex flex-col gap-14">
        <div className="flex flex-wrap items-end justify-between gap-x-12 gap-y-5" data-reveal>
          <div className="flex flex-[1_1_560px] flex-col gap-[18px]">
            <p className="label text-orchid-600">Insurance solutions</p>
            <h2 id="coverage-heading" className={`${h2} max-w-[820px] text-ink-900`}>
              Coverage for your business, your livelihood <em className={accent}>and your family.</em>
            </h2>
          </div>
          <p className="flex-[0_1_380px] text-body">Pick a line to see what we place, in plain English.</p>
        </div>
        <div data-reveal>
          <CoverageExplorer />
        </div>
      </div>
    </section>
  );
}

function Comparison() {
  const cell = "border-b border-line px-7 py-6";
  const orchidCell = "border-b border-paper/15 bg-orchid-950 px-7 py-6";
  return (
    <section aria-labelledby="broker-heading" className="on-dark bg-midnight py-[120px] text-paper">
      <div className="wrap flex flex-col gap-14">
        <div className="flex flex-col gap-[18px]" data-reveal>
          <p className="label text-orchid-200">Why a broker</p>
          <h2 id="broker-heading" className={`${h2} max-w-[900px]`}>
            One carrier gives you one price. <em className={accentOnDark}>We bring you the market.</em>
          </h2>
        </div>
        <div className="overflow-x-auto rounded-md" data-reveal>
          <table className="w-full min-w-[680px] border-separate border-spacing-0 overflow-clip rounded-md bg-paper text-left [&_tbody_tr:last-child>*]:border-b-0">
            <thead>
              <tr>
                <th scope="col" className={`label w-[24%] ${cell} py-5 text-slate`}>
                  What matters
                </th>
                <th scope="col" className={`label w-[34%] ${cell} py-5 text-slate`}>
                  Going direct to one carrier
                </th>
                <th scope="col" className={`label w-[42%] ${orchidCell} py-5 text-orchid-200`}>
                  With Orchid
                </th>
              </tr>
            </thead>
            <tbody>
              {comparison.map(([topic, direct, orchid]) => (
                <tr key={topic}>
                  <th scope="row" className={`${cell} font-serif text-2xl leading-[1.2] font-medium text-ink-900`}>
                    {topic}
                  </th>
                  <td className={`${cell} text-slate`}>{direct}</td>
                  <td className={`${orchidCell} font-semibold text-paper`}>{orchid}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}

function States() {
  return (
    <section id="states" aria-labelledby="states-heading" className="bg-surface py-[120px]">
      <div className="wrap flex flex-wrap items-center gap-x-20 gap-y-14">
        <div className="flex flex-[1_1_380px] flex-col gap-[22px]" data-reveal="left">
          <p className="label text-orchid-600">States we serve</p>
          <h2 id="states-heading" className={`${h2} text-ink-900`}>
            Licensed in <em className={accent}>14 states,</em> coast to coast.
          </h2>
          <p className="max-w-[500px] text-body">{licensedStateNames}</p>
          <a
            href="#quote"
            className="self-start font-bold text-orchid-800 underline underline-offset-4 hover:text-orchid-600"
          >
            Check coverage in your state
          </a>
        </div>
        <div className="flex max-w-[760px] min-w-0 flex-[999_1_520px] flex-col gap-[18px]" data-reveal="scale">
          <div
            role="img"
            aria-label="Map of the United States with Orchid's 14 licensed states highlighted"
            className="grid aspect-[32/19] w-full grid-cols-[repeat(32,minmax(0,1fr))] grid-rows-[repeat(17,minmax(0,1fr))] gap-[3px]"
          >
            {stateTiles.map(([code, col, width, row, height]) => (
              <span
                key={code}
                className={`tile ${licensedStates.includes(code) ? "tile-on" : "tile-off"} ${width === 1 ? "tile-narrow" : ""}`}
                style={{ gridColumn: `${col + 1} / span ${width}`, gridRow: `${row + 1} / span ${height}` }}
              >
                {code}
              </span>
            ))}
          </div>
          <p aria-hidden className="label flex flex-wrap gap-x-6 gap-y-2 text-[10.5px] text-slate">
            <span className="inline-flex items-center gap-2">
              <span className="size-3 rounded-[3px] bg-orchid-800" />
              Licensed
            </span>
            <span className="inline-flex items-center gap-2">
              <span className="size-3 rounded-[3px] border border-[#cfc9d8] bg-[#e9e5ee]" />
              Not yet
            </span>
          </p>
        </div>
      </div>
    </section>
  );
}

function Team() {
  return (
    <section id="team" aria-labelledby="team-heading" className="bg-paper py-[120px]">
      <div className="wrap flex flex-col gap-14">
        <div className="flex flex-col gap-[18px]" data-reveal>
          <p className="label text-orchid-600">Meet the team</p>
          <h2 id="team-heading" className={`${h2} max-w-[900px] text-ink-900`}>
            The owners answer the phone. <em className={accent}>That&apos;s the whole model.</em>
          </h2>
          <Link
            href={TEAM_PATH}
            className="self-start font-bold text-orchid-800 underline underline-offset-4 hover:text-orchid-600"
          >
            Meet the whole team
          </Link>
        </div>
        <div className="grid grid-cols-[repeat(auto-fit,minmax(min(520px,100%),1fr))] gap-6">
          {owners.map((person, i) => (
            <article
              key={person.name}
              data-reveal
              style={stagger(i)}
              className="flex flex-wrap gap-8 rounded-md border border-line p-8"
            >
              <div className="max-w-[260px] flex-[1_1_220px]">
                <Headshot person={person} sizes={person.circular ? "390px" : "260px"} />
              </div>
              <div className="flex min-w-0 flex-[999_1_260px] flex-col gap-3">
                {person.since ? <p className="label text-orchid-600">In insurance since {person.since}</p> : null}
                <h3 className="font-serif text-[40px] leading-none font-medium tracking-[-0.02em] text-ink-900">
                  {person.name}
                </h3>
                <p className="font-bold text-orchid-950">{person.role}</p>
                <p className="text-[15.5px] text-body">{person.bio}</p>
                <p className="mt-auto flex flex-wrap gap-x-6 gap-y-1.5 border-t border-line pt-3.5 font-semibold text-orchid-800">
                  <a href={person.phoneHref} className="hover:text-orchid-600">
                    {person.phone}
                  </a>
                  <a href={`mailto:${person.email}`} className="hover:text-orchid-600">
                    {person.email}
                  </a>
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function Quote() {
  const row = "flex items-baseline justify-between gap-4 border-t border-orchid-200/30 py-5";
  const big = "font-serif text-[clamp(22px,2.8vw,38px)] leading-none font-medium";
  return (
    <section
      id="quote"
      aria-labelledby="quote-heading"
      className="on-dark relative overflow-hidden bg-midnight py-[120px] text-paper"
    >
      <div
        aria-hidden
        className="absolute inset-0 bg-[radial-gradient(48%_70%_at_12%_100%,rgb(118_85_162/0.4),rgb(27_19_40/0)_70%)]"
      />
      <div className="wrap relative flex flex-wrap gap-x-20 gap-y-14">
        <div className="flex min-w-0 flex-[1_1_440px] flex-col gap-[26px]" data-reveal="left">
          <p className="label text-orchid-200">Contact us</p>
          <h2
            id="quote-heading"
            className="font-serif text-[clamp(40px,5.2vw,76px)] leading-[0.98] font-medium tracking-[-0.02em] text-balance"
          >
            Schedule a free <em className={accentOnDark}>consultation.</em>
          </h2>
          <p className="max-w-[480px] text-[19px] text-[#d5cbe3]">
            Have questions about your coverage options? Call or email us and we&apos;ll help you find the right
            protection.
          </p>
          <div className="mt-2 flex flex-col">
            <a href={contact.phoneHref} className={`${row} transition-colors duration-150 hover:text-orchid-200`}>
              <span className="label text-orchid-200">Call</span>
              <span className={big}>{contact.phone}</span>
            </a>
            <a href={contact.emailHref} className={`${row} transition-colors duration-150 hover:text-orchid-200`}>
              <span className="label text-orchid-200">Email</span>
              <span className={`${big} min-w-0 break-words`}>{contact.email}</span>
            </a>
            <div className={`${row} flex-wrap gap-y-2 border-b`}>
              <span className="label text-orchid-200">Hours</span>
              <span className="flex flex-col items-end gap-1 text-right">
                <span className="font-semibold">{hours.summary}</span>
                <OpenStatus />
              </span>
            </div>
          </div>
          <p className="text-[15px] text-haze">{hours.weekends}</p>
        </div>

        <div
          className="on-light min-w-0 flex-[1_1_480px] rounded-xl bg-paper p-[clamp(26px,3vw,44px)] text-ink-700"
          data-reveal
          style={stagger(1)}
        >
          <QuoteForm />
        </div>
      </div>
    </section>
  );
}
