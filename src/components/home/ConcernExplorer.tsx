import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { concerns } from "@/data/concerns";
import { getTreatment } from "@/data/treatments";
import { Reveal } from "@/components/motion/Reveal";

/** Each concern links to the treatment page of its first recommended treatment. */
function hrefFor(treatmentSlugs: string[]) {
  const first = getTreatment(treatmentSlugs[0]);
  return first ? `/treatments/${first.category}` : "/treatments";
}

/**
 * "What would you like to change?" as a homepage teaser: one photo tile per concern,
 * with a short line. The full treatment lists, prices and Book buttons live on the
 * treatment pages each tile links to.
 */
export function ConcernExplorer() {
  return (
    <div className="grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-3 lg:gap-6">
      {concerns.map((c, i) => (
        <Reveal key={c.slug} delay={(i % 3) * 0.08}>
          <Link
            href={hrefFor(c.treatments)}
            className="group relative block aspect-[4/5] overflow-hidden rounded-[1.25rem] sm:aspect-[4/3] sm:rounded-[1.75rem]"
          >
            <Image
              src={c.image}
              alt=""
              fill
              sizes="(min-width: 1024px) 33vw, 50vw"
              className="object-cover transition-transform duration-[1200ms] ease-lux group-hover:scale-105"
              style={{ objectPosition: c.position }}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[rgba(30,22,17,0.88)] via-[rgba(30,22,17,0.25)] to-transparent" />
            <div className="absolute inset-x-0 bottom-0 p-4 sm:p-6">
              <h3 className="text-[1.25rem] leading-tight !text-white sm:text-[1.9rem]">{c.name}</h3>
              <p className="mt-1.5 hidden !text-left text-[0.93rem] leading-snug !text-white/85 sm:block">{c.line}</p>
              <span className="mt-3 inline-flex items-center gap-1.5 font-sans text-[0.68rem] font-medium uppercase tracking-[0.18em] text-gold transition-colors group-hover:text-white sm:text-xs">
                See treatments <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-500 group-hover:rotate-45" />
              </span>
            </div>
          </Link>
        </Reveal>
      ))}
    </div>
  );
}
