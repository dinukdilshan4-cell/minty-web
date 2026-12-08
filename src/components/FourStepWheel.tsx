import React, { useRef, useState } from 'react';
import {
  ChevronDown,
  ChevronUp,
  Coins,
  Compass,
  Disc3,
  Footprints,
  Gift,
  Image as ImageIcon,
  Sparkles,
  Tag,
  Trophy,
  Users,
} from 'lucide-react';

interface WheelStep {
  number: string;
  title: string;
  summary: string;
  badge: string;
  sceneTitle: string;
  sceneItems: string[];
  /** Drop a real app screenshot path here later (e.g. '/screenshots/step-1.png') */
  imageSrc?: string;
}

const WHEEL_STEPS: WheelStep[] = [
  {
    number: 'Step 01',
    title: 'Walk, Flip, Open & Earn in Today’s Activity',
    summary:
      'Complete your daily steps goal to unlock Daily Step Card Flip, power up your Minty Pod, open Daily Mystery Boxes, and earn MNT in Today’s Activity.',
    badge: 'Home Tab',
    sceneTitle: 'Daily Movement & Rewards',
    sceneItems: [
      'Daily Step Card Flip bonus',
      'Minty Pod progress boost',
      'Daily Mystery Boxes (Free & Ad)',
      "MNT earned in Today's Activity",
    ],
  },
  {
    number: 'Step 02',
    title: 'Browse Store Coupons, Surveys & Mini Games',
    summary:
      'Explore stores with coupons to grab everyday items at great discounts, and complete quick surveys and playable mini games to earn MNT.',
    badge: 'Explore Tab',
    sceneTitle: 'Discounts & Quick Play',
    sceneItems: [
      'Stores with discount coupons',
      'Quick in-app surveys for MNT',
      'Short playable mini games',
    ],
  },
  {
    number: 'Step 03',
    title: 'Spin the Wheel, Claim Vouchers & Join Auctions',
    summary:
      'Try your luck with spins to earn MNT, claim store vouchers in the arena, and join live auctions.',
    badge: 'Rewards Tab',
    sceneTitle: 'Spin, Claim & Bid',
    sceneItems: [
      'Royal Spin Wheel for MNT & raffle entries',
      'Store vouchers in Voucher Arena',
      'Live MNT Auctions',
    ],
  },
  {
    number: 'Step 04',
    title: 'Join Communities & Earn Together',
    summary:
      'Team up in walking communities to earn MNT through group challenges and grow together with referral earning.',
    badge: 'Community Tab',
    sceneTitle: 'Walk Together & Refer',
    sceneItems: [
      'Community step clubs & challenges',
      'Weekly & All-Time leaderboards',
      'Referral earning with invite codes',
    ],
  },
];

