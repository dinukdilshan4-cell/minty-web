import React from 'react';
import { Award } from 'lucide-react';

interface PictureTile {
  id: string;
  title: string;
  caption: string;
  /** Optional real image path (e.g. '/screenshots/explore-coupons.png') */
  imageSrc?: string;
  visual: React.ReactNode;
}

const EXPLORE_PICTURES: PictureTile[] = [
  {
    id: 'coupons',
    title: 'Big Discount Store Coupons',
    caption: 'Participating stores offering big discount coupons.',
    visual: (
      <svg viewBox="0 0 320 190" className="h-full w-full" aria-hidden="true">
        <defs>
          <linearGradient id="couponGrad" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#FBBF24" />
            <stop offset="100%" stopColor="#F43F5E" />
          </linearGradient>
        </defs>
        <rect width="320" height="190" rx="18" fill="#0D0A1A" />
        <rect x="28" y="34" width="264" height="122" rx="16" fill="#17122B" stroke="#2B2542" strokeWidth="2" />
        <circle cx="28" cy="95" r="14" fill="#0D0A1A" />
        <circle cx="292" cy="95" r="14" fill="#0D0A1A" />
        <line x1="112" y1="44" x2="112" y2="146" stroke="#2B2542" strokeWidth="2" strokeDasharray="6 6" />
        <rect x="52" y="70" width="40" height="40" rx="10" fill="url(#couponGrad)" />
        <path d="M64 90 L72 98 L84 82" stroke="#0D0A1A" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" fill="none" />
        <rect x="132" y="64" width="120" height="14" rx="7" fill="#F8F7FC" opacity="0.9" />
        <rect x="132" y="88" width="84" height="10" rx="5" fill="#A7A2BE" opacity="0.55" />
        <rect x="132" y="110" width="96" height="22" rx="8" fill="url(#couponGrad)" />
      </svg>
    ),
  },
  {
    id: 'surveys',
    title: 'External Surveys',
    caption: 'From external networks (still not connected yet).',
    visual: (
      <svg viewBox="0 0 320 190" className="h-full w-full" aria-hidden="true">
        <rect width="320" height="190" rx="18" fill="#0D0A1A" />
        <rect x="44" y="24" width="232" height="142" rx="16" fill="#17122B" stroke="#2B2542" strokeWidth="2" />
        <circle cx="78" cy="64" r="11" fill="#FBBF24" />
        <rect x="102" y="57" width="144" height="14" rx="7" fill="#F8F7FC" opacity="0.85" />
        <circle cx="78" cy="100" r="11" fill="#241B40" stroke="#FB7185" strokeWidth="2.5" />
        <rect x="102" y="93" width="122" height="14" rx="7" fill="#A7A2BE" opacity="0.6" />
        <circle cx="78" cy="136" r="11" fill="#241B40" stroke="#2B2542" strokeWidth="2" />
        <rect x="102" y="129" width="102" height="14" rx="7" fill="#A7A2BE" opacity="0.4" />
      </svg>
    ),
  },
  {
    id: 'minigames',
    title: 'External Mini Games',
    caption: 'Mint Tap Sprint & Mint Tile Match (still not connected yet).',
    visual: (
      <svg viewBox="0 0 320 190" className="h-full w-full" aria-hidden="true">
        <defs>
          <linearGradient id="gameGrad" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#FBBF24" />
            <stop offset="100%" stopColor="#FB7185" />
          </linearGradient>
        </defs>
        <rect width="320" height="190" rx="18" fill="#0D0A1A" />
        <rect x="34" y="26" width="252" height="138" rx="20" fill="#17122B" stroke="#2B2542" strokeWidth="2" />
        <rect x="64" y="48" width="44" height="44" rx="12" fill="url(#gameGrad)" />
        <rect x="118" y="48" width="44" height="44" rx="12" fill="#241B40" stroke="#FBBF24" strokeWidth="2" />
        <rect x="64" y="100" width="44" height="44" rx="12" fill="#241B40" stroke="#FB7185" strokeWidth="2" />
        <rect x="118" y="100" width="44" height="44" rx="12" fill="url(#gameGrad)" />
        <circle cx="224" cy="95" r="34" fill="#241B40" stroke="#FBBF24" strokeWidth="3" />
        <circle cx="224" cy="95" r="15" fill="#FB7185" />
      </svg>
    ),
  },
  {
    id: 'community',
    title: 'Community Challenges & Invites',
    caption: 'Step clubs, group challenges, and shared referral earning.',
    visual: (
      <svg viewBox="0 0 320 190" className="h-full w-full" aria-hidden="true">
        <defs>
          <linearGradient id="commGrad" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#FBBF24" />
            <stop offset="100%" stopColor="#F43F5E" />
          </linearGradient>
        </defs>
        <rect width="320" height="190" rx="18" fill="#0D0A1A" />
        <rect x="34" y="28" width="252" height="134" rx="18" fill="#17122B" stroke="#2B2542" strokeWidth="2" />
        <circle cx="112" cy="76" r="20" fill="#241B40" stroke="#FBBF24" strokeWidth="2.5" />
        <circle cx="160" cy="68" r="24" fill="url(#commGrad)" />
        <circle cx="208" cy="76" r="20" fill="#241B40" stroke="#FB7185" strokeWidth="2.5" />
        <rect x="78" y="114" width="164" height="14" rx="7" fill="#241B40" />
        <rect x="78" y="114" width="118" height="14" rx="7" fill="url(#commGrad)" />
      </svg>
    ),
  },
];

export const ExploreShowcase: React.FC = () => {
  return (
    <section id="explore" className="py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <span className="inline-flex items-center gap-2 rounded-full border border-[#FBBF24]/30 bg-[#FBBF24]/10 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-[#FBBF24]">
            <Award className="h-3.5 w-3.5" aria-hidden="true" />
            Explore &amp; Community Pictures
          </span>
          <h2 className="mt-4 font-display text-3xl font-bold tracking-tight text-[#F8F7FC] sm:text-4xl">
            Coupons, Surveys, Mini Games &amp; Challenges
          </h2>
        </div>

        <div className="mt-10 grid gap-6 sm:grid-cols-2">
          {EXPLORE_PICTURES.map((item) => (
            <figure
              key={item.id}
              className="overflow-hidden rounded-3xl border border-[#2B2542] bg-[#17122B] p-4"
            >
              <div className="aspect-[16/9] w-full overflow-hidden rounded-2xl bg-[#0D0A1A]">
                {item.imageSrc ? (
                  <img
                    src={item.imageSrc}
                    alt={item.title}
                    className="h-full w-full object-cover"
                  />
                ) : (
                  item.visual
                )}
              </div>
              <figcaption className="mt-3 px-1">
                <p className="font-display text-base font-bold text-[#F8F7FC]">{item.title}</p>
                <p className="mt-0.5 text-xs text-[#A7A2BE]">{item.caption}</p>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
};
