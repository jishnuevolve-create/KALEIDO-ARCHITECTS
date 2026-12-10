import { useLayoutEffect, useRef, useState } from 'react';
import Img from './Img';
import { showcase } from '../data/site';
import { gsap, MOTION_OK } from '../motion/engine';

/**
 * "A closer look": the section pins and the photo strip travels sideways as you
 * scroll down. Each photo also drifts inside its frame for depth.
 * On phones / reduced motion it falls back to a native swipeable strip.
 */
export default function Showcase() {
  const section = useRef(null);
  const track = useRef(null);
  const [active, setActive] = useState(0);

  useLayoutEffect(() => {
    const mm = gsap.matchMedia();
    mm.add(`${MOTION_OK} and (min-width: 768px)`, () => {
      const el = track.current;
      el.classList.add('is-pinned');
      const distance = () => el.scrollWidth - window.innerWidth;

      const tween = gsap.to(el, {
        x: () => -distance(),
        ease: 'none',
        scrollTrigger: {
          trigger: section.current,
          start: 'top top',
          end: () => `+=${distance()}`,
          pin: true,
          scrub: 0.8,
          invalidateOnRefresh: true,
          onUpdate: (self) => setActive(Math.min(showcase.length - 1, Math.round(self.progress * (showcase.length - 1)))),
        },
      });

      el.querySelectorAll('[data-hpar]').forEach((img) => {
        gsap.fromTo(
          img,
          { xPercent: -8 },
          {
            xPercent: 8,
            ease: 'none',
            scrollTrigger: { trigger: img.parentElement, containerAnimation: tween, start: 'left right', end: 'right left', scrub: true },
          },
        );
      });

      gsap.fromTo(
        section.current.querySelector('[data-bar]'),
        { scaleX: 0 },
        { scaleX: 1, ease: 'none', scrollTrigger: { trigger: section.current, start: 'top top', end: () => `+=${distance()}`, scrub: true } },
      );

      return () => el.classList.remove('is-pinned');
    });
    return () => mm.revert();
  }, []);

  return (
    <section ref={section} aria-labelledby="showcase-title" className="relative overflow-hidden bg-ink text-paper md:h-svh">
      <div className="flex h-full flex-col py-20 md:py-0">
        <div className="container-x flex shrink-0 items-end justify-between gap-6 md:pt-[6.5rem]">
          <div>
            <p className="eyebrow !text-sand">A closer look</p>
            <h2 id="showcase-title" data-split className="mt-4 text-[clamp(2rem,4vw,3.4rem)] font-light leading-[1.04]">
              Spaces we've shaped
            </h2>
          </div>
          <p className="hidden font-display text-2xl tabular-nums text-paper/60 md:block" aria-hidden="true">
            <span className="text-paper">{String(active + 1).padStart(2, '0')}</span> / {String(showcase.length).padStart(2, '0')}
          </p>
        </div>

        <ul
          ref={track}
          className="showcase-track no-scrollbar mt-10 flex min-h-0 flex-1 snap-x snap-mandatory gap-4 overflow-x-auto px-[clamp(1rem,4vw,2.5rem)] md:mt-8 md:gap-6 md:pb-6"
        >
          {showcase.map((s, i) => (
            <li key={s.image} className="relative w-[82vw] shrink-0 snap-center md:h-full md:w-[46vw] lg:w-[38vw]" data-cursor="View">
              <figure className="flex h-full flex-col">
                <div className="relative aspect-[4/5] overflow-hidden rounded-[1.5rem] md:aspect-auto md:min-h-0 md:flex-1">
                  <div data-hpar className="absolute inset-y-0 -left-[10%] w-[120%]">
                    <Img name={s.image} alt={s.alt} loading="eager" decoding="async" sizes="(min-width: 1024px) 46vw, (min-width: 768px) 55vw, 82vw" className="size-full object-cover" />
                  </div>
                  <span className="absolute left-4 top-4 rounded-full bg-ink/50 px-3 py-1 text-xs tabular-nums backdrop-blur">
                    {String(i + 1).padStart(2, '0')}
                  </span>
                </div>
                <figcaption className="mt-4 flex items-baseline justify-between gap-4">
                  <span className="font-display text-xl">{s.space}</span>
                  <span className="text-right text-xs text-paper/55">{s.project}</span>
                </figcaption>
              </figure>
            </li>
          ))}
          <li className="hidden w-[18vw] shrink-0 items-center md:flex" aria-hidden="true">
            <span className="font-display text-[clamp(1.4rem,2.4vw,2.2rem)] font-light italic text-paper/50">and every detail in between.</span>
          </li>
        </ul>

        <div className="container-x hidden shrink-0 pb-8 md:block">
          <div className="h-px w-full bg-white/15">
            <div data-bar className="h-px origin-left bg-sand" />
          </div>
        </div>
      </div>
    </section>
  );
}
