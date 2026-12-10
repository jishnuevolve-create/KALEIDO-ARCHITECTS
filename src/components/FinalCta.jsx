import { ArrowRight, Phone } from 'lucide-react';
import Img from './Img';
import { site } from '../data/site';

export default function FinalCta() {
  return (
    <section aria-labelledby="cta-title" className="pb-24 sm:pb-32">
      <div className="container-x">
        <div className="relative isolate overflow-hidden rounded-[2rem]" data-scale-in>
          <div data-parallax="10" className="absolute inset-0 -z-10">
          <Img
            name="proj1-5"
            alt="Landscaped stone forecourt of a Kerala residence at blue hour"
            sizes="100vw"
            className="size-full object-cover"
          />
          </div>
          <div className="absolute inset-0 -z-10 bg-[linear-gradient(100deg,rgba(12,12,11,0.82)_0%,rgba(12,12,11,0.55)_50%,rgba(12,12,11,0.25)_100%)]" aria-hidden="true" />
          <div className="flex min-h-[520px] flex-col justify-center px-7 py-16 sm:px-14 lg:px-20">
            <p className="eyebrow !text-sand">Start your project</p>
            <h2 id="cta-title" data-split className="mt-5 max-w-[16ch] text-[clamp(2.3rem,5.4vw,4.4rem)] font-light leading-[1.02] text-paper">
              Your dream space starts with a conversation.
            </h2>
            <p className="mt-5 max-w-lg text-paper/80">
              Let's bring your ideas to life with thoughtful design, creativity and attention to every detail.
            </p>
            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <a href="#contact" className="btn btn-light">
                Get Your Free Quote <ArrowRight className="size-4" aria-hidden="true" />
              </a>
              <a href={site.phoneHref} className="btn btn-ghost text-paper">
                <Phone className="size-4" aria-hidden="true" /> {site.phone}
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
