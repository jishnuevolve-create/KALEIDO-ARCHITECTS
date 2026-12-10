import { useEffect, useRef, useState } from 'react';
import { ArrowLeft, ArrowRight, Check } from 'lucide-react';
import Img from './Img';
import { services } from '../data/site';

export default function Services() {
  const track = useRef(null);
  const [edges, setEdges] = useState({ start: true, end: false });

  const update = () => {
    const el = track.current;
    if (!el) return;
    setEdges({ start: el.scrollLeft < 8, end: el.scrollLeft + el.clientWidth >= el.scrollWidth - 8 });
  };

  useEffect(() => {
    update();
    window.addEventListener('resize', update);
    return () => window.removeEventListener('resize', update);
  }, []);

  const scroll = (dir) => {
    const el = track.current;
    const card = el?.querySelector('li');
    if (!el || !card) return;
    el.scrollBy({ left: dir * (card.offsetWidth + 20), behavior: 'smooth' });
  };

  const noOverflow = edges.start && edges.end;

  return (
    <section id="services" aria-labelledby="services-title" className="bg-shell py-24 sm:py-32">
      <div className="container-x">
        <div className="flex flex-col gap-8 sm:flex-row sm:items-end sm:justify-between">
          <div data-reveal>
            <p className="eyebrow">Services we provide</p>
            <h2 id="services-title" data-split className="mt-5 text-[clamp(2.1rem,4.4vw,3.6rem)] font-light leading-[1.04]">
              Our expertise, your vision
            </h2>
            <p className="mt-4 max-w-lg text-stone">
              Thoughtfully designed spaces that balance aesthetics, functionality and timeless appeal.
            </p>
          </div>
          <div className={`flex gap-2 ${noOverflow ? 'invisible' : ''}`}>
            <button
              type="button"
              onClick={() => scroll(-1)}
              disabled={edges.start}
              aria-label="Previous service"
              aria-controls="services-track"
              className="grid size-12 place-items-center rounded-full border border-ink/20 text-ink transition hover:border-ink disabled:opacity-35 disabled:hover:border-ink/20"
            >
              <ArrowLeft className="size-5" />
            </button>
            <button
              type="button"
              onClick={() => scroll(1)}
              disabled={edges.end}
              aria-label="Next service"
              aria-controls="services-track"
              className="grid size-12 place-items-center rounded-full bg-ink text-paper transition hover:bg-moss disabled:opacity-35 disabled:hover:bg-ink"
            >
              <ArrowRight className="size-5" />
            </button>
          </div>
        </div>
      </div>

      <div className="container-x mt-12">
        <ul
          id="services-track"
          ref={track}
          data-stagger
          onScroll={update}
          className="no-scrollbar -mx-[clamp(1rem,4vw,2.5rem)] flex snap-x snap-mandatory gap-5 overflow-x-auto scroll-px-[clamp(1rem,4vw,2.5rem)] px-[clamp(1rem,4vw,2.5rem)] pb-2"
        >
          {services.map((s) => (
            <li
              key={s.no}
              className="w-[82%] shrink-0 snap-start sm:w-[46%] lg:w-[calc((100%-3.75rem)/4)]"
            >
              <article className="group flex h-full flex-col">
                <div className="relative overflow-hidden rounded-[var(--radius-card)]">
                  <Img
                    name={s.image}
                    alt={s.alt}
                    sizes="(min-width: 1024px) 25vw, (min-width: 640px) 46vw, 82vw"
                    className="aspect-[4/4.6] size-full object-cover transition-transform duration-[1.2s] ease-[var(--ease-soft)] group-hover:scale-[1.06]"
                  />
                  <span className="absolute left-4 top-4 rounded-full bg-paper/90 px-3 py-1 text-xs font-bold tabular-nums backdrop-blur">
                    {s.no}
                  </span>
                  <div className="absolute inset-0 flex items-end bg-gradient-to-t from-ink/85 via-ink/30 to-transparent p-5 opacity-0 transition-opacity duration-500 group-hover:opacity-100 group-focus-within:opacity-100">
                    <ul className="space-y-1.5 text-[0.82rem] text-paper/90">
                      {s.points.map((p) => (
                        <li key={p} className="flex gap-2">
                          <Check className="mt-0.5 size-3.5 shrink-0 text-sand" aria-hidden="true" />
                          {p}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
                <h3 className="mt-5 text-[1.45rem] font-normal">{s.title}</h3>
                <p className="mt-2 text-[0.92rem] leading-relaxed text-stone">{s.summary}</p>
              </article>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
