import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, FileText, ShieldCheck, Trash2 } from 'lucide-react';

export const TermsPage: React.FC = () => {
  return (
    <main className="mx-auto max-w-4xl px-4 py-14 sm:px-6 lg:px-8">
      <Link
        to="/"
        className="inline-flex items-center gap-2 text-sm font-semibold text-[#FBBF24] hover:underline"
      >
        <ArrowLeft className="h-4 w-4" aria-hidden="true" />
        Back to Minty Home
      </Link>

      <div className="mt-6 rounded-3xl border border-[#2B2542] bg-[#17122B] p-7 sm:p-10">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2.5 text-xs font-bold uppercase tracking-wider text-[#FB7185]">
            <FileText className="h-4 w-4" aria-hidden="true" />
            Legal &amp; Fair Play
          </div>
          <span className="rounded-full bg-[#241B40] px-3 py-1 text-xs font-semibold text-[#A7A2BE]">
            Effective: December 2026
          </span>
        </div>

        <h1 className="mt-3 font-display text-3xl font-bold text-[#F8F7FC] sm:text-4xl">
          Terms &amp; Conditions
        </h1>

        <div className="mt-8 space-y-8 text-sm leading-relaxed text-[#A7A2BE]">
          {/* 1. Acceptance of Terms & Eligibility */}
          <section>
            <h2 className="font-display text-lg font-bold text-[#F8F7FC]">
              1. Acceptance of Terms &amp; Eligibility
            </h2>
            <p className="mt-2">
              By accessing or using the Minty mobile app or website operated by{' '}
              <strong className="text-[#F8F7FC]">Minty Wellness Labs</strong>, you agree to these
              Terms &amp; Conditions. You must be at least 13 years old (or the minimum legal age
              in your region) to create a Minty account and participate across its features.
            </p>
          </section>

          {/* 2. Account Registration & Security Responsibilities */}
          <section>
            <h2 className="font-display text-lg font-bold text-[#F8F7FC]">
              2. Account Registration &amp; Security Responsibilities
            </h2>
            <p className="mt-2">
              You are responsible for providing accurate registration details, keeping your login
              credentials and personal invite codes secure, and maintaining only one personal Minty
              account. Notify us promptly if you suspect unauthorized access to your account.
            </p>
          </section>

          {/* 3. Daily Step Tracking, Destinations & Today's Activity */}
          <section>
            <h2 className="font-display text-lg font-bold text-[#F8F7FC]">
              3. Daily Step Tracking, Destinations &amp; Today&apos;s Activity
            </h2>
            <p className="mt-2">
              Minty tracks daily steps, distance (<code className="text-[#FBBF24]">km</code>), and
              calories (<code className="text-[#FBBF24]">kcal</code>) on the Home tab. Walkers can
              reach step destinations including{' '}
              <strong className="text-[#F8F7FC]">6,000 steps (6K)</strong>,{' '}
              <strong className="text-[#F8F7FC]">8,000 steps (8K)</strong>, and{' '}
              <strong className="text-[#F8F7FC]">10,000 steps (10K)</strong>. Completing your
              daily full steps goal opens an extra <strong className="text-[#F8F7FC]">MNT</strong>{' '}
              reward activity in <strong className="text-[#F8F7FC]">Today&apos;s Activity</strong>.
            </p>
          </section>

          {/* 4. Streaks, Shields, Card Flip & Mystery Boxes */}
          <section>
            <h2 className="font-display text-lg font-bold text-[#F8F7FC]">
              4. Streaks, Shields, Card Flip &amp; Mystery Boxes
            </h2>
            <p className="mt-2">
              Consistent daily movement builds your streak in the{' '}
              <strong className="text-[#F8F7FC]">Step Streak Vault</strong>, which tracks streak
              days, best streak, shield count, <code className="text-[#FBBF24]">+Shield (Ad)</code>,{' '}
              <code className="text-[#FBBF24]">Use Shield</code>, and streak requirements such as{' '}
              <em>3d Req</em>. Eligible walkers can also use{' '}
              <strong className="text-[#F8F7FC]">Minty Pod · 2X Steps</strong>,{' '}
              <strong className="text-[#F8F7FC]">Daily Step Card Flip</strong>, and{' '}
              <strong className="text-[#F8F7FC]">3 Daily Mystery Boxes</strong> (including a{' '}
              <em>FREE</em> box and optional <em>Watch Ad</em> boxes).
            </p>
          </section>

          {/* 5. Explore Tab: Coupons, Surveys & Playable Mini Games */}
          <section>
            <h2 className="font-display text-lg font-bold text-[#F8F7FC]">
              5. Explore Tab: Coupons, Surveys &amp; Playable Mini Games
            </h2>
            <p className="mt-2">
              The Explore tab includes store discount coupon previews,{' '}
              <strong className="text-[#F8F7FC]">Quick Surveys</strong>, and{' '}
              <strong className="text-[#F8F7FC]">Playable Mini Games</strong> (
              <em>Mint Tap Sprint</em> and <em>Mint Tile Match</em>) subject to daily play limits.
              External partner store affiliate links and additional external survey and mini-game
              networks are not yet linked live. When partner links are connected, clicking a
              partner link may use tracking parameters or cookies for attribution and earn Minty a
              commission at <strong className="text-[#F8F7FC]">no extra cost</strong> to you.
            </p>
          </section>

          {/* 6. Rewards Hub, MNT Ledger & Availability Rules */}
          <section>
            <h2 className="font-display text-lg font-bold text-[#F8F7FC]">
              6. Rewards Hub, MNT Ledger &amp; Availability Rules
            </h2>
            <p className="mt-2">
              The Rewards tab includes the{' '}
              <strong className="text-[#F8F7FC]">Royal Spin Wheel</strong> (including{' '}
              <em>1 Free Spin Ready</em>),{' '}
              <strong className="text-[#F8F7FC]">Weekly Mega Raffle</strong>,{' '}
              <strong className="text-[#F8F7FC]">Voucher Arena</strong>,{' '}
              <strong className="text-[#F8F7FC]">Live MNT Auctions</strong>,{' '}
              <strong className="text-[#F8F7FC]">Community Impact Causes</strong>,{' '}
              <strong className="text-[#F8F7FC]">My Vault</strong> (unlocked voucher codes), and{' '}
              <strong className="text-[#F8F7FC]">Recent MNT Ledger</strong>. These optional
              promotional wellness features involve no real-money wagering or gambling, and
              specific raffles, vouchers, live auctions, and impact causes appear only when active
              and available rather than as constant guarantees.{' '}
              <strong className="text-[#F8F7FC]">MNT</strong> is an in-app wellness reward unit and
              is not an investment or guaranteed financial return.
            </p>
          </section>

          {/* 7. Community Tab: Leaderboards, Step Clubs & Invite Friends */}
          <section>
            <h2 className="font-display text-lg font-bold text-[#F8F7FC]">
              7. Community Tab: Leaderboards, Step Clubs &amp; Invite Friends
            </h2>
            <p className="mt-2">
              Community features include Weekly and All-Time leaderboards,{' '}
              <strong className="text-[#F8F7FC]">Group Challenges / Step Clubs</strong> (such as{' '}
              <em>Weekend 30K Step Club</em> and <em>7-Day 10K Streak</em>), Activity Feed, and{' '}
              <strong className="text-[#F8F7FC]">Invite Friends</strong>, where both you and your
              invited friend earn <strong className="text-[#F8F7FC]">15 MNT</strong> after the
              invited friend walks <strong className="text-[#F8F7FC]">3,000 steps</strong> using
              the invite code.
            </p>
          </section>

          {/* 8. Minty Pro Subscription Terms */}
          <section>
            <h2 className="font-display text-lg font-bold text-[#F8F7FC]">
              8. Minty Pro Subscription Terms
            </h2>
            <p className="mt-2">
              <strong className="text-[#F8F7FC]">Minty Pro</strong> is an optional paid upgrade
              offering an unlimited daily cap, 1.5x earning rate, and an ad-free experience.
              Subscriptions renew automatically through Google Play unless canceled in your Google
              Play Subscriptions settings before the renewal date.
            </p>
          </section>

          {/* 9. Fair Play & Anti-Cheating Policy */}
          <section>
            <h2 className="font-display text-lg font-bold text-[#F8F7FC]">
              9. Fair Play &amp; Anti-Cheating Policy
            </h2>
            <p className="mt-2">
              Step spoofing, bots, mechanical step shakers, emulators, multiple fake accounts, or
              abusing mini-games and referrals are strictly prohibited. Minty reserves the right to
              withhold disputed MNT rewards or suspend accounts that violate Fair Play rules.
            </p>
          </section>

          {/* 10. Limitation of Liability & Termination */}
          <section>
            <h2 className="font-display text-lg font-bold text-[#F8F7FC]">
              10. Limitation of Liability &amp; Termination
            </h2>
            <p className="mt-2">
              Minty provides its wellness and reward features on an &ldquo;as available&rdquo;
              basis and may update or pause individual features over time. Third-party store
              vouchers are subject to the issuing store&apos;s terms. You may stop using Minty and
              delete your account anytime via{' '}
              <Link to="/delete-account" className="font-semibold text-[#FBBF24] underline">
                /delete-account
              </Link>
              . Questions? Contact{' '}
              <a
                href="mailto:support@minty.bio"
                className="font-mono text-[#FBBF24] underline hover:text-[#FB7185]"
              >
                support@minty.bio
              </a>
              .
            </p>
          </section>
        </div>

        <div className="mt-10 flex flex-wrap gap-3 border-t border-[#2B2542] pt-6">
          <Link
            to="/privacy"
            className="inline-flex items-center gap-1.5 rounded-xl border border-[#2B2542] bg-[#120E24] px-4 py-2.5 text-xs font-bold text-[#F8F7FC] hover:border-[#FBBF24]/60"
          >
            <ShieldCheck className="h-3.5 w-3.5 text-[#FBBF24]" aria-hidden="true" />
            Read Privacy Policy
          </Link>
          <Link
            to="/delete-account"
            className="inline-flex items-center gap-1.5 rounded-xl border border-[#2B2542] bg-[#120E24] px-4 py-2.5 text-xs font-bold text-[#FB7185] hover:border-[#FB7185]/60"
          >
            <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
            Account &amp; Data Deletion
          </Link>
        </div>
      </div>
    </main>
  );
};
