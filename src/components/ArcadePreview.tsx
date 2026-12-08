import React, { useState } from 'react';
import { Activity, Disc3, Gift, RotateCw, Shield, Sparkles, Zap } from 'lucide-react';

interface FlipCardItem {
  id: string;
  title: string;
  subtitle: string;
  badge: string;
  backTitle: string;
  backDescription: string;
  footerLabel: string;
  footerValue: string;
  icon: 'shield' | 'card' | 'pod' | 'box' | 'wheel' | 'activity';
}

const FLIP_CARDS: FlipCardItem[] = [
  {
    id: 'streak-vault',
    title: 'Step Streak Vault',
    subtitle: 'Protect Daily Streaks',
    badge: 'Home Tab',
    backTitle: 'Shields & Streaks',
    backDescription:
      'Track your streak days, best streak, and shields count. Tap +Shield (Ad) to add a shield or Use Shield to protect your streak.',
    footerLabel: 'Feature',
    footerValue: 'Streak Guard',
    icon: 'shield',
  },
  {
    id: 'card-flip',
    title: 'Daily Step Card Flip',
    subtitle: 'Daily Bonus Card',
    badge: 'Home Tab',
    backTitle: 'Daily Card Flip Bonus',
    backDescription:
      'Walk to unlock your Daily Step Card Flip on the Home tab and flip a card for an extra MNT bonus.',
    footerLabel: 'Reward',
    footerValue: 'MNT Bonus',
    icon: 'card',
  },
  {
    id: 'minty-pod',
    title: 'Minty Pod · 2X Steps',
    subtitle: 'Pod Progress Boost',
    badge: 'Home Tab',
    backTitle: 'Halfway Milestone',
    backDescription:
      'Unlock Minty Pod · 2X Steps as you progress through your daily steps and push toward completing your full daily goal.',
    footerLabel: 'Mode',
    footerValue: '2X Steps',
    icon: 'pod',
  },
  {
    id: 'todays-activity',
    title: "Today's Activity",
    subtitle: 'Hourly Chart & MNT',
    badge: 'Home Tab',
    backTitle: 'Earn MNT in Today’s Activity',
    backDescription:
      "View your hourly movement bar chart in Today's Activity and earn MNT after completing your daily target steps.",
    footerLabel: 'Reward',
    footerValue: 'Daily MNT',
    icon: 'activity',
  },
  {
    id: 'mystery-boxes',
    title: 'Daily Mystery Boxes',
    subtitle: 'FREE & Watch Ad Boxes',
    badge: 'Tap to Flip',
    backTitle: '3 Daily Mystery Boxes',
    backDescription:
      'Open 3 Daily Mystery Boxes every day—including 1 FREE box and 2 Watch Ad boxes—for surprise MNT drops.',
    footerLabel: 'Daily Count',
    footerValue: '3 Boxes',
    icon: 'box',
  },
  {
    id: 'spin-wheel',
    title: 'Royal Spin Wheel',
    subtitle: '1 Free Spin Ready',
    badge: 'Tap to Flip',
    backTitle: 'Wheel Slices & Rewards',
    backDescription:
      'Try your luck on the Royal Spin Wheel in Rewards Hub with slices including +2, +5, +8, +15, +25 MNT and 1 Raffle entry.',
    footerLabel: 'Slices',
    footerValue: 'MNT & Raffle',
    icon: 'wheel',
  },
];

