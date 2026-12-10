import { useEffect, useState } from 'react';
import { ArrowUpRight, ArrowRight, Images } from 'lucide-react';
import Img from './Img';
import Lightbox from './Lightbox';
import { projects } from '../data/site';
import { useReveal } from '../hooks/useReveal';
import { ScrollTrigger, scrollToTarget } from '../motion/engine';

const bySlug = Object.fromEntries(projects.map((p) => [p.slug, p]));

function ProjectTile({ project, image, aspect, sizes, onOpen, label }) {
  return (
    <button
      type="button"
      onClick={() => onOpen(project)}
      className="group relative block w-full overflow-hidden rounded-[var(--radius-card)] text-left"
      aria-label={`View ${project.title} gallery (${project.images.length} photographs)`}
      data-reveal="image"
      data-cursor="View"
    >
      <span data-parallax="7" className="block">
      <Img
        name={image ?? project.images[0]}
        alt={project.alt}
        sizes={sizes}
        className={`${aspect} size-full object-cover transition-transform duration-[1.4s] ease-[var(--ease-soft)] group-hover:scale-[1.05]`}
      />
      </span>
      <span className="absolute inset-0 bg-gradient-to-t from-ink/80 via-ink/5 to-transparent transition-opacity duration-500 group-hover:from-ink/90" />
      <span className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-5 sm:p-6">
        <span>
          <span className="block text-[0.68rem] font-semibold uppercase tracking-[0.2em] text-paper/70">
            {label ?? project.category}
            {project.location ? ` · ${project.location}` : ''}
          </span>
          <span className="mt-1.5 block font-display text-[1.25rem] leading-tight text-paper sm:text-[1.4rem]">{project.title}</span>
        </span>
        <span className="grid size-10 shrink-0 translate-y-2 place-items-center rounded-full bg-paper text-ink opacity-0 transition duration-500 group-hover:translate-y-0 group-hover:opacity-100 group-focus-visible:translate-y-0 group-focus-visible:opacity-100">
          <ArrowUpRight className="size-4" aria-hidden="true" />
        </span>
      </span>
    </button>
  );
}

const filters = ['All', 'Residential', 'Commercial'];

