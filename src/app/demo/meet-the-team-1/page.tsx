import type { Metadata } from "next";
import Link from "next/link";
import { EnvelopeSimple, Phone } from "@phosphor-icons/react/dist/ssr";
import { FamilyGallery } from "@/components/family-gallery";
import { Headshot } from "@/components/headshot";
import { HeroBackdrop } from "@/components/hero-backdrop";
import { familyPhotos, team } from "@/lib/media";
import { stagger } from "@/lib/motion";
import { contact, demo, hours, teamFacts } from "@/lib/site";

export const metadata: Metadata = {
  title: "Meet the team",
  description:
    "Meet Phi Dang, Lan Nguyen and Victoria Dicks of Orchid Agency Group Inc., an owner-run insurance brokerage with more than two decades of combined experience.",
};

const h2 = "font-serif text-[clamp(36px,4.4vw,62px)] leading-[1.02] font-medium tracking-[-0.02em] text-balance";

export default function TeamPage() {
  return (
    <>
      <Hero />
      <Members />
      <section id="family" aria-label="Family photos" className="bg-lavender py-[120px]">
        <div className="wrap">
          <FamilyGallery photos={familyPhotos} />
        </div>
      </section>
      <Consultation />
    </>
  );
}

function Hero() {
  return (
    <section className="on-dark relative isolate overflow-hidden bg-midnight pt-[98px] text-paper">
      <HeroBackdrop deep position="50% 45%" />

      <div className="wrap flex flex-col gap-6 pt-24">
        <p className="label animate-fade-up text-orchid-200">Meet the team</p>
        <h1 className="max-w-[1000px] font-serif text-[clamp(46px,7vw,104px)] leading-[0.98] font-medium tracking-[-0.02em]">
          <span className="line-mask">
            <span style={stagger(0)}>The people behind</span>
          </span>
          <span className="line-mask">
            <span style={stagger(1)}>
              <em className="font-normal text-orchid-200">the policies.</em>
            </span>
          </span>
        </h1>
        <p className="max-w-[580px] animate-fade-up text-[19px] text-mist [animation-delay:500ms]">
          An owner-run brokerage: Phi and Lan bring more than two decades of combined insurance experience, and
          Victoria joins them as a sales producer.
        </p>
      </div>

      <dl className="wrap mt-20 grid animate-fade-up grid-cols-[repeat(auto-fit,minmax(min(260px,100%),1fr))] gap-x-8 pb-14 [animation-delay:700ms]">
        {teamFacts.map((fact) => (
          <div key={fact.label} className="flex flex-col gap-2 border-t border-orchid-200/45 pt-[26px] pb-3">
            <dt className="label text-orchid-200">{fact.label}</dt>
            <dd className="font-serif text-[38px] leading-[1.1] font-medium tracking-[-0.02em]">{fact.value}</dd>
            <dd className="text-[15.5px] text-mist">{fact.body}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}

function Members() {
  const link = "inline-flex min-h-11 items-center gap-3 self-start transition-colors duration-150 hover:text-orchid-600";
  return (
    <section aria-label="Team members" className="bg-paper py-[120px]">
      <div className="wrap grid grid-cols-[repeat(auto-fit,minmax(min(340px,100%),1fr))] gap-x-12 gap-y-[72px]">
        {team.map((person, i) => (
          <article
            key={person.name}
            data-reveal
            style={stagger(i * 1.5)}
            className="flex flex-col gap-6 border-t border-ink-900 pt-7"
          >
            <div className="flex flex-wrap justify-between gap-x-6 gap-y-1.5">
              <p className="label text-orchid-600">{person.role}</p>
              <p className="label text-muted">{person.tenure}</p>
            </div>
            <Headshot
              person={person}
              sizes={
                person.circular
                  ? "(min-width: 1180px) 580px, (min-width: 600px) 780px, 150vw"
                  : "(min-width: 1180px) 390px, (min-width: 600px) 520px, 100vw"
              }
              className="max-w-[520px]"
            />
            <h2 className="font-serif text-[clamp(38px,3.4vw,50px)] leading-none font-medium tracking-[-0.02em] text-ink-900">
              {person.name}
            </h2>
            <p className="max-w-[560px] text-body">{person.bio}</p>
            <p className="mt-auto flex flex-col border-t border-line pt-3 font-mono text-sm font-medium text-orchid-950">
              <a href={person.phoneHref} className={link}>
                <Phone size={18} aria-hidden />
                {person.phone}
              </a>
              <a href={`mailto:${person.email}`} className={link}>
                <EnvelopeSimple size={18} aria-hidden />
                {person.email}
              </a>
            </p>
          </article>
        ))}
      </div>
    </section>
  );
}

function Consultation() {
  const points = ["Independent, 20+ carriers", "Personal, commercial and trucking", "Licensed in 14 states"];
  return (
    <section id="quote" aria-labelledby="consultation-heading" className="on-dark bg-midnight py-[110px] text-paper">
      <div className="wrap flex flex-wrap items-center justify-between gap-x-20 gap-y-12">
        <div className="flex flex-[1_1_420px] flex-col gap-[22px]" data-reveal="left">
          <p className="label text-orchid-200">Next step</p>
          <h2 id="consultation-heading" className={`${h2} max-w-[620px]`}>
            Schedule a <em className="font-normal text-orchid-200">free consultation.</em>
          </h2>
          <p className="max-w-[480px] text-lg text-mist">
            Have questions about your coverage options? Talk to Phi, Lan or Victoria and we&apos;ll help you find the right
            protection.
          </p>
        </div>
        <div
          className="flex flex-[0_1_440px] flex-col gap-3.5 rounded-md border border-orchid-200/30 bg-paper/5 p-8"
          data-reveal
          style={stagger(1)}
        >
          <h3 className="font-serif text-[28px] leading-[1.1] font-medium tracking-[-0.02em]">Request a quote</h3>
          <p className="text-[15px] text-mist">No obligation. We reply during office hours: {hours.summary}.</p>
          <Link
            href={demo("#quote")}
            className="mt-2 flex h-[52px] items-center justify-center rounded-sm bg-orchid-200 font-bold text-midnight transition-[transform,background-color] duration-200 hover:-translate-y-0.5 hover:bg-paper"
          >
            Start a quote online
          </Link>
          <a
            href={contact.phoneHref}
            className="flex h-[52px] items-center justify-center rounded-sm border border-orchid-200/60 font-bold transition-[transform,border-color] duration-200 hover:-translate-y-0.5 hover:border-orchid-200"
          >
            Call {contact.phone}
          </a>
          <ul className="label mt-2 flex flex-col gap-2.5 text-[11px] text-mist">
            {points.map((point) => (
              <li key={point} className="flex items-center gap-3">
                <span aria-hidden className="size-[7px] flex-none rotate-45 bg-orchid-400" />
                {point}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
