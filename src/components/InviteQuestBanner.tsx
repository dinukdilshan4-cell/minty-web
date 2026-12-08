import React, { useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Sparkles, Users, X } from 'lucide-react';

export const InviteQuestBanner: React.FC = () => {
  const [searchParams] = useSearchParams();
  const [dismissed, setDismissed] = useState(false);

  const rawInvite = searchParams.get('invite');
  if (!rawInvite || dismissed) {
    return null;
  }

  // Sanitize username to alphanumeric, underscore, dot, hyphen (max 32 chars)
  const cleanUsername = rawInvite.trim().replace(/[^a-zA-Z0-9_.-]/g, '').slice(0, 32);
  if (!cleanUsername) {
    return null;
  }

  return (
    <aside
      aria-label="Community Invite Quest"
      className="border-b border-[#FBBF24]/30 bg-gradient-to-r from-[#0D0A1A] via-[#241B40] to-[#0D0A1A]"
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 py-2.5 sm:px-6 lg:px-8">
        <div className="flex items-center gap-3">
          <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#FB7185]/15 text-[#FB7185]">
            <Users className="h-4 w-4" aria-hidden="true" />
          </span>
          <p className="text-xs text-[#F8F7FC] sm:text-sm">
            <span className="inline-flex items-center gap-1 font-bold text-[#FBBF24]">
              <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
              Invite Friends · Earn 15 MNT:
            </span>{' '}
            <span className="font-semibold text-[#F8F7FC]">@{cleanUsername}</span> shared an
            invite code. Both earn <span className="font-mono text-[#FBBF24]">15 MNT</span> after
            completing the invite step goal.
          </p>
        </div>

        <button
          type="button"
          onClick={() => setDismissed(true)}
          className="rounded-lg p-1.5 text-[#A7A2BE] transition-colors hover:bg-[#17122B] hover:text-[#F8F7FC]"
          aria-label="Dismiss quest invite banner"
        >
          <X className="h-4 w-4" />
        </button>
      </div>
    </aside>
  );
};
