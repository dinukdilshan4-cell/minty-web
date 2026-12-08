import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, ShieldCheck } from 'lucide-react';
import { MintyLogo } from './MintyLogo';

const NAV_LINKS = [
  { label: 'How It Works', href: '/#how-it-works' },
  { label: 'App Tabs', href: '/#app-tour' },
  { label: 'Mystery & Cards', href: '/#arcade' },
  { label: 'Explore', href: '/#explore' },
  { label: 'Trust & Privacy', href: '/#trust' },
];

export const Navbar: React.FC = () => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();
  const isHome = location.pathname === '/';

  const handleNavClick = (href: string) => {
    setMobileOpen(false);
    if (isHome && href.startsWith('/#')) {
      const id = href.replace('/#', '');
      const el = document.getElementById(id);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth' });
      }
    }
  };

  return (
    <header className="sticky top-0 z-50 border-b border-[#2B2542]/80 bg-[#0D0A1A]/85 backdrop-blur-xl">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3.5 sm:px-6 lg:px-8">
        <Link
          to="/"
          className="group flex items-center gap-2.5 rounded-xl focus-visible:outline-none"
          aria-label="Minty Home"
        >
          <MintyLogo className="h-9 w-9 transition-transform duration-200 group-hover:scale-105" />
          <div className="flex flex-col">
            <span className="font-display text-lg font-bold tracking-tight text-[#F8F7FC]">
              Minty
            </span>
            <span className="text-[10px] font-semibold uppercase tracking-widest text-[#FBBF24]">
              Move-to-Earn
            </span>
          </div>
        </Link>

        <nav className="hidden items-center gap-6 md:flex" aria-label="Primary Navigation">
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={(e) => {
                if (isHome) {
                  e.preventDefault();
                  handleNavClick(item.href);
                }
              }}
              className="text-sm font-medium text-[#A7A2BE] transition-colors hover:text-[#FBBF24]"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="hidden items-center gap-3 md:flex">
          <Link
            to="/privacy"
            className="inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-medium text-[#A7A2BE] transition-colors hover:bg-[#17122B] hover:text-[#F8F7FC]"
          >
            <ShieldCheck className="h-3.5 w-3.5 text-[#FBBF24]" aria-hidden="true" />
            Privacy
          </Link>
          <a
            href="/#download"
            onClick={(e) => {
              if (isHome) {
                e.preventDefault();
                handleNavClick('/#download');
              }
            }}
            className="rounded-xl bg-gradient-to-r from-[#F59E0B] to-[#F43F5E] px-4 py-2 text-sm font-bold text-[#0D0A1A] shadow-[0_0_22px_rgba(245,158,11,0.32)] transition-all hover:brightness-110"
          >
            Get Minty
          </a>
        </div>

        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          className="inline-flex items-center justify-center rounded-xl border border-[#2B2542] bg-[#17122B] p-2 text-[#F8F7FC] transition-colors hover:border-[#F59E0B]/60 md:hidden"
          aria-expanded={mobileOpen}
          aria-controls="mobile-nav-menu"
          aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {mobileOpen && (
        <div
          id="mobile-nav-menu"
          className="border-t border-[#2B2542] bg-[#0D0A1A] px-4 pb-5 pt-3 md:hidden"
        >
          <nav className="flex flex-col gap-2" aria-label="Mobile Navigation">
            {NAV_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={(e) => {
                  if (isHome) {
                    e.preventDefault();
                  }
                  handleNavClick(item.href);
                }}
                className="rounded-xl px-3 py-2.5 text-sm font-medium text-[#A7A2BE] transition-colors hover:bg-[#17122B] hover:text-[#FBBF24]"
              >
                {item.label}
              </a>
            ))}
            <div className="my-2 border-t border-[#2B2542]" />
            <div className="flex flex-wrap gap-2 px-1">
              <Link
                to="/privacy"
                onClick={() => setMobileOpen(false)}
                className="rounded-lg bg-[#17122B] px-3 py-1.5 text-xs font-medium text-[#A7A2BE] hover:text-[#F8F7FC]"
              >
                Privacy Policy
              </Link>
              <Link
                to="/terms"
                onClick={() => setMobileOpen(false)}
                className="rounded-lg bg-[#17122B] px-3 py-1.5 text-xs font-medium text-[#A7A2BE] hover:text-[#F8F7FC]"
              >
                Terms
              </Link>
              <Link
                to="/delete-account"
                onClick={() => setMobileOpen(false)}
                className="rounded-lg bg-[#17122B] px-3 py-1.5 text-xs font-medium text-[#A7A2BE] hover:text-[#F8F7FC]"
              >
                Delete Account
              </Link>
            </div>
            <a
              href="/#download"
              onClick={(e) => {
                if (isHome) {
                  e.preventDefault();
                }
                handleNavClick('/#download');
              }}
              className="mt-2 block rounded-xl bg-gradient-to-r from-[#F59E0B] to-[#F43F5E] px-4 py-2.5 text-center text-sm font-bold text-[#0D0A1A]"
            >
              Get Minty on Google Play
            </a>
          </nav>
        </div>
      )}
    </header>
  );
};