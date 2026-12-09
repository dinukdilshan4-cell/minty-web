import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  AlertTriangle,
  ArrowLeft,
  CheckCircle2,
  FileText,
  ShieldCheck,
  Trash2,
} from 'lucide-react';
import { supabase } from '../lib/supabase';

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export const DeleteAccountPage: React.FC = () => {
  const [email, setEmail] = useState('');
  const [username, setUsername] = useState('');
  const [reason, setReason] = useState('No longer using the app');
  const [confirmed, setConfirmed] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [submittedEmail, setSubmittedEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitError(null);

    const normalizedEmail = email.trim().toLowerCase();
    if (!EMAIL_PATTERN.test(normalizedEmail)) {
      setSubmitError('Please enter a valid account email address.');
      return;
    }

    if (!confirmed) {
      setSubmitError('Please confirm that you understand account deletion is permanent.');
      return;
    }

    if (!supabase) {
      console.error(
        'Supabase is not configured. Missing VITE_SUPABASE_URL or VITE_SUPABASE_ANON_KEY.'
      );
      setSubmitError(
        'Deletion service is temporarily unavailable. Please email your request directly to'
      );
      return;
    }

    const combinedReason = username.trim()
      ? `${reason.trim()} (Username: ${username.trim()})`
      : reason.trim() || null;

    setIsSubmitting(true);
    try {
      const { error } = await supabase.from('deletion_requests').insert([
        {
          email: normalizedEmail,
          reason: combinedReason,
          status: 'pending',
        },
      ]);

      if (error) {
        console.error('Failed to record deletion request:', error.message);
        setSubmitError(
          'We could not record your deletion request right now. Please try again or email'
        );
        return;
      }

      setSubmittedEmail(normalizedEmail);
      setSubmitted(true);
      setEmail('');
      setUsername('');
      setReason('No longer using the app');
      setConfirmed(false);
    } catch (err) {
      console.error('Unexpected error submitting deletion request:', err);
      setSubmitError(
        'We could not record your deletion request right now. Please try again or email'
      );
    } finally {
      setIsSubmitting(false);
    }
  };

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
        <div className="flex items-center gap-2.5 text-xs font-bold uppercase tracking-wider text-[#FB7185]">
          <Trash2 className="h-4 w-4" aria-hidden="true" />
          Google Play Data Deletion Policy
        </div>
        <h1 className="mt-2 font-display text-3xl font-bold text-[#F8F7FC] sm:text-4xl">
          Account &amp; Data Deletion
        </h1>

        <div className="mt-6 space-y-6 text-sm leading-relaxed text-[#A7A2BE]">
          {/* 1. Overview */}
          <section>
            <h2 className="font-display text-lg font-bold text-[#F8F7FC]">
              1. Overview of Account &amp; Data Deletion
            </h2>
            <p className="mt-2">
              You can request permanent deletion of your Minty account and associated personal data
              at any time—either directly inside the Minty mobile app or through the web request
              form on this page.
            </p>
          </section>

          {/* 2. What Gets Permanently Deleted */}
          <section>
            <h2 className="font-display text-lg font-bold text-[#F8F7FC]">
              2. What Gets Permanently Deleted
            </h2>
            <div className="mt-3 grid gap-4 sm:grid-cols-2">
              <div className="rounded-2xl border border-[#2B2542] bg-[#120E24] p-4">
                <h3 className="font-display text-sm font-bold text-[#FBBF24]">
                  Profile &amp; Account Info
                </h3>
                <p className="mt-1 text-xs leading-relaxed text-[#A7A2BE]">
                  Display name, walker level/rank, sign-in email details, and all earned{' '}
                  <strong className="text-[#F8F7FC]">Badges &amp; Achievements</strong>.
                </p>
              </div>
              <div className="rounded-2xl border border-[#2B2542] bg-[#120E24] p-4">
                <h3 className="font-display text-sm font-bold text-[#FB7185]">
                  Activity &amp; Streak History
                </h3>
                <p className="mt-1 text-xs leading-relaxed text-[#A7A2BE]">
                  Daily step history, distance (km), calories (kcal),{' '}
                  <strong className="text-[#F8F7FC]">Today&apos;s Activity</strong> records, and{' '}
                  <strong className="text-[#F8F7FC]">Step Streak Vault</strong> (streaks and
                  shields).
                </p>
              </div>
              <div className="rounded-2xl border border-[#2B2542] bg-[#120E24] p-4">
                <h3 className="font-display text-sm font-bold text-[#FBBF24]">
                  MNT Balance, Ledger &amp; Vault
                </h3>
                <p className="mt-1 text-xs leading-relaxed text-[#A7A2BE]">
                  Remaining <strong className="text-[#F8F7FC]">MNT</strong> balance,{' '}
                  <strong className="text-[#F8F7FC]">Recent MNT Ledger</strong> history,{' '}
                  <strong className="text-[#F8F7FC]">My Vault</strong> unlocked voucher codes, and
                  active raffle or auction entries.
                </p>
              </div>
              <div className="rounded-2xl border border-[#2B2542] bg-[#120E24] p-4">
                <h3 className="font-display text-sm font-bold text-[#FB7185]">
                  Community &amp; Preferences
                </h3>
                <p className="mt-1 text-xs leading-relaxed text-[#A7A2BE]">
                  Leaderboard standing,{' '}
                  <strong className="text-[#F8F7FC]">Group Challenges / Step Clubs</strong>{' '}
                  participation, referral links, and{' '}
                  <strong className="text-[#F8F7FC]">Notification Preferences</strong>.
                </p>
              </div>
            </div>
          </section>

          {/* 3. Before You Delete Your Account */}
          <section>
            <h2 className="font-display text-lg font-bold text-[#F8F7FC]">
              3. Before You Delete Your Account
            </h2>
            <p className="mt-2">
              Account deletion is permanent and irreversible. Before submitting a request, please
              save or note any unlocked voucher codes in{' '}
              <strong className="text-[#F8F7FC]">My Vault</strong>, and if you have an active{' '}
              <strong className="text-[#F8F7FC]">Minty Pro</strong> subscription, remember to cancel
              it in your Google Play Subscriptions settings so future billing stops.
            </p>
          </section>

          {/* 4. Data Security During & After Deletion */}
          <section>
            <h2 className="font-display text-lg font-bold text-[#F8F7FC]">
              4. Data Security During &amp; After Deletion
            </h2>
            <p className="mt-2">
              Once your deletion request is confirmed, your account is promptly deactivated to
              protect against unauthorized access. Personal data is permanently removed, with only
              minimal records retained if strictly required by law or anti-fraud obligations.
            </p>
          </section>

          {/* 5. Step-by-Step Deletion Process & Timeline */}
          <section>
            <h2 className="font-display text-lg font-bold text-[#F8F7FC]">
              5. Step-by-Step Deletion Process &amp; Timeline
            </h2>
            <div className="mt-3 rounded-2xl border border-[#2B2542] bg-[#120E24] p-5 text-sm text-[#A7A2BE]">
              <p className="font-semibold text-[#F8F7FC]">Option A: In-App Deletion</p>
              <p className="mt-1">
                Open{' '}
                <span className="text-[#F8F7FC]">
                  Minty App &rarr; Profile &rarr; Account Management
                </span>{' '}
                and select <span className="font-semibold text-[#FBBF24]">Delete My Account</span>.
              </p>
              <p className="mt-3 font-semibold text-[#F8F7FC]">
                Option B: Web Request &amp; Timeline
              </p>
              <p className="mt-1">
                Submit the form below, confirm via your account email, and permanent removal is
                completed within <strong className="text-[#F8F7FC]">30 days</strong>. Need help?
                Contact{' '}
                <a
                  href="mailto:support@minty.bio"
                  className="font-mono text-[#FBBF24] underline hover:text-[#FB7185]"
                >
                  support@minty.bio
                </a>
                .
              </p>
            </div>
          </section>
        </div>

        {/* 6. Interactive Account Deletion Request Form */}
        {submitted ? (
          <div
            role="status"
            className="mt-8 rounded-2xl border border-[#FBBF24]/40 bg-[#FBBF24]/10 p-6"
          >
            <div className="flex items-start gap-3">
              <CheckCircle2 className="mt-0.5 h-6 w-6 shrink-0 text-[#FBBF24]" />
              <div>
                <h2 className="font-display text-lg font-bold text-[#F8F7FC]">
                  Deletion Request Recorded
                </h2>
                <p className="mt-1 text-sm text-[#A7A2BE]">
                  A confirmation step has been queued for{' '}
                  <span className="font-mono text-[#F8F7FC]">{submittedEmail}</span>. Once
                  confirmed, your account and associated personal records will be permanently
                  removed within 30 days.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setSubmitted(false);
                    setSubmittedEmail('');
                    setSubmitError(null);
                  }}
                  className="mt-4 rounded-xl border border-[#2B2542] bg-[#17122B] px-4 py-2 text-xs font-bold text-[#F8F7FC] hover:border-[#FBBF24]/50"
                >
                  Submit Another Request
                </button>
              </div>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="mt-8 space-y-5 border-t border-[#2B2542] pt-8">
            <h2 className="font-display text-lg font-bold text-[#F8F7FC]">
              6. Account Deletion Request Form
            </h2>

            <div>
              <label htmlFor="delete-email" className="block text-xs font-semibold text-[#F8F7FC]">
                Account Email Address <span className="text-[#FBBF24]">*</span>
              </label>
              <input
                id="delete-email"
                type="email"
                required
                disabled={isSubmitting}
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                className="mt-1.5 w-full rounded-xl border border-[#2B2542] bg-[#0D0A1A] px-4 py-3 text-sm text-[#F8F7FC] placeholder-[#A7A2BE]/50 focus:border-[#FBBF24] focus:outline-none disabled:opacity-60"
              />
            </div>

            <div>
              <label
                htmlFor="delete-username"
                className="block text-xs font-semibold text-[#F8F7FC]"
              >
                Minty Username (Optional)
              </label>
              <input
                id="delete-username"
                type="text"
                disabled={isSubmitting}
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                placeholder="@walker"
                className="mt-1.5 w-full rounded-xl border border-[#2B2542] bg-[#0D0A1A] px-4 py-3 text-sm text-[#F8F7FC] placeholder-[#A7A2BE]/50 focus:border-[#FBBF24] focus:outline-none disabled:opacity-60"
              />
            </div>

            <div>
              <label htmlFor="delete-reason" className="block text-xs font-semibold text-[#F8F7FC]">
                Reason for Leaving (Optional)
              </label>
              <select
                id="delete-reason"
                disabled={isSubmitting}
                value={reason}
                onChange={(e) => setReason(e.target.value)}
                className="mt-1.5 w-full rounded-xl border border-[#2B2542] bg-[#0D0A1A] px-4 py-3 text-sm text-[#F8F7FC] focus:border-[#FBBF24] focus:outline-none disabled:opacity-60"
              >
                <option value="No longer using the app">No longer using the app</option>
                <option value="Privacy preference">Privacy preference</option>
                <option value="Switching devices">Switching devices</option>
                <option value="Other">Other</option>
              </select>
            </div>

            <div className="flex items-start gap-3 rounded-2xl border border-[#FB7185]/35 bg-[#FB7185]/10 p-4">
              <AlertTriangle className="mt-0.5 h-5 w-5 shrink-0 text-[#FB7185]" />
              <label htmlFor="delete-confirm" className="text-xs leading-relaxed text-[#F8F7FC]">
                <input
                  id="delete-confirm"
                  type="checkbox"
                  required
                  disabled={isSubmitting}
                  checked={confirmed}
                  onChange={(e) => setConfirmed(e.target.checked)}
                  className="mr-2 h-4 w-4 rounded border-[#2B2542] accent-[#FBBF24]"
                />
                I understand that account deletion is permanent and my MNT balance, Step Streak
                Vault shields, My Vault codes, and activity history will be permanently erased.
              </label>
            </div>

            {submitError && (
              <div
                role="alert"
                className="rounded-xl border border-[#FB7185]/50 bg-[#FB7185]/15 px-4 py-3 text-xs leading-relaxed text-[#F8F7FC]"
              >
                {submitError}{' '}
                <a
                  href="mailto:support@minty.bio"
                  className="font-mono text-[#FBBF24] underline hover:text-[#FB7185]"
                >
                  support@minty.bio
                </a>
              </div>
            )}

            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full rounded-2xl bg-gradient-to-r from-[#FBBF24] to-[#F43F5E] px-6 py-3.5 text-sm font-bold text-[#0D0A1A] transition-all hover:brightness-110 disabled:cursor-not-allowed disabled:opacity-60"
            >
              {isSubmitting ? 'Submitting Request...' : 'Request Permanent Account Deletion'}
            </button>
          </form>
        )}

        <div className="mt-10 flex flex-wrap gap-3 border-t border-[#2B2542] pt-6">
          <Link
            to="/privacy"
            className="inline-flex items-center gap-1.5 rounded-xl border border-[#2B2542] bg-[#120E24] px-4 py-2.5 text-xs font-bold text-[#F8F7FC] hover:border-[#FBBF24]/60"
          >
            <ShieldCheck className="h-3.5 w-3.5 text-[#FBBF24]" aria-hidden="true" />
            Read Privacy Policy
          </Link>
          <Link
            to="/terms"
            className="inline-flex items-center gap-1.5 rounded-xl border border-[#2B2542] bg-[#120E24] px-4 py-2.5 text-xs font-bold text-[#FB7185] hover:border-[#FB7185]/60"
          >
            <FileText className="h-3.5 w-3.5" aria-hidden="true" />
            Read Terms &amp; Conditions
          </Link>
        </div>
      </div>
    </main>
  );
};
