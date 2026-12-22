import React from 'react';

/**
 * Official SS Bucket Biryani® logo image supplied by the user
 */
export function SSLogoSeal({ className = 'w-14 h-14' }) {
  return (
    <img
      src="./images/ss-logo.png"
      alt="SS Bucket Biryani Official Logo"
      className={`object-contain select-none ${className}`}
      draggable="false"
    />
  );
}

/**
 * Crisp scalloped gold-bordered SVG Halal certification seal
 */
export function HalalSeal({ className = 'w-12 h-12' }) {
  return (
    <svg
      viewBox="0 0 120 120"
      className={className}
      aria-label="100% Halal Certified"
      role="img"
    >
      <defs>
        <path id="hl-top" d="M 20,60 A 40,40 0 0,1 100,60" />
        <path id="hl-bot" d="M 102,60 A 42,42 0 0,1 18,60" />
      </defs>

      <circle
        cx="60"
        cy="60"
        r="55"
        fill="#F5C518"
        stroke="#D9A406"
        strokeWidth="2"
        strokeDasharray="6 3"
        strokeLinecap="round"
      />
      <circle cx="60" cy="60" r="51" fill="#F5C518" />
      <circle cx="60" cy="60" r="46" fill="#110B0B" stroke="#FFFFFF" strokeWidth="1.5" />

      <text
        fill="#FDE047"
        fontSize="7.4"
        fontWeight="700"
        letterSpacing="0.8"
        fontFamily="'Plus Jakarta Sans', sans-serif"
      >
        <textPath href="#hl-top" startOffset="50%" textAnchor="middle">
          SLAUGHTERED AS PER SHARIA
        </textPath>
      </text>
      <text
        fill="#FFFFFF"
        fontSize="8.8"
        fontWeight="800"
        letterSpacing="1.6"
        fontFamily="'Plus Jakarta Sans', sans-serif"
      >
        <textPath href="#hl-bot" startOffset="50%" textAnchor="middle">
          ★ 100% HALAL ★
        </textPath>
      </text>

      <circle cx="60" cy="60" r="28" fill="#B81422" stroke="#FFFFFF" strokeWidth="2" />
      <text
        x="60"
        y="57"
        textAnchor="middle"
        fill="#FFFFFF"
        fontSize="20"
        fontWeight="700"
        fontFamily="serif"
      >
        حلال
      </text>
      <text
        x="60"
        y="74"
        textAnchor="middle"
        fill="#FDE047"
        fontSize="11.5"
        fontWeight="900"
        letterSpacing="1.4"
        fontFamily="'Plus Jakarta Sans', sans-serif"
      >
        HALAL
      </text>
    </svg>
  );
}
