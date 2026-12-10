import { ArrowRight } from 'lucide-react';
import CountUp from './CountUp';
import Img from './Img';
import { stats, press } from '../data/site';

export default function About() {
  return (
    <section id="about" aria-labelledby="about-title" className="py-24 sm:py-32">
      <div className="container-x">
        <div className="grid gap-14 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-6" data-reveal>
            <p className="eyebrow">About our studio</p>
            <h2 id="about-title" data-split className="mt-5 text-[clamp(2.1rem,4.4vw,3.6rem)] font-light leading-[1.04]">
              Creating spaces that tell <em className="italic">your</em> story
            </h2>
            <div className="mt-7 max-w-xl space-y-4 text-[1.02rem] leading-relaxed text-stone">
              <p>
                Kaleido Architects is a collective of creative architects based in Malappuram, Kerala, specialising in modern
                residential and creative commercial design.
              </p>
              <p data-words className="text-charcoal">
                Like the kaleidoscope we're named after, every project is a new composition of the same honest elements —
                light, climate, material and the people who will live there. We bring architects and artists of different
                generations together to question how homes and cities are made, and to build places that feel rooted in Kerala
                yet distinctly contemporary.
              </p>
            </div>
            <a href="#process" className="group mt-8 inline-flex items-center gap-2 text-sm font-semibold text-ink">
              How we work
              <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
            </a>
          </div>

          <div className="lg:col-span-6 lg:pl-6">
            <dl className="grid grid-cols-2 gap-px overflow-hidden rounded-[var(--radius-card)] border border-line bg-line">
              {stats.map((s, i) => (
                <div key={s.label} className="bg-paper p-6 sm:p-8" data-reveal style={{ '--reveal-delay': `${i * 90}ms` }}>
                  <dt className="sr-only">{s.label}</dt>
                  <dd>
                    <span className="block font-display text-[clamp(2.4rem,5vw,3.75rem)] font-light leading-none text-ink">
                      <CountUp value={s.value} suffix={s.suffix} />
                    </span>
                    <span className="mt-3 block max-w-[18ch] text-sm leading-snug text-stone" aria-hidden="true">
                      {s.label}
                    </span>
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </div>

        {/* Studio image strip */}
        <div className="mt-16 grid gap-4 sm:grid-cols-5">
          <div className="overflow-hidden rounded-[var(--radius-card)] sm:col-span-3" data-reveal="image">
            <div data-parallax="8">
            <Img
              name="proj2-4"
              alt="Verandah with carved granite pillars, timber seating and wooden ceiling"
              sizes="(min-width: 640px) 60vw, 100vw"
              className="aspect-[16/10] size-full object-cover"
            />
            </div>
          </div>
          <div className="flex flex-col justify-between gap-6 rounded-[var(--radius-card)] bg-sand p-7 sm:col-span-2 sm:p-9" data-reveal>
            <p className="font-display text-[1.45rem] font-light italic leading-snug text-charcoal sm:text-[1.7rem]">
              “Design is truly design when it works on the ground and resonates with people.”
            </p>
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-stone">
              From our feature in {press[0].outlet}, iGEN 2019
            </p>
          </div>
        </div>

        {/* Genuine press mentions only */}
        <div className="mt-14 flex flex-col gap-5 border-t border-line pt-8 sm:flex-row sm:items-center sm:gap-10" data-reveal>
          <p className="shrink-0 text-xs font-semibold uppercase tracking-[0.2em] text-stone">As featured in</p>
          <ul className="flex flex-wrap items-center gap-x-10 gap-y-3">
            {press.map((p) => (
              <li key={p.outlet} className="flex items-baseline gap-2">
                <span className="font-display text-lg text-charcoal">{p.outlet}</span>
                <span className="text-xs text-stone">{p.feature}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
