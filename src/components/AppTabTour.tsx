import React, { useState } from 'react';
import {
  Activity,
  Award,
  Compass,
  Gift,
  Home,
  Shield,
  Sparkles,
  User,
  Users,
} from 'lucide-react';

type TabId = 'home' | 'explore' | 'rewards' | 'community' | 'profile';

interface AppTabInfo {
  id: TabId;
  label: string;
  icon: React.ComponentType<{ className?: string }>;
  headline: string;
  summary: string;
  highlights: string[];
  /** Drop a real app tab screenshot path here later (e.g. '/screenshots/home-tab.png') */
  screenshotSrc?: string;
}

const APP_TABS: AppTabInfo[] = [
  {
    id: 'home',
    label: 'Home',
    icon: Home,
    headline: 'Daily Steps, Streak Vault, Pod & Mystery Boxes',
    summary:
      'Track your circular daily step ring with distance (km) and calories (kcal), protect streaks in the Step Streak Vault, power up your Minty Pod, and open Daily Mystery Boxes.',
    highlights: [
      'Circular daily step ring with distance (km) and kcal',
      'Step Streak Vault (+Shield Ad, Use Shield & streak tracking)',
      'Minty Pod · 2X Steps & Daily Step Card Flip',
      'Daily Mystery Boxes (FREE box & Watch Ad boxes)',
      "Today's Activity hourly bar chart & daily MNT reward",
    ],
  },
  {
    id: 'explore',
    label: 'Explore',
    icon: Compass,
    headline: 'Stores With Coupons, Surveys & Mini Games',
    summary:
      'Browse stores with coupons to unlock great discounts on everyday items, and complete quick surveys and playable mini games to earn MNT.',
    highlights: [
      'Stores with copyable discount coupons',
      'Quick Surveys to earn MNT on wellness & walking habits',
      'Mint Tap Sprint (10-second tap mini game)',
      'Mint Tile Match (match pairs of Minty icons)',
    ],
  },
  {
    id: 'rewards',
    label: 'Rewards',
    icon: Gift,
    headline: 'Royal Spin Wheel, Voucher Arena & Live Auctions',
    summary:
      'Try your luck on the Royal Spin Wheel, enter the Weekly Mega Raffle, claim store vouchers in the Voucher Arena, join Live MNT Auctions, and view your MNT Vault.',
    highlights: [
      'Category filters: All, Spin & Raffle, Voucher Arena, Live Auctions',
      'Royal Spin Wheel (+2, +5, +8, +15, +25 MNT & 1 Raffle slices)',
      'Weekly Mega Raffle, Voucher Arena & Community Impact Causes',
      'My Vault & recent MNT activity entries',
    ],
  },
  {
    id: 'community',
    label: 'Community',
    icon: Users,
    headline: 'Step Clubs, Group Challenges & Leaderboards',
    summary:
      'Stay motivated with Weekly and All-Time leaderboards, join Step Clubs and Group Challenges, follow the Activity Feed, and earn referral MNT with friends.',
    highlights: [
      'Community Steps & Active Walkers overview',
      'Weekly & All-Time Leaderboard (#1, #2, #3)',
      'Group Challenges & Step Clubs (Weekend 30K Step Club, 7-Day 10K Streak)',
      'Invite Friends for shared referral MNT earning',
    ],
  },
  {
    id: 'profile',
    label: 'Profile',
    icon: User,
    headline: 'Walker Progress, Badges & Minty Pro',
    summary:
      'View your walker rank, total steps, distance, earned MNT, achievement badges, Minty Pro upgrade options, and account & notification preferences.',
    highlights: [
      'Total Steps, Distance & Earned MNT summary',
      'Badges & Achievements (7-Day Streak, Marathoner, 100 MNT Club)',
      'Minty Pro option (Unlimited daily cap · 1.5x rate · Ad-free)',
      'Account Management & Notification Preferences',
    ],
  },
];

