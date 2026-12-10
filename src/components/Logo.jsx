import { url } from '../lib/base';

/**
 * Horizontal lockup of the Kaleido logo: the dotted hexagon mark beside the
 * spaced "KΛLEIDO / architects" wordmark, with the green Λ from the original logo.
 */
export default function Logo({ light = false, className = '' }) {
  return (
    <span className={`inline-flex items-center gap-3 ${className}`}>
      <img
        src={url(light ? 'logo-mark-white.png' : 'logo-mark.png')}
        alt=""
        width="40"
        height="42"
        className="h-10 w-auto"
      />
      <span className="flex flex-col leading-none">
        <span
          className={`text-[1.15rem] font-medium tracking-[0.42em] ${light ? 'text-paper' : 'text-ink'}`}
          aria-hidden="true"
        >
          K<span className={light ? 'text-moss-soft' : 'text-moss'}>Λ</span>LEIDO
        </span>
        <span
          className={`mt-1 text-[0.62rem] font-medium tracking-[0.52em] ${light ? 'text-paper/70' : 'text-stone'}`}
          aria-hidden="true"
        >
          architects
        </span>
        <span className="sr-only">Kaleido Architects</span>
      </span>
    </span>
  );
}
