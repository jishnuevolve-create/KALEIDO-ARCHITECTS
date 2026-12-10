import { useLayoutEffect, useRef } from 'react';
import Img from './Img';
import { process } from '../data/site';
import { gsap, MOTION_OK } from '../motion/engine';

/**
 * Sticky stacking cards: each step pins under the header and the next card slides
 * over it, while the card underneath recedes (scales down and dims).
 */
export default function Process() {
  const list = useRef(null);

  useLayoutEffect(() => {
    const mm = gsap.matchMedia();
    mm.add(MOTION_OK, () => {
      const cards = [...list.current.querySelectorAll('[data-card]')];
      cards.slice(0, -1).forEach((card, i) => {
        gsap.to(card.firstElementChild, {
          scale: 0.9 + i * 0.02,
          filter: 'brightness(0.7)',
          ease: 'none',
          scrollTrigger: { trigger: cards[i + 1], start: 'top 80%', end: 'top 20%', scrub: true },
        });
      });
    });
    return () => mm.revert();
  }, []);

  return (
    <section id="process" aria-labelledby="process-title" className="bg-ink py-24 text-paper sm:py-32">
      <div className="container-x grid gap-12 lg:grid-cols-12 lg:gap-10">
        <div className="lg:col-span-4">
          <div className="lg:sticky lg:top-32">
            <p className="eyebrow !text-sand">Our design process</p>
            <h2 id="process-title" data-split className="mt-5 text-[clamp(2.1rem,4.4vw,3.6rem)] font-light leading-[1.04]">
              From vision to reality
            </h2>
            <p className="mt-5 max-w-sm text-paper/65">
              A clear, collaborative path in four stages, so you always know what's happening, what's next and what it will
              cost.
            </p>
            <a href="#contact" className="btn btn-light mt-8">
              Start with step one
            </a>
          </div>
        </div>

        <ol ref={list} className="lg:col-span-8">
          {process.map((step, i) => (
            <li
              key={step.no}
              data-card
              className="sticky mb-8 last:mb-0"
              style={{ top: `calc(6rem + ${i * 1.25}rem)` }}
            >
              <article className="grid origin-top overflow-hidden rounded-[1.75rem] border border-white/10 bg-charcoal will-change-transform sm:grid-cols-[1.1fr_1fr]">
                <div className="relative order-last min-h-56 overflow-hidden sm:order-none sm:min-h-[22rem]">
                  <Img name={step.image} alt={step.alt} sizes="(min-width: 1024px) 34vw, (min-width: 640px) 50vw, 100vw" className="absolute inset-0 size-full object-cover" />
                </div>
                <div className="flex flex-col p-7 sm:p-9">
                  <span className="font-display text-[3.5rem] font-light leading-none text-sand/90 tabular-nums">{step.no}</span>
                  <h3 className="mt-auto pt-8 text-[1.6rem] font-normal leading-tight">{step.title}</h3>
                  <p className="mt-3 leading-relaxed text-paper/65">{step.text}</p>
                </div>
              </article>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