export const ArcadePreview: React.FC = () => {
  const [flippedIds, setFlippedIds] = useState<Record<string, boolean>>({});

  const toggleFlip = (id: string) => {
    setFlippedIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <section id="arcade" className="border-y border-[#2B2542]/80 bg-[#120E24] py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-12 max-w-2xl">
          <span className="inline-flex items-center gap-2 rounded-full border border-[#FB7185]/30 bg-[#FB7185]/10 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-[#FB7185]">
            <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
            Tap-to-Flip Cards &amp; Boxes
          </span>
          <h2 className="mt-4 font-display text-3xl font-bold tracking-tight text-[#F8F7FC] sm:text-4xl">
            Flip Cards, Mystery Boxes, Today&apos;s Activity &amp; Spin Wheel
          </h2>
          <p className="mt-3 text-base text-[#A7A2BE]">
            Tap any card—including <span className="text-[#FBBF24]">Daily Mystery Boxes</span> and
            the <span className="text-[#FB7185]">Royal Spin Wheel</span>—to flip it and inspect how
            you earn MNT across Home and Rewards.
          </p>
        </div>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {FLIP_CARDS.map((card) => {
            const isFlipped = Boolean(flippedIds[card.id]);
            return (
              <button
                key={card.id}
                type="button"
                onClick={() => toggleFlip(card.id)}
                aria-pressed={isFlipped}
                aria-label={`${card.title} card. ${isFlipped ? 'Showing details, click to flip back' : 'Click to flip and view details'}`}
                className="perspective-1000 group relative h-64 w-full cursor-pointer text-left focus-visible:outline-none"
              >
                <div
                  className={`preserve-3d relative h-full w-full transition-transform duration-500 ease-out ${
                    isFlipped ? 'rotate-y-180' : ''
                  }`}
                >
                  {/* Front */}
                  <div className="backface-hidden absolute inset-0 flex flex-col justify-between rounded-3xl border border-[#2B2542] bg-[#17122B] p-6 transition-colors group-hover:border-[#FBBF24]/50">
                    <div className="flex items-center justify-between">
                      <span className="rounded-full bg-[#FBBF24]/15 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-[#FBBF24]">
                        {card.badge}
                      </span>
                      <RotateCw
                        className="h-4 w-4 text-[#A7A2BE] transition-transform duration-300 group-hover:rotate-45 group-hover:text-[#FBBF24]"
                        aria-hidden="true"
                      />
                    </div>

                    <div className="my-auto flex flex-col items-center text-center">
                      <div className="mb-3 flex h-14 w-14 items-center justify-center rounded-2xl border border-[#FBBF24]/30 bg-[#241B40] text-[#FBBF24]">
                        {card.icon === 'shield' && <Shield className="h-7 w-7" />}
                        {card.icon === 'card' && <Sparkles className="h-7 w-7 text-[#FB7185]" />}
                        {card.icon === 'pod' && <Zap className="h-7 w-7" />}
                        {card.icon === 'activity' && <Activity className="h-7 w-7 text-[#FB7185]" />}
                        {card.icon === 'box' && <Gift className="h-7 w-7" />}
                        {card.icon === 'wheel' && <Disc3 className="h-7 w-7 text-[#FB7185]" />}
                      </div>
                      <h3 className="font-display text-lg font-bold text-[#F8F7FC]">
                        {card.title}
                      </h3>
                      <p className="mt-1 text-xs text-[#A7A2BE]">{card.subtitle}</p>
                    </div>

                    <div className="text-center text-[11px] font-semibold uppercase tracking-wider text-[#FBBF24]">
                      Tap to Flip &rarr;
                    </div>
                  </div>

                  {/* Back */}
                  <div className="backface-hidden rotate-y-180 absolute inset-0 flex flex-col justify-between rounded-3xl border border-[#FBBF24]/60 bg-gradient-to-br from-[#241B40] to-[#0D0A1A] p-6">
                    <div>
                      <span className="text-[11px] font-bold uppercase tracking-wider text-[#FB7185]">
                        How It Works
                      </span>
                      <h3 className="mt-1 font-display text-lg font-bold text-[#F8F7FC]">
                        {card.backTitle}
                      </h3>
                      <p className="mt-2.5 text-xs leading-relaxed text-[#A7A2BE]">
                        {card.backDescription}
                      </p>
                    </div>

                    <div className="flex items-center justify-between border-t border-[#2B2542] pt-3">
                      <span className="text-xs text-[#A7A2BE]">{card.footerLabel}</span>
                      <span className="font-mono text-xs font-bold text-[#FBBF24]">
                        {card.footerValue}
                      </span>
                    </div>
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
};
