import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, Lock, ShieldCheck, Trash2 } from 'lucide-react';

export const PrivacyPage: React.FC = () => {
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
          <div className="flex items-center gap-2.5 text-xs font-bold uppercase tracking-wider text-[#FBBF24]">
            <ShieldCheck className="h-4 w-4" aria-hidden="true" />
            Google Play Store &amp; Partner Compliance
          </div>
          <span className="rounded-full bg-[#241B40] px-3 py-1 text-xs font-semibold text-[#A7A2BE]">
            Effective: December 2026
          </span>
        </div>

        <h1 className="mt-3 font-display text-3xl font-bold text-[#F8F7FC] sm:text-4xl">
          Minty Privacy Policy
        </h1>

        <div className="mt-8 space-y-8 text-sm leading-relaxed text-[#A7A2BE]">
          {/* 1. Overview & Scope */}
          <section>
            <h2 className="font-display text-lg font-bold text-[#F8F7FC]">
              1. Overview &amp; Scope
            </h2>
            <p className="mt-2">
              This Privacy Policy explains how <strong className="text-[#F8F7FC]">Minty Wellness Labs</strong>{' '}
              (&ldquo;Minty,&rdquo; &ldquo;we,&rdquo; or &ldquo;us&rdquo;) handles personal
              information across the Minty mobile app and the Minty website. Minty is a daily
              walking and wellness rewards app built for users who are at least 13 years old (or
              the minimum digital consent age in your region). By using Minty and choosing your
              device permissions, you stay in control of what activity data you share and how your
              preferences are managed.
            </p>
          </section>

          {/* 2. Categories of Information Minty Uses */}
          <section>
            <h2 className="font-display text-lg font-bold text-[#F8F7FC]">
              2. Categories of Information Minty Uses
            </h2>
            <p className="mt-2">
              Minty uses only the categories of information needed to deliver movement tracking,
              rewards, community challenges, and account management:
            </p>

            <div className="mt-4 space-y-4">
              <div className="rounded-2xl border border-[#2B2542] bg-[#120E24] p-4">
                <h3 className="font-display text-sm font-bold text-[#FBBF24]">
                  A. Profile &amp; Account Data
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-[#A7A2BE]">
                  Includes your display name, sign-in email address, walker level/rank, total
                  lifetime steps, total distance, earned MNT,{' '}
                  <strong className="text-[#F8F7FC]">Badges &amp; Achievements</strong> (such as{' '}
                  <em>7-Day Streak</em>, <em>Marathoner</em>, <em>100 MNT Club</em>, and{' '}
                  <em>Level 4+</em>), <strong className="text-[#F8F7FC]">Notification Preferences</strong>,
                  and optional <strong className="text-[#F8F7FC]">Minty Pro</strong> status
                  (Unlimited daily cap, 1.5x earning rate, Ad-free experience).
                </p>
              </div>

              <div className="rounded-2xl border border-[#2B2542] bg-[#120E24] p-4">
                <h3 className="font-display text-sm font-bold text-[#FB7185]">
                  B. Step, Movement &amp; Today&apos;s Activity Data
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-[#A7A2BE]">
                  Includes daily step counts, estimated distance (<code className="text-[#FBBF24]">km</code>),
                  estimated calories (<code className="text-[#FBBF24]">kcal</code>), hourly step
                  totals in <strong className="text-[#F8F7FC]">Today&apos;s Activity</strong>,
                  step destinations (<strong className="text-[#F8F7FC]">6,000 steps / 6K</strong>,{' '}
                  <strong className="text-[#F8F7FC]">8,000 steps / 8K</strong>, and{' '}
                  <strong className="text-[#F8F7FC]">10,000 steps / 10K</strong>),{' '}
                  <strong className="text-[#F8F7FC]">Step Streak Vault</strong> progress (streak
                  days, best streak, shields count, <code className="text-[#FBBF24]">+Shield (Ad)</code>,{' '}
                  <code className="text-[#FBBF24]">Use Shield</code>, and <em>3d Req</em>),{' '}
                  <strong className="text-[#F8F7FC]">Minty Pod · 2X Steps</strong>,{' '}
                  <strong className="text-[#F8F7FC]">Daily Step Card Flip</strong>, and{' '}
                  <strong className="text-[#F8F7FC]">3 Daily Mystery Boxes</strong> (<em>FREE</em>{' '}
                  and <em>Watch Ad</em>). Step counts are read from your device pedometer or
                  Android Health Connect <strong className="text-[#F8F7FC]">only with your explicit permission</strong>{' '}
                  at the minimum necessary scope, with <strong className="text-[#F8F7FC]">no continuous background GPS route tracking</strong>.
                </p>
              </div>

              <div className="rounded-2xl border border-[#2B2542] bg-[#120E24] p-4">
                <h3 className="font-display text-sm font-bold text-[#FBBF24]">
                  C. Rewards, Vault &amp; MNT Ledger Data
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-[#A7A2BE]">
                  Includes your <strong className="text-[#F8F7FC]">MNT</strong> balance,{' '}
                  <strong className="text-[#F8F7FC]">Recent MNT Ledger</strong> entries (verified
                  steps, Daily Card Flip Bonus, Daily Mystery Boxes, and related activity),{' '}
                  <strong className="text-[#F8F7FC]">My Vault</strong> unlocked voucher codes, and
                  your participation in <strong className="text-[#F8F7FC]">Royal Spin Wheel</strong>,{' '}
                  <strong className="text-[#F8F7FC]">Weekly Mega Raffle</strong>,{' '}
                  <strong className="text-[#F8F7FC]">Voucher Arena</strong>,{' '}
                  <strong className="text-[#F8F7FC]">Live MNT Auctions</strong>, and{' '}
                  <strong className="text-[#F8F7FC]">Community Impact Causes</strong> when those
                  features are active.
                </p>
              </div>

              <div className="rounded-2xl border border-[#2B2542] bg-[#120E24] p-4">
                <h3 className="font-display text-sm font-bold text-[#FB7185]">
                  D. Explore &amp; Community Activity Data
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-[#A7A2BE]">
                  Includes coupon code copying in <strong className="text-[#F8F7FC]">Explore</strong>,{' '}
                  <strong className="text-[#F8F7FC]">Quick Surveys</strong>,{' '}
                  <strong className="text-[#F8F7FC]">Playable Mini Games</strong> (
                  <em>Mint Tap Sprint</em> and <em>Mint Tile Match</em> with daily play limits),
                  Weekly and All-Time leaderboard standings,{' '}
                  <strong className="text-[#F8F7FC]">Group Challenges / Step Clubs</strong> (such as{' '}
                  <em>Weekend 30K Step Club</em> and <em>7-Day 10K Streak</em>),{' '}
                  <strong className="text-[#F8F7FC]">Activity Feed</strong> updates, and{' '}
                  <strong className="text-[#F8F7FC]">Invite Friends</strong> referral progress (where
                  both walkers earn 15 MNT after the invited friend walks 3,000 steps using the
                  invite code).
                </p>
              </div>

              <div className="rounded-2xl border border-[#2B2542] bg-[#120E24] p-4">
                <h3 className="font-display text-sm font-bold text-[#FBBF24]">
                  E. Website &amp; App Usage Data
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-[#A7A2BE]">
                  Includes basic page and feature interaction details—such as switching tabs or
                  opening compliance forms—needed to operate the Minty website and app smoothly.
                </p>
              </div>
            </div>
          </section>

          {/* 3. Purposes & Consent for Processing Data */}
          <section>
            <h2 className="font-display text-lg font-bold text-[#F8F7FC]">
              3. Purposes &amp; Consent for Processing Data
            </h2>
            <p className="mt-2">
              Minty uses your information based on your consent and to deliver the app features you
              choose to use:
            </p>
            <ul className="mt-3 list-disc space-y-2 pl-5">
              <li>
                Tracking verified daily steps, distance, and calories, and powering streaks, Minty
                Pod, Daily Step Card Flip, Daily Mystery Boxes, Royal Spin Wheel, and Group
                Challenges.
              </li>
              <li>
                Recording MNT rewards in your Recent MNT Ledger, unlocking My Vault vouchers when
                available, and confirming Invite Friends referral milestones.
              </li>
              <li>
                Managing optional Minty Pro subscriptions and honoring your Notification
                Preferences.
              </li>
              <li>
                Preventing cheating, step spoofing, or duplicate-account abuse to keep community
                leaderboards and rewards fair.
              </li>
              <li>
                Minty <strong className="text-[#F8F7FC]">never sells</strong> your personal, step,
                or health data to third parties.
              </li>
            </ul>
          </section>

          {/* 4. How User Data Is Secured & Protected */}
          <section>
            <h2 className="font-display text-lg font-bold text-[#F8F7FC]">
              4. How User Data Is Secured &amp; Protected
            </h2>
            <ul className="mt-3 list-disc space-y-2 pl-5">
              <li>
                <strong className="text-[#F8F7FC]">Encrypted Connections in Transit:</strong>{' '}
                Information sent between your device and Minty is protected using encrypted
                transmission in transit.
              </li>
              <li>
                <strong className="text-[#F8F7FC]">Strict Access Controls:</strong> Accounts and
                personal records are protected by strict access controls so unauthorized parties
                cannot access or alter your information.
              </li>
              <li>
                <strong className="text-[#F8F7FC]">Data Minimization:</strong> Minty collects only
                the information needed to support movement tracking, rewards, and account features.
              </li>
              <li>
                <strong className="text-[#F8F7FC]">User-Level Controls:</strong> You control
                device step permissions, optional ad-supported actions, notification settings, and
                permanent account deletion.
              </li>
            </ul>
          </section>

          {/* 5. Ads, Partner Store Links & Future Networks */}
          <section>
            <h2 className="font-display text-lg font-bold text-[#F8F7FC]">
              5. Ads, Partner Store Links &amp; Future Survey / Mini-Game Networks
            </h2>
            <ul className="mt-3 list-disc space-y-2 pl-5">
              <li>
                <strong className="text-[#F8F7FC]">Optional Ad Actions:</strong> Actions such as{' '}
                <code className="text-[#FBBF24]">+Shield (Ad)</code> and{' '}
                <code className="text-[#FBBF24]">Watch Ad</code> Daily Mystery Boxes run only when
                you choose to watch an ad. Minty Pro offers an ad-free experience.
              </li>
              <li>
                <strong className="text-[#F8F7FC]">
                  Partner Store Affiliate Links &amp; Cookies:
                </strong>{' '}
                External partner store affiliate links and additional external survey and mini-game
                networks are <strong className="text-[#F8F7FC]">not yet linked live</strong>. Once
                external partner store links are connected, clicking a partner link may use standard
                tracking parameters or cookies for referral/purchase attribution and may earn Minty
                a commission at <strong className="text-[#F8F7FC]">no extra cost</strong> to you.
              </li>
            </ul>
          </section>

          {/* 6. Data Retention & Account / Data Deletion */}
          <section>
            <h2 className="font-display text-lg font-bold text-[#F8F7FC]">
              6. Data Retention &amp; Account / Data Deletion
            </h2>
            <p className="mt-2">
              Minty keeps your account and activity records only while your account remains active
              so you can view your step history, streaks, badges, and MNT balance. You can request
              permanent deletion of your account and personal data anytime via our{' '}
              <Link to="/delete-account" className="font-semibold text-[#FBBF24] underline">
                Account &amp; Data Deletion page (/delete-account)
              </Link>{' '}
              or directly inside the app under{' '}
              <strong className="text-[#F8F7FC]">
                Profile &rarr; Account Management &rarr; Delete My Account
              </strong>
              . Upon confirmation, your account is promptly deactivated and personal data is
              permanently removed within 30 days, retaining only minimal records if strictly
              required by law.
            </p>
          </section>

          {/* 7. Your Privacy Rights & Choices */}
          <section>
            <h2 className="font-display text-lg font-bold text-[#F8F7FC]">
              7. Your Privacy Rights &amp; Choices
            </h2>
            <p className="mt-2">
              You can review or update your profile details, adjust{' '}
              <strong className="text-[#F8F7FC]">Notification Preferences</strong>, withdraw
              optional device step permissions in your phone settings, opt out of non-essential
              communications, or delete your account. For privacy or support requests, contact{' '}
              <a
                href="mailto:support@minty.bio"
                className="font-mono text-[#FBBF24] underline hover:text-[#FB7185]"
              >
                support@minty.bio
              </a>
              .
            </p>
          </section>

          {/* 8. Third-Party Websites & Policies */}
          <section>
            <h2 className="font-display text-lg font-bold text-[#F8F7FC]">
              8. Third-Party Websites &amp; Policies
            </h2>
            <p className="mt-2">
              When external partner stores, ad networks, or future linked survey and mini-game
              partners become active and you choose to visit or interact with them, those third
              parties operate under their own privacy policies and terms. We encourage reviewing
              their policies alongside Minty&apos;s{' '}
              <Link to="/terms" className="font-semibold text-[#FBBF24] underline">
                Terms &amp; Conditions
              </Link>{' '}
              and{' '}
              <Link to="/delete-account" className="font-semibold text-[#FB7185] underline">
                Account &amp; Data Deletion
              </Link>{' '}
              policy.
            </p>
          </section>
        </div>

        <div className="mt-10 flex flex-wrap gap-3 border-t border-[#2B2542] pt-6">
          <Link
            to="/terms"
            className="inline-flex items-center gap-1.5 rounded-xl border border-[#2B2542] bg-[#120E24] px-4 py-2.5 text-xs font-bold text-[#F8F7FC] hover:border-[#FBBF24]/60"
          >
            <Lock className="h-3.5 w-3.5 text-[#FBBF24]" aria-hidden="true" />
            Read Terms &amp; Conditions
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
