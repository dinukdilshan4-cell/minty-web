import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, FileText, Info, ShieldCheck, Trash2 } from 'lucide-react';

export const DisclosuresPage: React.FC = () => {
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
            <Info className="h-4 w-4" aria-hidden="true" />
            Play Store &amp; Partner Disclosure Aligned
          </div>
          <span className="rounded-full bg-[#241B40] px-3 py-1 text-xs font-semibold text-[#A7A2BE]">
            Effective: December 2026
          </span>
        </div>

        <h1 className="mt-3 font-display text-3xl font-bold text-[#F8F7FC] sm:text-4xl">
          Affiliate &amp; Partner Disclosure
        </h1>

        <div className="mt-8 space-y-8 text-sm leading-relaxed text-[#A7A2BE]">
          <section>
            <h2 className="font-display text-lg font-bold text-[#F8F7FC]">
              1. Affiliate &amp; Network Notice
            </h2>
            <p className="mt-2">
              When external partner store links are connected, clicking a partner link may earn
              Minty a commission at <strong className="text-[#F8F7FC]">no extra cost</strong> to
              you. External partner store affiliate links and additional survey and mini-game
              networks are <strong className="text-[#F8F7FC]">not yet linked live</strong>.
            </p>
          </section>

          <section>
            <h2 className="font-display text-lg font-bold text-[#F8F7FC]">
              2. Partner Store Coupons &amp; Attribution
            </h2>
            <p className="mt-2">
              Minty&apos;s Explore section showcases participating store categories offering big
              discount coupons. Once external partner store links are connected, standard referral
              tracking parameters or cookies may be used to confirm store attribution with the
              partner. Store offers and coupon availability are subject to each participating
              store&apos;s own terms.
            </p>
          </section>

          <section>
            <h2 className="font-display text-lg font-bold text-[#F8F7FC]">
              3. Surveys, Mini Games &amp; Rewards Availability
            </h2>
            <p className="mt-2">
              Surveys and mini games (such as <em>Mint Tap Sprint</em> and <em>Mint Tile Match</em>)
              are designed to work with external networks that are still not connected live yet.
              In-app Rewards Hub items—including the Royal Spin Wheel, Weekly Mega Raffle, Voucher
              Arena, Live MNT Auctions, and Community Impact Causes—appear only when active and
              available.
            </p>
          </section>

          <section>
            <h2 className="font-display text-lg font-bold text-[#F8F7FC]">
              4. Contact &amp; Compliance
            </h2>
            <p className="mt-2">
              This disclosure is aligned with Google Play Store transparency guidelines and partner
              network standards. For questions regarding partner disclosures or Minty, contact{' '}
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
            Privacy Policy
          </Link>
          <Link
            to="/terms"
            className="inline-flex items-center gap-1.5 rounded-xl border border-[#2B2542] bg-[#120E24] px-4 py-2.5 text-xs font-bold text-[#F8F7FC] hover:border-[#FBBF24]/60"
          >
            <FileText className="h-3.5 w-3.5 text-[#FB7185]" aria-hidden="true" />
            Terms &amp; Conditions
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