export const AppTabTour: React.FC = () => {
  const [activeTab, setActiveTab] = useState<TabId>('home');
  const current = APP_TABS.find((t) => t.id === activeTab) ?? APP_TABS[0];

  return (
    <section id="app-tour" className="border-y border-[#2B2542]/80 bg-[#0D0A1A] py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <span className="inline-flex items-center gap-2 rounded-full border border-[#FBBF24]/30 bg-[#FBBF24]/10 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-[#FBBF24]">
            <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
            See Every App Tab in Pictures
          </span>
          <h2 className="mt-4 font-display text-3xl font-bold tracking-tight text-[#F8F7FC] sm:text-4xl">
            Inside the 5 Minty App Tabs
          </h2>
          <p className="mt-3 text-base text-[#A7A2BE]">
            Select any tab below to preview its real app layout and features.
          </p>
        </div>

        {/* Tab Selector */}
        <div
          role="tablist"
          aria-label="Minty App Tabs"
          className="mt-10 flex flex-wrap items-center justify-center gap-2"
        >
          {APP_TABS.map((tab) => {
            const Icon = tab.icon;
            const isActive = tab.id === activeTab;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveTab(tab.id)}
                className={`inline-flex items-center gap-2 rounded-2xl border px-4 py-2.5 text-xs font-bold transition-all sm:text-sm ${
                  isActive
                    ? 'border-[#FBBF24] bg-gradient-to-r from-[#FBBF24] to-[#F43F5E] text-[#0D0A1A] shadow-[0_0_20px_rgba(251,191,36,0.28)]'
                    : 'border-[#2B2542] bg-[#17122B] text-[#A7A2BE] hover:border-[#FBBF24]/50 hover:text-[#F8F7FC]'
                }`}
              >
                <Icon className="h-4 w-4" aria-hidden="true" />
                {tab.label}
              </button>
            );
          })}
        </div>

        {/* Visual Split: Left Phone Screen Frame + Right Plain Explanation */}
        <div className="mt-10 grid items-center gap-8 rounded-3xl border border-[#2B2542] bg-[#17122B] p-6 sm:p-10 lg:grid-cols-12">
          {/* Phone Frame Mockup */}
          <div className="lg:col-span-5">
            <div className="mx-auto max-w-[300px] rounded-[2rem] border-2 border-[#2B2542] bg-[#0D0A1A] p-5 shadow-2xl">
              <div className="mb-4 flex items-center justify-between text-[11px] text-[#A7A2BE]">
                <span className="font-display font-bold text-[#FBBF24]">
                  minty · {current.label}
                </span>
                <span className="rounded-full bg-[#241B40] px-2 py-0.5 font-mono text-[10px] text-[#F8F7FC]">
                  App Screen
                </span>
              </div>

              {current.screenshotSrc ? (
                <div className="overflow-hidden rounded-2xl border border-[#2B2542] bg-[#120E24]">
                  <img
                    src={current.screenshotSrc}
                    alt={`Minty ${current.label} tab screenshot`}
                    className="h-auto w-full object-cover"
                  />
                </div>
              ) : (
                <>

              {activeTab === 'home' && (
                <div className="space-y-3">
                  <div className="flex flex-col items-center rounded-2xl border border-[#2B2542] bg-[#17122B] p-4">
                    <div className="flex h-24 w-24 flex-col items-center justify-center rounded-full border-4 border-[#FBBF24] bg-[#0D0A1A]">
                      <span className="font-display text-sm font-bold text-[#F8F7FC]">
                        Daily Steps
                      </span>
                      <span className="text-[10px] text-[#A7A2BE]">Goal Ring</span>
                    </div>
                    <div className="mt-3 flex gap-4 font-mono text-[11px] text-[#A7A2BE]">
                      <span>km</span>
                      <span>kcal</span>
                    </div>
                  </div>
                  <div className="rounded-xl border border-[#2B2542] bg-[#120E24] p-3 text-[11px]">
                    <div className="flex justify-between font-semibold text-[#F8F7FC]">
                      <span>Step Streak Vault</span>
                      <span className="text-[#FBBF24]">Shields</span>
                    </div>
                    <p className="mt-1 text-[#A7A2BE]">+Shield (Ad) · Use Shield</p>
                  </div>
                  <div className="rounded-xl border border-[#FBBF24]/30 bg-[#241B40] p-3 text-[11px]">
                    <span className="font-bold text-[#FBBF24]">
                      Minty Pod &amp; Daily Mystery Boxes
                    </span>
                    <p className="mt-0.5 text-[#A7A2BE]">Card Flip · 3 Daily Mystery Boxes</p>
                  </div>
                </div>
              )}

              {activeTab === 'explore' && (
                <div className="space-y-3">
                  <div className="rounded-xl border border-[#2B2542] bg-[#17122B] p-3 text-[11px]">
                    <p className="font-bold text-[#FBBF24]">Stores With Coupons</p>
                    <p className="mt-1 text-[#F8F7FC]">Great discounts on everyday gear</p>
                    <p className="text-[#A7A2BE]">Copy Coupon Code &amp; Shop</p>
                  </div>
                  <div className="rounded-xl border border-[#2B2542] bg-[#120E24] p-3 text-[11px]">
                    <p className="font-bold text-[#FB7185]">Quick Surveys · Earn MNT</p>
                    <p className="mt-1 text-[#A7A2BE]">Short polls for MNT rewards</p>
                  </div>
                  <div className="rounded-xl border border-[#FBBF24]/30 bg-[#241B40] p-3 text-[11px]">
                    <p className="font-bold text-[#FBBF24]">Playable Mini Games</p>
                    <p className="mt-1 text-[#A7A2BE]">Mint Tap Sprint · Mint Tile Match</p>
                  </div>
                </div>
              )}

              {activeTab === 'rewards' && (
                <div className="space-y-3">
                  <div className="rounded-xl border border-[#FBBF24]/40 bg-[#241B40] p-3 text-center text-[11px]">
                    <p className="font-display font-bold text-[#FBBF24]">Rewards Hub</p>
                    <p className="text-[#A7A2BE]">Spin &amp; Raffle · Voucher Arena · Auctions</p>
                  </div>
                  <div className="rounded-xl border border-[#2B2542] bg-[#17122B] p-3 text-[11px]">
                    <p className="font-bold text-[#F8F7FC]">Royal Spin Wheel</p>
                    <p className="mt-1 text-[#FB7185]">1 Free Spin Ready · +2 to +25 MNT</p>
                  </div>
                  <div className="rounded-xl border border-[#2B2542] bg-[#120E24] p-3 text-[11px]">
                    <p className="font-bold text-[#F8F7FC]">My Vault &amp; MNT History</p>
                    <p className="mt-1 text-[#A7A2BE]">Vouchers · Card Flip · Mystery Boxes</p>
                  </div>
                </div>
              )}

              {activeTab === 'community' && (
                <div className="space-y-3">
                  <div className="rounded-xl border border-[#2B2542] bg-[#17122B] p-3 text-[11px]">
                    <p className="font-bold text-[#FBBF24]">Weekly &amp; All-Time Ranks</p>
                    <p className="mt-1 text-[#A7A2BE]">Leaderboard #1, #2, #3 &amp; Activity Feed</p>
                  </div>
                  <div className="rounded-xl border border-[#FB7185]/35 bg-[#241B40] p-3 text-[11px]">
                    <p className="font-bold text-[#FB7185]">Invite Friends · Earn MNT</p>
                    <p className="mt-1 text-[#A7A2BE]">Shared referral earning with invite code</p>
                  </div>
                  <div className="rounded-xl border border-[#2B2542] bg-[#120E24] p-3 text-[11px]">
                    <p className="font-bold text-[#F8F7FC]">Group Challenges &amp; Step Clubs</p>
                    <p className="mt-1 text-[#A7A2BE]">Weekend 30K Step Club · 7-Day 10K Streak</p>
                  </div>
                </div>
              )}

              {activeTab === 'profile' && (
                <div className="space-y-3">
                  <div className="flex items-center gap-3 rounded-xl border border-[#2B2542] bg-[#17122B] p-3 text-[11px]">
                    <div className="flex h-9 w-9 items-center justify-center rounded-full bg-[#241B40] text-[#FBBF24]">
                      <Award className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <div>
                      <p className="font-bold text-[#F8F7FC]">Walker Profile &amp; Stats</p>
                      <p className="text-[#A7A2BE]">Total Steps · Distance · Earned MNT</p>
                    </div>
                  </div>
                  <div className="rounded-xl border border-[#2B2542] bg-[#120E24] p-3 text-[11px]">
                    <p className="font-bold text-[#F8F7FC]">Badges &amp; Achievements</p>
                    <p className="mt-1 text-[#A7A2BE]">7-Day Streak · Marathoner · 100 MNT Club</p>
                  </div>
                  <div className="rounded-xl border border-[#FBBF24]/35 bg-[#241B40] p-3 text-[11px]">
                    <p className="font-bold text-[#FBBF24]">Upgrade to Minty Pro</p>
                    <p className="mt-1 text-[#A7A2BE]">Unlimited cap · 1.5x rate · Ad-free</p>
                  </div>
                </div>
              )}
                </>
              )}

              {/* Bottom Tab Bar Preview */}
              <div className="mt-4 grid grid-cols-5 border-t border-[#2B2542] pt-3 text-center text-[9px]">
                {APP_TABS.map((t) => {
                  const TabIcon = t.icon;
                  return (
                    <span
                      key={t.id}
                      className={`flex flex-col items-center gap-1 ${
                        t.id === activeTab ? 'font-bold text-[#FBBF24]' : 'text-[#A7A2BE]'
                      }`}
                    >
                      <TabIcon className="h-3.5 w-3.5" aria-hidden="true" />
                      {t.label}
                    </span>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Right Explanation */}
          <div className="lg:col-span-7">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#241B40] px-3 py-1 text-xs font-bold text-[#FB7185]">
              <Activity className="h-3.5 w-3.5" aria-hidden="true" />
              {current.label} Tab Guide
            </span>
            <h3 className="mt-3 font-display text-2xl font-bold text-[#F8F7FC] sm:text-3xl">
              {current.headline}
            </h3>
            <p className="mt-3 text-sm leading-relaxed text-[#A7A2BE] sm:text-base">
              {current.summary}
            </p>

            <ul className="mt-6 space-y-3">
              {current.highlights.map((item) => (
                <li key={item} className="flex items-start gap-3 text-sm text-[#F8F7FC]">
                  <Shield className="mt-0.5 h-4 w-4 shrink-0 text-[#FBBF24]" aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
};
