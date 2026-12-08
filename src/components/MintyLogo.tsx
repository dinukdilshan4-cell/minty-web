import React from 'react';

interface MintyLogoProps {
  className?: string;
}

export const MintyLogo: React.FC<MintyLogoProps> = ({ className = 'h-8 w-8' }) => (
  <svg
    viewBox="0 0 40 40"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-hidden="true"
  >
    <rect width="40" height="40" rx="12" fill="#17122B" stroke="#F59E0B" strokeWidth="1.75" />
    <path
      d="M11 26.5C11 19.5 15.5 13 24.5 11.5C27.5 11 29.5 12.2 29 15.2C27.5 23.5 21.5 28.5 14 28.5C12.3 28.5 11 27.8 11 26.5Z"
      fill="url(#mintySolarGrad)"
    />
    <path
      d="M14.5 25.5C17.5 21.5 21 18.2 25.5 15.5"
      stroke="#0D0A1A"
      strokeWidth="2"
      strokeLinecap="round"
    />
    <circle cx="28.5" cy="27.5" r="3" fill="#FB7185" />
    <defs>
      <linearGradient id="mintySolarGrad" x1="11" y1="11" x2="29" y2="29" gradientUnits="userSpaceOnUse">
        <stop stopColor="#FBBF24" />
        <stop offset="1" stopColor="#F43F5E" />
      </linearGradient>
    </defs>
  </svg>
);
