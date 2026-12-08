import React from 'react';
import { Link } from 'react-router-dom';
import {
  BarChart3,
  CheckCircle2,
  Flame,
  Gift,
  Lock,
  ShieldCheck,
  Smartphone,
  Sparkles,
} from 'lucide-react';
import { FourStepWheel } from '../components/FourStepWheel';
import { AppTabTour } from '../components/AppTabTour';
import { ArcadePreview } from '../components/ArcadePreview';
import { ExploreShowcase } from '../components/ExploreShowcase';

const HOURLY_BARS = [
  { hour: '8a', pct: 28 },
  { hour: '10a', pct: 46 },
  { hour: '12p', pct: 72 },
  { hour: '2p', pct: 38 },
  { hour: '4p', pct: 64 },
  { hour: '6p', pct: 92 },
  { hour: '8p', pct: 54 },
];

export const HomePage: React.FC = () => {
  return (
    <div>
      {/* 1. HERO SECTION */}
      <section className="relative overflow-hidden pb-20 pt-14 sm:pb-24 sm:pt-20">
        <div
          className="pointer-events-none absolute -top-40 left-1/2 h-[420px] w-[720px] -translate-x-1/2 rounded-full bg-gradient-to-r from-[#FBBF24]/15 via-[#F43F5E]/15 to-[#241B40]/30 blur-[120px]"
          aria-hidden="true"
        />

        <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <div className="lg:col-span-7">
            <div className="inline-flex items-center gap-2 rounded-full border border-[#FBBF24]/30 bg-[#FBBF24]/10 px-3.5 py-1.5 text-xs font-bold uppercase tracking-wider text-[#FBBF24]">
              <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
              Minty Move-to-Earn Wellness App
            </div>

            <h1 className="mt-6 font-display text-4xl font-bold leading-[1.08] tracking-tight text-[#F8F7FC] sm:text-5xl lg:text-6xl">
              Walk daily.{' '}
              <span className="bg-gradient-to-r from-[#FBBF24] via-[#F59E0B] to-[#FB7185] bg-clip-text text-transparent">
                Build streaks.
              </span>{' '}
              Earn MNT.
            </h1>

            <p className="mt-5 max-w-xl text-base leading-relaxed text-[#A7A2BE] sm:text-lg">
              Turn your everyday daily steps into MNT rewards, streak shields, mystery boxes,
              spins, and community challenges.
            </p>

            <div className="mt-8">
              <a
                href="https://play.google.com/store"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2.5 rounded-2xl bg-gradient-to-r from-[#FBBF24] to-[#F43F5E] px-7 py-4 text-sm font-bold text-[#0D0A1A] shadow-[0_0_28px_rgba(251,191,36,0.35)] transition-all hover:brightness-110"
              >
                <Smartphone className="h-5 w-5" aria-hidden="true" />
                Get it on Google Play
              </a>
            </div>
          </div>

          {/* Concise Home Visual Card */}
          <div className="lg:col-span-5">
            <div className="animate-pulse-glow relative mx-auto max-w-md rounded-[2rem] border border-[#2B2542] bg-gradient-to-b from-[#241B40] to-[#120E24] p-6 shadow-2xl">
              <div className="flex items-center justify-between">
                <span className="rounded-full bg-[#FBBF24]/15 px-3 py-1 font-mono text-xs font-bold text-[#FBBF24]">
                  MINTY HOME
                </span>
                <span className="font-mono text-xs text-[#A7A2BE]">Daily Steps</span>
              </div>

              <div className="my-7 flex flex-col items-center">
                <div className="relative flex h-44 w-44 items-center justify-center rounded-full border-4 border-[#FBBF24]/55 bg-[#0D0A1A] shadow-[inset_0_0_32px_rgba(244,63,94,0.22)]">
                  <div className="text-center">
                    <p className="font-display text-2xl font-bold text-[#F8F7FC]">Daily Steps</p>
                    <p className="mt-1 text-xs font-semibold uppercase tracking-wider text-[#FBBF24]">
                      Goal Ring
                    </p>
                    <p className="mt-1 font-mono text-[11px] text-[#A7A2BE]">km · kcal</p>
                  </div>
                </div>
              </div>

              <div className="space-y-2.5 rounded-2xl border border-[#2B2542] bg-[#0D0A1A]/85 p-4 text-xs">
                <div className="flex items-center justify-between">
                  <span className="text-[#A7A2BE]">Step Streak Vault</span>
                  <span className="font-bold text-[#FBBF24]">Active</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-[#A7A2BE]">Minty Pod &amp; Mystery Boxes</span>
                  <span className="font-bold text-[#FB7185]">Daily Rewards</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. 4-STEP WHEEL / SCROLL CARDS + SYNCED RIGHT-SIDE PICTURES */}
      <FourStepWheel />

      {/* 3. VISUAL 5-TAB APP TOUR */}
      <AppTabTour />

      {/* 4. TODAY'S ACTIVITY MNT + TAP-TO-FLIP CARDS & BOXES */}
      <ArcadePreview />

      {/* 6. SCROLLABLE PARTNER COUPONS, UNLINKED NETWORKS NOTE & COMMUNITY CHALLENGES */}
      <ExploreShowcase />

      {/* 7. STREAK, TODAY'S ACTIVITY CHART & DAILY TARGET MNT GIFT */}
      <section id="economy" className="border-y border-[#2B2542]/80 bg-[#120E24] py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <span className="inline-flex items-center gap-2 rounded-full border border-[#FBBF24]/30 bg-[#FBBF24]/10 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-[#FBBF24]">
                <Flame className="h-3.5 w-3.5" aria-hidden="true" />
                Streaks, Activity Chart &amp; MNT Gift
              </span>
              <h2 className="mt-4 font-display text-3xl font-bold tracking-tight text-[#F8F7FC] sm:text-4xl">
                Keep Your Streak &amp; Claim Your Daily Target MNT Gift
              </h2>
              <p className="mt-3 text-base leading-relaxed text-[#A7A2BE]">
                Complete your daily steps count to build your walking streak, track your movement
                hour by hour in the <strong className="text-[#F8F7FC]">Today&apos;s Activity</strong>{' '}
                chart, and receive an <strong className="text-[#FBBF24]">MNT gift</strong> after
                completing your daily target steps.
              </p>

              <div className="mt-7 grid gap-4 sm:grid-cols-2">
                <div className="rounded-2xl border border-[#2B2542] bg-[#17122B] p-5">
                  <Flame className="h-5 w-5 text-[#FB7185]" aria-hidden="true" />
                  <h3 className="mt-3 font-display text-base font-bold text-[#F8F7FC]">
                    Daily Streak Building
                  </h3>
                  <p className="mt-1 text-xs leading-relaxed text-[#A7A2BE]">
                    Hit your daily step count consistently to grow your streak and protect it with
                    Streak Shields.
                  </p>
                </div>

                <div className="rounded-2xl border border-[#2B2542] bg-[#17122B] p-5">
                  <Gift className="h-5 w-5 text-[#FBBF24]" aria-hidden="true" />
                  <h3 className="mt-3 font-display text-base font-bold text-[#F8F7FC]">
                    Daily Target MNT Gift
                  </h3>
                  <p className="mt-1 text-xs leading-relaxed text-[#A7A2BE]">
                    Completing your daily target steps unlocks an MNT gift right from your Home
                    activity flow.
                  </p>
                </div>
              </div>
            </div>

            {/* Today's Activity Visual Chart Card */}
            <div className="lg:col-span-6">
              <div className="rounded-3xl border border-[#2B2542] bg-[#17122B] p-6 shadow-2xl sm:p-8">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <BarChart3 className="h-5 w-5 text-[#FBBF24]" aria-hidden="true" />
                    <h3 className="font-display text-lg font-bold text-[#F8F7FC]">
                      Today&apos;s Activity Chart
                    </h3>
                  </div>
                  <span className="rounded-full bg-[#FBBF24]/15 px-3 py-1 text-xs font-bold text-[#FBBF24]">
                    Daily MNT Gift Ready
                  </span>
                </div>

                <div className="mt-8 flex h-44 items-end justify-between gap-3 rounded-2xl border border-[#2B2542] bg-[#0D0A1A] p-5">
                  {HOURLY_BARS.map((bar) => (
                    <div key={bar.hour} className="flex flex-1 flex-col items-center gap-2">
                      <div className="flex h-28 w-full items-end">
                        <div
                          className="w-full rounded-t-lg bg-gradient-to-t from-[#F59E0B] via-[#FBBF24] to-[#FB7185]"
                          style={{ height: `${bar.pct}%` }}
                        />
                      </div>
                      <span className="font-mono text-[10px] text-[#A7A2BE]">{bar.hour}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 8. CLEAN TRUST & PRIVACY SUMMARY */}
      <section id="trust" className="py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="rounded-3xl border border-[#2B2542] bg-[#17122B] p-8 sm:p-12">
            <div className="grid items-center gap-8 lg:grid-cols-12">
              <div className="lg:col-span-7">
                <span className="inline-flex items-center gap-2 rounded-full bg-[#FB7185]/15 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-[#FB7185]">
                  <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
                  Trust &amp; Privacy
                </span>
                <h2 className="mt-4 font-display text-3xl font-bold text-[#F8F7FC]">
                  Your step data stays yours.
                </h2>
                <p className="mt-3 text-base leading-relaxed text-[#A7A2BE]">
                  Minty only reads the daily step counts needed to show your walking progress. We
                  never sell personal health data, do not require background GPS tracking, and give
                  you clear privacy, terms, and account deletion choices.
                </p>

                <div className="mt-6 flex flex-wrap gap-3">
                  <Link
                    to="/privacy"
                    className="inline-flex items-center gap-1.5 rounded-xl border border-[#2B2542] bg-[#0D0A1A] px-4 py-2.5 text-xs font-bold text-[#F8F7FC] transition-colors hover:border-[#FBBF24]/60"
                  >
                    <Lock className="h-3.5 w-3.5 text-[#FBBF24]" aria-hidden="true" />
                    Privacy Policy
                  </Link>
                  <Link
                    to="/terms"
                    className="inline-flex items-center gap-1.5 rounded-xl border border-[#2B2542] bg-[#0D0A1A] px-4 py-2.5 text-xs font-bold text-[#F8F7FC] transition-colors hover:border-[#FBBF24]/60"
                  >
                    Terms &amp; Conditions
                  </Link>
                  <Link
                    to="/delete-account"
                    className="inline-flex items-center gap-1.5 rounded-xl border border-[#2B2542] bg-[#0D0A1A] px-4 py-2.5 text-xs font-bold text-[#A7A2BE] transition-colors hover:border-[#FB7185]/60 hover:text-[#F8F7FC]"
                  >
                    Account &amp; Data Deletion
                  </Link>
                  <a
                    href="mailto:support@minty.bio"
                    className="inline-flex items-center gap-1.5 rounded-xl border border-[#2B2542] bg-[#0D0A1A] px-4 py-2.5 font-mono text-xs font-bold text-[#FBBF24] transition-colors hover:border-[#FBBF24]/60"
                  >
                    support@minty.bio
                  </a>
                </div>
              </div>

              <div className="space-y-3 rounded-2xl border border-[#2B2542] bg-[#0D0A1A] p-6 lg:col-span-5">
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[#FBBF24]" />
                  <p className="text-sm text-[#A7A2BE]">
                    <strong className="text-[#F8F7FC]">Step-Only Access:</strong> Reads daily step
                    counts without tracking background GPS routes.
                  </p>
                </div>
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[#FBBF24]" />
                  <p className="text-sm text-[#A7A2BE]">
                    <strong className="text-[#F8F7FC]">Account Deletion Choice:</strong> Request
                    permanent account and data removal anytime via{' '}
                    <Link to="/delete-account" className="text-[#FBBF24] underline">
                      /delete-account
                    </Link>
                    .
                  </p>
                </div>
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[#FB7185]" />
                  <p className="text-sm text-[#A7A2BE]">
                    <strong className="text-[#F8F7FC]">Clear Terms:</strong> Straightforward
                    user-facing privacy and fair-play policies.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 9. BOTTOM STORE DOWNLOAD CTA */}
      <section id="download" className="pb-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="relative overflow-hidden rounded-[2rem] border border-[#FBBF24]/35 bg-gradient-to-r from-[#17122B] via-[#241B40] to-[#17122B] p-8 text-center sm:p-14">
            <h2 className="font-display text-3xl font-bold text-[#F8F7FC] sm:text-4xl">
              Ready to start walking with Minty?
            </h2>
            <p className="mx-auto mt-3 max-w-xl text-base text-[#A7A2BE]">
              Download Minty on Android to track daily steps, build streaks, and earn MNT rewards.
            </p>
            <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
              <a
                href="https://play.google.com/store"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2.5 rounded-2xl bg-gradient-to-r from-[#FBBF24] to-[#F43F5E] px-7 py-4 text-sm font-bold text-[#0D0A1A] shadow-[0_0_28px_rgba(251,191,36,0.35)] transition-all hover:brightness-110"
              >
                <Smartphone className="h-5 w-5" aria-hidden="true" />
                Get it on Google Play
              </a>
              <Link
                to="/privacy"
                className="rounded-2xl border border-[#2B2542] bg-[#0D0A1A]/85 px-6 py-4 text-sm font-bold text-[#F8F7FC] transition-colors hover:border-[#FBBF24]/50"
              >
                Read Privacy Policy
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
