import { useLayoutEffect, useRef } from 'react';
import { ArrowRight, ArrowDown } from 'lucide-react';
import Img from './Img';
import { gsap, SplitText, MOTION_OK } from '../motion/engine';

export default function Hero() {
  const section = useRef(null);
  const card = useRef(null);
  const media = useRef(null);
  const content = useRef(null);
  const title = useRef(null);

  useLayoutEffect(() => {
    const mm = gsap.matchMedia();
    mm.add(MOTION_OK, () => {
      // Intro: the photo frame opens up, then the headline rises line by line.
      // Lines are split only after the webfont loads, so line breaks are measured correctly.
      let split;
      let cancelled = false;
      gsap.set(card.current, { clipPath: 'inset(12% 10% 12% 10% round 2rem)' });
      gsap.set(content.current, { autoAlpha: 0 });
      const fontsReady = Promise.race([document.fonts?.ready ?? Promise.resolve(), new Promise((r) => setTimeout(r, 800))]);
      fontsReady.then(() => {
        if (cancelled) return;
        gsap.set(content.current, { autoAlpha: 1 });
        split = SplitText.create(title.current, { type: 'lines', mask: 'lines', linesClass: 'split-line' });
        gsap
          .timeline({ defaults: { ease: 'expo.out' } })
          .to(card.current, { clipPath: 'inset(0% 0% 0% 0% round 2rem)', duration: 1.6, ease: 'expo.inOut' })
          .from(split.lines, { yPercent: 115, duration: 1.3, stagger: 0.1 }, '-=0.75')
          .from('[data-hero-fade]', { y: 30, opacity: 0, duration: 1.1, stagger: 0.1 }, '-=1');
      });

      // Scroll-out: card recedes, photo drifts slower than the page, copy lifts away.
      const out = gsap.timeline({
        scrollTrigger: { trigger: section.current, start: 'top top', end: 'bottom top', scrub: true },
      });
      out.to(card.current, { scale: 0.92, borderRadius: '3rem', ease: 'none' }, 0)
        .to(media.current, { yPercent: 22, ease: 'none' }, 0)
        .to(content.current, { yPercent: -18, opacity: 0, ease: 'none' }, 0);

      return () => {
        cancelled = true;
        split?.revert();
      };
    });
    return () => mm.revert();
  }, []);

  return (
    <section ref={section} id="top" aria-labelledby="hero-title" className="pt-[5.25rem]">
      <div className="container-x">
        <div ref={card} className="relative isolate origin-top overflow-hidden rounded-[1.75rem] bg-ink will-change-transform sm:rounded-[2rem]">
          <div ref={media} className="absolute inset-0 -z-10 will-change-transform">
            <Img
              name="proj2-1"
              priority
              alt="Contemporary residence by Kaleido Architects with a wide, warmly lit portico at twilight"
              className="animate-hero-zoom size-full scale-110 object-cover object-[60%_50%]"
            />
          </div>
          <div
            className="absolute inset-0 -z-10 bg-[linear-gradient(180deg,rgba(10,10,9,0.4)_0%,rgba(10,10,9,0.1)_22%,rgba(10,10,9,0.55)_50%,rgba(10,10,9,0.88)_100%)] sm:bg-[linear-gradient(90deg,rgba(10,10,9,0.72)_0%,rgba(10,10,9,0.25)_55%,rgba(10,10,9,0)_80%),linear-gradient(0deg,rgba(10,10,9,0.55)_0%,rgba(10,10,9,0)_45%)]"
            aria-hidden="true"
          />

          <div ref={content} className="flex min-h-[calc(100svh-6.5rem)] max-h-[900px] flex-col justify-end p-6 pb-8 sm:min-h-[640px] sm:p-10 lg:p-14">
            <p data-hero-fade className="text-[0.72rem] font-semibold uppercase tracking-[0.24em] text-paper/80">
              Architecture & Interiors · Malappuram, Kerala
            </p>
            <h1
              ref={title}
              id="hero-title"
              className="mt-4 max-w-[14ch] text-[clamp(2.6rem,7vw,5.6rem)] font-light leading-[0.98] text-paper"
            >
              Designing Spaces That <em className="font-normal italic text-sand">Inspire</em> &amp; Endure
            </h1>
            <p data-hero-fade className="mt-5 max-w-xl text-[0.98rem] leading-relaxed text-paper/80 sm:text-[1.05rem]">
              We transform visions into timeless homes and interiors, blending innovative design with functional elegance to
              create spaces that reflect the way you live.
            </p>
            <div data-hero-fade className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
              <a href="#contact" className="btn btn-light">
                Schedule a Free Consultation <ArrowRight className="size-4" aria-hidden="true" />
              </a>
              <a href="#projects" className="btn btn-ghost text-paper">
                Explore Our Projects
              </a>
            </div>

            <div data-hero-fade className="mt-10 flex items-end justify-between gap-6 border-t border-white/15 pt-5 text-paper/70">
              <p className="text-xs">
                <span className="text-paper">Residence for Dr Monudheen</span>
                <span className="mx-2 opacity-50">/</span>Residential
              </p>
              <a href="#about" className="hidden items-center gap-2 text-xs hover:text-paper sm:inline-flex">
                Scroll to discover <ArrowDown className="size-3.5 motion-safe:animate-bounce" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