export default function Portfolio() {
  const [open, setOpen] = useState(null);
  const [showAll, setShowAll] = useState(false);
  const [filter, setFilter] = useState('All');
  useReveal([showAll, filter]);
  useEffect(() => {
    ScrollTrigger.refresh();
  }, [showAll, filter]);

  const list = projects.filter((p) => filter === 'All' || p.category === filter);

  return (
    <section id="projects" aria-labelledby="projects-title" className="py-24 sm:py-32">
      <div className="container-x">
        {/* Editorial asymmetric layout */}
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          <div className="flex flex-col gap-5">
            <div className="pb-4 pt-2 lg:pb-10" data-reveal>
              <p className="eyebrow">Selected works</p>
              <h2 id="projects-title" data-split className="mt-5 text-[clamp(2.1rem,4.4vw,3.6rem)] font-light leading-[1.04]">
                Our portfolio of pioneering design
              </h2>
              <p className="mt-5 max-w-md text-stone">
                Explore selected works that demonstrate our commitment to design excellence, innovation and client
                satisfaction.
              </p>
            </div>
            <ProjectTile
              project={bySlug['residence-mr-mahamood']}
              image="proj1-1"
              aspect="aspect-[4/4.1]"
              sizes="(min-width: 1024px) 31vw, (min-width: 768px) 48vw, 100vw"
              onOpen={setOpen}
            />
          </div>

          <div className="flex flex-col gap-5 lg:pt-16">
            <ProjectTile
              project={bySlug['residence-mr-rajesh']}
              image="rajesh-4"
              aspect="aspect-[4/3.3]"
              sizes="(min-width: 1024px) 31vw, (min-width: 768px) 48vw, 100vw"
              label="Residential interior"
              onOpen={setOpen}
            />
            <ProjectTile
              project={bySlug['dental-care-kondotty']}
              image="proj2-6"
              aspect="aspect-[4/4.4]"
              sizes="(min-width: 1024px) 31vw, (min-width: 768px) 48vw, 100vw"
              label="Commercial interior"
              onOpen={setOpen}
            />
          </div>

          <div className="flex flex-col gap-5 md:col-span-2 md:grid md:grid-cols-2 lg:col-span-1 lg:flex">
            <ProjectTile
              project={bySlug['residence-mr-rafeek']}
              image="proj1-4"
              aspect="aspect-[4/5.2]"
              sizes="(min-width: 1024px) 31vw, (min-width: 768px) 48vw, 100vw"
              onOpen={setOpen}
            />
            <div className="flex flex-col gap-5">
              <ProjectTile
                project={bySlug['residence-dr-monudheen']}
                image="proj2-10"
                aspect="aspect-[4/2.9]"
                sizes="(min-width: 1024px) 31vw, (min-width: 768px) 48vw, 100vw"
                label="Living spaces"
                onOpen={setOpen}
              />
              <button
                type="button"
                onClick={() => {
                  setShowAll((v) => !v);
                  if (!showAll) setTimeout(() => scrollToTarget('#all-projects'), 120);
                }}
                aria-expanded={showAll}
                aria-controls="all-projects"
                className="btn btn-ghost w-full !min-h-14 text-ink"
              >
                {showAll ? 'Show fewer projects' : `View all ${projects.length} projects`}
                <ArrowRight className={`size-4 transition-transform ${showAll ? '-rotate-90' : ''}`} aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>

        {/* All projects, filterable */}
        {showAll && (
          <div id="all-projects" className="mt-20 scroll-mt-28">
            <div className="flex flex-col justify-between gap-5 border-t border-line pt-10 sm:flex-row sm:items-center">
              <h3 className="text-[1.9rem] font-light">All projects</h3>
              <div role="tablist" aria-label="Filter projects" className="flex gap-1 rounded-full border border-line bg-shell p-1">
                {filters.map((f) => (
                  <button
                    key={f}
                    role="tab"
                    type="button"
                    aria-selected={filter === f}
                    onClick={() => setFilter(f)}
                    className={`rounded-full px-4 py-2 text-sm font-medium transition ${filter === f ? 'bg-ink text-paper' : 'text-stone hover:text-ink'}`}
                  >
                    {f}
                  </button>
                ))}
              </div>
            </div>
            <ul className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {list.map((p) => (
                <li key={p.slug}>
                  <button type="button" onClick={() => setOpen(p)} className="group block w-full text-left" data-reveal data-cursor="View">
                    <span className="relative block overflow-hidden rounded-[var(--radius-card)]">
                      <Img
                        name={p.images[0]}
                        alt={p.alt}
                        sizes="(min-width: 1024px) 31vw, (min-width: 640px) 48vw, 100vw"
                        className="aspect-[4/3] size-full object-cover transition-transform duration-[1.2s] ease-[var(--ease-soft)] group-hover:scale-[1.05]"
                      />
                      <span className="absolute right-3 top-3 inline-flex items-center gap-1.5 rounded-full bg-paper/90 px-2.5 py-1 text-xs font-medium backdrop-blur">
                        <Images className="size-3.5" aria-hidden="true" /> {p.images.length}
                      </span>
                    </span>
                    <span className="mt-4 flex items-start justify-between gap-4">
                      <span>
                        <span className="block font-display text-xl">{p.title}</span>
                        <span className="mt-1 block text-sm text-stone">
                          {p.category}
                          {p.location ? ` · ${p.location}` : ''}
                          {p.year ? ` · ${p.year}` : ''}
                        </span>
                      </span>
                      <ArrowUpRight className="mt-1 size-5 shrink-0 text-stone transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-ink" aria-hidden="true" />
                    </span>
                  </button>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>

      {open && <Lightbox project={open} onClose={() => setOpen(null)} />}
    </section>
  );
}
