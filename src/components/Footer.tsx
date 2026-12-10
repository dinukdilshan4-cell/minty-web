import React from 'react';
import { Link } from 'react-router-dom';
import { Mail } from 'lucide-react';
import { MintyLogo } from './MintyLogo';

export const Footer: React.FC = () => {
  return (
    <footer className="border-t border-[#2B2542] bg-[#0D0A1A] py-12">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-4">
          <div className="md:col-span-2">
            <Link to="/" className="inline-flex items-center gap-2.5">
              <MintyLogo className="h-8 w-8" />
              <span className="font-display text-lg font-bold text-[#F8F7FC]">Minty</span>
            </Link>
            <p className="mt-3 max-w-md text-sm leading-relaxed text-[#A7A2BE]">
              Gamified Move-to-Earn wellness app by{' '}
              <strong className="text-[#F8F7FC]">Minty (minty.bio)</strong>, built around daily
              walking, streaks, mystery boxes, mini games, and community step challenges.
            </p>
            <p className="mt-4 inline-flex items-center gap-2 rounded-full border border-[#2B2542] bg-[#17122B] px-3.5 py-1.5 text-xs font-semibold text-[#F8F7FC]">
              <span className="h-2 w-2 rounded-full bg-[#FBBF24]" aria-hidden="true" />
              Minty — Walk &amp; Earn Rewards — Coming Soon to Google Play
            </p>
          </div>

          <div>
            <h3 className="text-xs font-bold uppercase tracking-wider text-[#F8F7FC]">
              Experience
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-[#A7A2BE]">
              <li>
                <a href="/#how-it-works" className="transition-colors hover:text-[#FBBF24]">
                  How It Works
                </a>
              </li>
              <li>
                <a href="/#app-tour" className="transition-colors hover:text-[#FBBF24]">
                  App Tabs Tour
                </a>
              </li>
              <li>
                <a href="/#arcade" className="transition-colors hover:text-[#FBBF24]">
                  Cards &amp; Mystery Boxes
                </a>
              </li>
              <li>
                <a href="/#explore" className="transition-colors hover:text-[#FBBF24]">
                  Explore Showcase
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-xs font-bold uppercase tracking-wider text-[#F8F7FC]">
              Compliance &amp; Trust
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-[#A7A2BE]">
              <li>
                <Link to="/privacy" className="transition-colors hover:text-[#FBBF24]">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link to="/terms" className="transition-colors hover:text-[#FBBF24]">
                  Terms &amp; Conditions
                </Link>
              </li>
              <li>
                <Link to="/delete-account" className="transition-colors hover:text-[#FBBF24]">
                  Account &amp; Data Deletion
                </Link>
              </li>
              <li>
                <Link to="/disclosures" className="transition-colors hover:text-[#FBBF24]">
                  Affiliate &amp; Partner Disclosure
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-start justify-between gap-4 border-t border-[#2B2542]/80 pt-6 text-xs text-[#A7A2BE] sm:flex-row sm:items-center">
          <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
            <p>&copy; 2026 Minty (minty.bio). All rights reserved.</p>
            <span className="font-mono text-[#A7A2BE]">Verification: 2cf5</span>
          </div>
          <a
            href="mailto:support@minty.bio"
            className="inline-flex items-center gap-1.5 font-mono text-[#FBBF24] transition-colors hover:text-[#FB7185]"
          >
            <Mail className="h-3.5 w-3.5" aria-hidden="true" />
            support@minty.bio
          </a>
        </div>
      </div>
    </footer>
  );
};
