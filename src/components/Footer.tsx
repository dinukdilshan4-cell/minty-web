import React from 'react';
import { Link } from 'react-router-dom';
import { Mail } from 'lucide-react';
import { MintyLogo } from './MintyLogo';

export const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();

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
              <strong className="text-[#F8F7FC]">Minty Wellness Labs</strong>, built around daily
              walking, streaks, mystery boxes, mini games, and community step challenges.
            </p>
            <p className="mt-3 max-w-md text-xs leading-relaxed text-[#A7A2BE]/85">
              Affiliate &amp; Network Notice: When external partner store links are connected,
              clicking a partner link may earn Minty a commission at no extra cost to you. External
              partner store affiliate links and additional survey and mini-game networks are not yet
              linked live.
            </p>
            <div className="mt-4 flex flex-wrap gap-4 text-xs text-[#A7A2BE]">
              <a
                href="mailto:support@minty.bio"
                className="inline-flex items-center gap-1.5 font-mono text-[#FBBF24] transition-colors hover:text-[#FB7185]"
              >
                <Mail className="h-3.5 w-3.5 text-[#FBBF24]" aria-hidden="true" />
                support@minty.bio
              </a>
            </div>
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
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-start justify-between gap-4 border-t border-[#2B2542]/80 pt-6 text-xs text-[#A7A2BE] sm:flex-row sm:items-center">
          <p>&copy; {currentYear} Minty Wellness Labs. All rights reserved.</p>
          <span className="inline-flex items-center gap-1.5">
            <span className="h-2 w-2 rounded-full bg-[#FBBF24]" aria-hidden="true" />
            Play Store &amp; Partner Disclosure Aligned
          </span>
        </div>
      </div>
    </footer>
  );
};
