import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { HeroSlideshow } from "@/components/home/HeroSlideshow";
import { TreatmentMarquee } from "@/components/home/TreatmentMarquee";
import { ConcernExplorer } from "@/components/home/ConcernExplorer";
import { SkinAnalysis } from "@/components/home/SkinAnalysis";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { Accordion } from "@/components/ui/Accordion";
import { Reveal } from "@/components/motion/Reveal";
import { SplitWords } from "@/components/motion/SplitWords";
import { generalFaqs } from "@/data/faqs";
import { categories } from "@/data/treatments";
import { site } from "@/config/site";

const resultPairs = [
  {
    side: "Right side",
    images: [
      { src: "/images/results/right-before.jpg", label: "Before" },
      { src: "/images/results/right-after.jpg", label: "After" },
    ],
  },
  {
    side: "Left side",
    images: [
      { src: "/images/results/left-before.jpg", label: "Before" },
      { src: "/images/results/left-after.jpg", label: "After" },
    ],
  },
];

export default function HomePage() {

  return (
    <>
      <HeroSlideshow />
      <TreatmentMarquee />

      {/* 1. What would you like to change? (what we sell, first) */}
      <section className="section bg-tone-2">
        <div className="container">
          <SectionHeader
            eyebrow="Start with your skin"
            title="What would you like to change?"
            subtitle="Choose the concern that sounds like you to see the treatments and prices for it."
          />
          <div className="mt-16">
            <ConcernExplorer />
          </div>

          {/* A slim way into the full menu, in place of the large category cards */}
          <Reveal y={16}>
            <div className="mx-auto mt-16 max-w-5xl text-center">
              <p className="!text-center font-sans text-[0.72rem] font-medium uppercase tracking-[0.22em] text-eyebrow">Or browse by treatment</p>
              <ul className="mt-5 flex flex-wrap justify-center gap-2.5">
                {categories.map((c) => (
                  <li key={c.slug}>
                    <Link
                      href={`/treatments/${c.slug}`}
                      className="inline-flex rounded-full border border-line bg-bg/60 px-4 py-2 font-sans text-[0.88rem] text-ink transition-colors duration-300 hover:border-ink hover:bg-ink hover:text-bg"
                    >
                      {c.name}
                    </Link>
                  </li>
                ))}
              </ul>
              <Link href="/treatments" className="link-underline mt-7">
                Full menu and prices <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      {/* 2. Start here: how a skin analysis works, with consultation prices */}
      <section className="section overflow-hidden bg-tone">
        <div className="container">
          <SkinAnalysis />
        </div>
      </section>

      {/* 3. Results */}
      <section className="section bg-bg">
        <div className="container">
          <SectionHeader
            eyebrow="Client results"
            title="Real skin, real progress"
            subtitle="The same client, photographed from each side before and after her treatment plan at SKNN LAB."
          />
          {/* One compact row: right side before/after, then left side before/after */}
          <div className="mx-auto mt-14 grid max-w-6xl grid-cols-2 gap-3 md:grid-cols-4 md:gap-5">
            {resultPairs.flatMap((pair, pi) =>
              pair.images.map((r, i) => (
                <Reveal key={r.src} delay={(pi * 2 + i) * 0.08} as="figure" className="group">
                  {/* Full original framing: each photo carries its own BEFORE / AFTER label */}
                  <div className="relative aspect-[1200/846] overflow-hidden rounded-[1rem] shadow-soft md:rounded-[1.25rem]">
                    <Image
                      src={r.src}
                      alt={`Client's skin ${r.label.toLowerCase()} treatment, ${pair.side.toLowerCase()}`}
                      fill
                      sizes="(min-width: 768px) 25vw, 50vw"
                      className="object-cover transition-transform duration-1000 ease-lux group-hover:scale-105"
                    />
                  </div>
                  <figcaption className="mt-2.5 !text-center font-sans text-xs text-text">{pair.side}</figcaption>
                </Reveal>
              )),
            )}
          </div>
          <p className="mx-auto mt-10 max-w-lg !text-center font-sans text-sm text-text/80 [hyphens:manual]">
            Shared with our client&apos;s permission. Results vary from person to person, depending on skin type, concern and aftercare.
          </p>
          <div className="mt-8 text-center">
            <Link href="/treatments" className="btn btn-primary">
              Explore treatments <ArrowRight className="arrow h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* 4. Founder: trust, right after the proof and before the questions */}
      <section className="section overflow-hidden bg-tone">
        <div className="container grid items-center gap-16 lg:grid-cols-12 lg:gap-20">
          <Reveal className="relative mx-auto w-full max-w-[17rem] sm:max-w-md lg:col-span-5">
            <div className="absolute -inset-4 -z-10 rounded-[2.75rem] border border-primary/40" aria-hidden="true" />
            <div className="relative aspect-[1451/2330] overflow-hidden rounded-[2.25rem]">
              <Image
                src="/images/founder/bridget-portrait.jpg"
                alt={`${site.founder.name}, ${site.founder.title} of SKNN LAB`}
                fill
                sizes="(min-width: 1024px) 35vw, 90vw"
                className="object-cover"
              />
            </div>
          </Reveal>
          <div className="lg:col-span-7">
            <Reveal y={12}>
              <p className="eyebrow !text-left">Meet the founder</p>
            </Reveal>
            <blockquote className="mt-6">
              <p className="!text-left font-display text-[2.6rem] leading-[1.08] text-ink [hyphens:manual] md:text-[3.8rem]">
                <SplitWords text="“Your glow is my passion.”" stagger={0.09} />
              </p>
            </blockquote>
            <Reveal delay={0.15}>
              <div className="mt-8 h-px w-16 bg-primary" />
              <p className="mt-8">
                {site.founder.name} started SKNN LAB so that every client gets skincare guided by knowledge and delivered with real care. As Clinical Director, she sets the standard for every treatment you receive here.
              </p>
              <div className="mt-10 flex flex-wrap items-center gap-8">
                <div>
                  <p className="!text-left font-display text-[1.9rem] italic leading-none text-ink">{site.founder.name}</p>
                  <p className="mt-2 !text-left font-sans text-[0.72rem] uppercase tracking-[0.24em] text-eyebrow">{site.founder.title}</p>
                </div>
                <Link href="/about" className="btn btn-ghost">
                  Read our story <ArrowRight className="arrow h-4 w-4" />
                </Link>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* 5. FAQ */}
      <section className="section bg-tone-2">
        <div className="container">
          <SectionHeader
            eyebrow="Good to know"
            title="Your questions, answered"
            subtitle="Can't find what you need? Message us on WhatsApp or call, and we'll be glad to help."
          />
          <Reveal className="mx-auto mt-14 max-w-3xl">
            <Accordion items={generalFaqs} />
          </Reveal>
          <div className="mt-10 text-center">
            <Link href="/contact" className="link-underline">Contact the clinic <ArrowRight className="h-3.5 w-3.5" /></Link>
          </div>
        </div>
      </section>
    </>
  );
}
