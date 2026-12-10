import { useEffect, useState } from 'react';
import { ArrowLeft, ArrowRight, Quote, Star, Tv } from 'lucide-react';
import Img from './Img';
import { press, testimonials } from '../data/site';

function Carousel() {
  const [i, setI] = useState(0);
  const n = testimonials.length;
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (n < 2 || paused || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const t = setInterval(() => setI((v) => (v + 1) % n), 7000);
    return () => clearInterval(t);
  }, [n, paused]);

  const t = testimonials[i];
  return (
    <div
      className="relative rounded-[2rem] bg-shell p-8 sm:p-12"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      aria-roledescription="carousel"
    >
      <Quote className="size-10 text-sand-deep" aria-hidden="true" />
      <figure key={i} className="animate-rise" aria-live="polite">
        {t.rating ? (
          <p className="mt-6 flex gap-1 text-clay" aria-label={`${t.rating} out of 5 stars`}>
            {Array.from({ length: t.rating }).map((_, k) => <Star key={k} className="size-4 fill-current" aria-hidden="true" />)}
          </p>
        ) : null}
        <blockquote className="mt-5 font-display text-[clamp(1.4rem,2.6vw,2.1rem)] font-light leading-snug">“{t.quote}”</blockquote>
        <figcaption className="mt-8 flex items-center gap-4">
          {t.photo && <img src={t.photo} alt="" className="size-12 rounded-full object-cover" loading="lazy" />}
          <span>
            <span className="block font-semibold">{t.name}</span>
            <span className="block text-sm text-stone">{t.project}</span>
          </span>
        </figcaption>
      </figure>
      {n > 1 && (
        <div className="mt-8 flex gap-2">
          <button type="button" onClick={() => setI((i - 1 + n) % n)} aria-label="Previous testimonial" className="grid size-11 place-items-center rounded-full border border-ink/20 hover:border-ink"><ArrowLeft className="size-4" /></button>
          <button type="button" onClick={() => setI((i + 1) % n)} aria-label="Next testimonial" className="grid size-11 place-items-center rounded-full bg-ink text-paper hover:bg-moss"><ArrowRight className="size-4" /></button>
        </div>
      )}
    </div>
  );
}

/**
 * Shows client testimonials when genuine ones are supplied in site.js;
 * always shows the studio's real press recognition.
 */
export default function Testimonials() {
  const hasTestimonials = testimonials.length > 0;
  const [mag, tv] = press;
  return (
    <section id="recognition" aria-labelledby="recognition-title" className="bg-sand/60 py-24 sm:py-32">
      <div className="container-x">
        <div className="max-w-2xl" data-reveal>
          <p className="eyebrow">{hasTestimonials ? 'Testimonials' : 'Recognition'}</p>
          <h2 id="recognition-title" data-split className="mt-5 text-[clamp(2.1rem,4.4vw,3.6rem)] font-light leading-[1.04]">
            {hasTestimonials ? 'What our clients say' : 'Recognised for thoughtful design'}
          </h2>
        </div>

        {hasTestimonials && (
          <div className="mt-12" data-reveal>
            <Carousel />
          </div>
        )}

        <div className="mt-12 grid gap-5 lg:grid-cols-5">
          <article className="grid overflow-hidden rounded-[2rem] bg-paper sm:grid-cols-2 lg:col-span-3" data-reveal>
            <Img name={mag.image} alt={mag.alt} sizes="(min-width: 1024px) 30vw, (min-width: 640px) 50vw, 100vw" className="aspect-[3/4] size-full object-cover object-top" />
            <div className="flex flex-col p-7 sm:p-9">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-moss">{mag.feature}</p>
              <h3 className="mt-3 text-[1.7rem] font-light leading-tight">{mag.outlet}</h3>
              <p className="mt-4 leading-relaxed text-stone">{mag.text}</p>
              <p className="mt-auto pt-8 text-sm text-charcoal">
                <span className="block text-xs uppercase tracking-[0.18em] text-stone">Featured project</span>
                <span className="font-display text-lg italic">The Mere House, Malappuram</span>
              </p>
            </div>
          </article>
          <article className="flex flex-col justify-between gap-10 rounded-[2rem] bg-ink p-7 text-paper sm:p-9 lg:col-span-2" data-reveal style={{ '--reveal-delay': '120ms' }}>
            <span className="grid size-14 place-items-center rounded-full border border-white/20">
              <Tv className="size-6 text-sand" aria-hidden="true" />
            </span>
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-sand">{tv.feature}</p>
              <h3 className="mt-3 text-[1.7rem] font-light leading-tight">{tv.outlet}</h3>
              <p className="mt-4 leading-relaxed text-paper/65">{tv.text}</p>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