export const FourStepWheel: React.FC = () => {
  const [activeIndex, setActiveIndex] = useState<number>(0);
  const listRef = useRef<HTMLDivElement | null>(null);
  const wheelLockRef = useRef<number>(0);

  const selectStep = (idx: number) => {
    const clamped = Math.max(0, Math.min(WHEEL_STEPS.length - 1, idx));
    setActiveIndex(clamped);
    const container = listRef.current;
    if (!container) return;
    const card = container.children[clamped] as HTMLElement | undefined;
    if (card) {
      card.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }
  };

  const handleScroll = () => {
    const container = listRef.current;
    if (!container) return;
    const cards = Array.from(container.children) as HTMLElement[];
    const containerCenter = container.scrollTop + container.clientHeight / 2;

    let closestIdx = 0;
    let minDistance = Infinity;
    cards.forEach((card, idx) => {
      const cardCenter = card.offsetTop + card.offsetHeight / 2;
      const distance = Math.abs(containerCenter - cardCenter);
      if (distance < minDistance) {
        minDistance = distance;
        closestIdx = idx;
      }
    });
    setActiveIndex(closestIdx);
  };

  const handleWheel = (e: React.WheelEvent<HTMLDivElement>) => {
    if (Math.abs(e.deltaY) < 12) return;
    const now = Date.now();
    if (now - wheelLockRef.current < 260) return;

    if (e.deltaY > 0 && activeIndex < WHEEL_STEPS.length - 1) {
      e.preventDefault();
      wheelLockRef.current = now;
      selectStep(activeIndex + 1);
    } else if (e.deltaY < 0 && activeIndex > 0) {
      e.preventDefault();
      wheelLockRef.current = now;
      selectStep(activeIndex - 1);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      selectStep(activeIndex + 1);
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      selectStep(activeIndex - 1);
    }
  };

  const activeStep = WHEEL_STEPS[activeIndex];

  return (
    <section id="how-it-works" className="border-t border-[#2B2542]/80 bg-[#120E24] py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-10 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-2 rounded-full border border-[#FBBF24]/30 bg-[#FBBF24]/10 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-[#FBBF24]">
              <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
              How Minty Works
            </span>
            <h2 className="mt-4 font-display text-3xl font-bold text-[#F8F7FC] sm:text-4xl">
              4 Simple Steps From Walking to Rewards
            </h2>
            <p className="mt-2 text-base text-[#A7A2BE]">
              Scroll, swipe, or tap any step on the left to sync the matching Minty picture panel
              on the right.
            </p>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => selectStep(activeIndex - 1)}
              disabled={activeIndex === 0}
              aria-label="Previous step"
              className="rounded-xl border border-[#2B2542] bg-[#17122B] p-2.5 text-[#F8F7FC] transition-colors hover:border-[#FBBF24]/60 disabled:opacity-40"
            >
              <ChevronUp className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={() => selectStep(activeIndex + 1)}
              disabled={activeIndex === WHEEL_STEPS.length - 1}
              aria-label="Next step"
              className="rounded-xl border border-[#2B2542] bg-[#17122B] p-2.5 text-[#F8F7FC] transition-colors hover:border-[#FBBF24]/60 disabled:opacity-40"
            >
              <ChevronDown className="h-4 w-4" />
            </button>
          </div>
        </div>

        <div className="grid items-center gap-8 lg:grid-cols-12">
          {/* Left Scrollable Step Wheel (Zero Visible Scrollbar) */}
          <div
            ref={listRef}
            onScroll={handleScroll}
            onWheel={handleWheel}
            onKeyDown={handleKeyDown}
            className="no-scrollbar max-h-[430px] snap-y snap-mandatory space-y-4 overflow-y-auto py-1 lg:col-span-6"
            aria-label="4-step Minty wheel selector"
          >
            {WHEEL_STEPS.map((step, idx) => {
              const isActive = idx === activeIndex;
              return (
                <button
                  key={step.number}
                  type="button"
                  onClick={() => selectStep(idx)}
                  aria-pressed={isActive}
                  className={`w-full snap-center rounded-3xl border p-6 text-left transition-all duration-300 ${
                    isActive
                      ? 'scale-[1.01] border-[#FBBF24] bg-[#241B40] shadow-[0_0_26px_rgba(251,191,36,0.18)]'
                      : 'border-[#2B2542] bg-[#17122B]/80 opacity-75 hover:border-[#FBBF24]/40 hover:opacity-100'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-xs font-bold uppercase tracking-wider text-[#FBBF24]">
                      {step.number}
                    </span>
                    <span className="rounded-full bg-[#0D0A1A] px-2.5 py-0.5 text-[11px] font-semibold text-[#FB7185]">
                      {step.badge}
                    </span>
                  </div>
                  <h3 className="mt-2 font-display text-lg font-bold text-[#F8F7FC]">
                    {step.title}
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-[#A7A2BE]">{step.summary}</p>
                </button>
              );
            })}
          </div>

          {/* Right Synced Visual / Picture Slot */}
          <div className="lg:col-span-6">
            <div className="rounded-[2rem] border border-[#2B2542] bg-gradient-to-br from-[#241B40] via-[#17122B] to-[#0D0A1A] p-7 shadow-2xl sm:p-9">
              <div className="flex items-center justify-between">
                <span className="rounded-full bg-[#FBBF24]/15 px-3 py-1 font-mono text-xs font-bold text-[#FBBF24]">
                  {activeStep.number} · {activeStep.badge}
                </span>
                <div className="flex gap-1.5" aria-hidden="true">
                  {WHEEL_STEPS.map((s, i) => (
                    <span
                      key={s.number}
                      className={`h-2 rounded-full transition-all ${
                        i === activeIndex ? 'w-6 bg-[#FBBF24]' : 'w-2 bg-[#2B2542]'
                      }`}
                    />
                  ))}
                </div>
              </div>

              {/* Dedicated Picture / App Screenshot Slot */}
              <div className="my-7 flex min-h-[300px] flex-col items-center justify-center overflow-hidden rounded-3xl border border-[#2B2542] bg-[#0D0A1A]/90 p-7 text-center">
                {activeStep.imageSrc ? (
                  <img
                    src={activeStep.imageSrc}
                    alt={`${activeStep.number} — ${activeStep.sceneTitle}`}
                    className="max-h-72 w-auto rounded-2xl object-contain"
                  />
                ) : (
                  <>
                    <div className="mb-4 flex h-20 w-20 items-center justify-center rounded-3xl border border-[#FBBF24]/40 bg-[#241B40] text-[#FBBF24] shadow-[0_0_28px_rgba(251,191,36,0.2)]">
                      {activeIndex === 0 && (
                        <Footprints className="h-10 w-10" aria-hidden="true" />
                      )}
                      {activeIndex === 1 && (
                        <Compass className="h-10 w-10 text-[#FB7185]" aria-hidden="true" />
                      )}
                      {activeIndex === 2 && <Disc3 className="h-10 w-10" aria-hidden="true" />}
                      {activeIndex === 3 && (
                        <Users className="h-10 w-10 text-[#FB7185]" aria-hidden="true" />
                      )}
                    </div>
                    <h4 className="font-display text-2xl font-bold text-[#F8F7FC]">
                      {activeStep.sceneTitle}
                    </h4>
                    <div className="mt-5 grid w-full gap-2.5 sm:grid-cols-2">
                      {activeStep.sceneItems.map((item) => (
                        <div
                          key={item}
                          className="flex items-center gap-2 rounded-xl border border-[#2B2542] bg-[#17122B] px-3.5 py-2.5 text-left text-xs font-medium text-[#F8F7FC]"
                        >
                          {activeIndex === 0 && (
                            <Gift className="h-3.5 w-3.5 shrink-0 text-[#FBBF24]" />
                          )}
                          {activeIndex === 1 && (
                            <Tag className="h-3.5 w-3.5 shrink-0 text-[#FB7185]" />
                          )}
                          {activeIndex === 2 && (
                            <Coins className="h-3.5 w-3.5 shrink-0 text-[#FBBF24]" />
                          )}
                          {activeIndex === 3 && (
                            <Trophy className="h-3.5 w-3.5 shrink-0 text-[#FB7185]" />
                          )}
                          <span>{item}</span>
                        </div>
                      ))}
                    </div>
                    <div className="mt-4 inline-flex items-center gap-1.5 text-[11px] text-[#A7A2BE]">
                      <ImageIcon className="h-3.5 w-3.5 text-[#FBBF24]" aria-hidden="true" />
                      <span>Visual Picture Slot ({activeStep.number})</span>
                    </div>
                  </>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
