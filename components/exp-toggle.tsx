'use client';

import { useState } from 'react';

/** Chevron that opens a role's details. The CSS reads its aria-expanded to show them. */
export function ExpToggle({ controls, label, defaultOpen = false }: { controls: string; label: string; defaultOpen?: boolean }) {
  const [open, setOpen] = useState(defaultOpen);
  return (
    <button
      type="button"
      className="exp-toggle"
      aria-expanded={open}
      aria-controls={controls}
      aria-label={`${label} details`}
      onClick={() => setOpen(!open)}
    >
      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.25" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="m9 6 6 6-6 6" />
      </svg>
    </button>
  );
}
