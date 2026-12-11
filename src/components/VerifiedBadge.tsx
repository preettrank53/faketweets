import React from "react";

interface VerifiedBadgeProps {
  size: number;
}

export function VerifiedBadge({ size }: VerifiedBadgeProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-label="Verified badge"
      className="shrink-0 inline-block select-none"
      style={{ width: size, height: size }}
    >
      <path
        d="M12 2L14.47 3.84L17.5 3.63L18.68 6.42L21.38 7.77L20.93 10.77L22.5 13.38L20.5 15.65L20.47 18.69L17.57 19.61L15.98 22.19L13.03 21.48L10.31 22.84L8.21 20.66L5.18 20.38L4.52 17.42L2.1 15.6L3.06 12.72L1.95 9.89L4.3 7.98L4.84 5L7.86 4.6L9.88 2.34L12 2Z"
        fill="#1D9BF0"
      />
      <path
        d="M9.75 12.4L11.35 14L14.85 10.2"
        stroke="#FFFFFF"
        strokeWidth="2.1"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
