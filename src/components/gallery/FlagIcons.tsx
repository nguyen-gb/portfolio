"use client";

import React from "react";

export function FlagUKIcon({ className = "h-4 w-4" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      className={className}
      aria-hidden="true"
    >
      <defs>
        <clipPath id="uk-circle">
          <circle cx="12" cy="12" r="11" />
        </clipPath>
      </defs>
      <g clipPath="url(#uk-circle)">
        <rect width="24" height="24" fill="#012169" />
        <path d="M0 0L24 24M24 0L0 24" stroke="#FFFFFF" strokeWidth="4" />
        <path d="M0 0L24 24M24 0L0 24" stroke="#C8102E" strokeWidth="2.2" />
        <path d="M12 0V24M0 12H24" stroke="#FFFFFF" strokeWidth="6.5" />
        <path d="M12 0V24M0 12H24" stroke="#C8102E" strokeWidth="3.8" />
      </g>
      <circle cx="12" cy="12" r="11" fill="none" stroke="currentColor" strokeOpacity="0.18" strokeWidth="1" />
    </svg>
  );
}

export function FlagVNIcon({ className = "h-4 w-4" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      className={className}
      aria-hidden="true"
    >
      <circle cx="12" cy="12" r="11" fill="#DA251D" />
      <polygon
        points="12,5.3 13.7,10.2 18.9,10.2 14.7,13.2 16.3,18.1 12,15.1 7.7,18.1 9.3,13.2 5.1,10.2 10.3,10.2"
        fill="#FFCD00"
      />
      <circle cx="12" cy="12" r="11" fill="none" stroke="currentColor" strokeOpacity="0.18" strokeWidth="1" />
    </svg>
  );
}
