import type { SVGProps } from 'react';

/**
 * Minimalist 1.5-stroke monochrome sharing board icon matching lucide-react's 24x24 optical stroke language.
 */
export function SharingBoardIcon({ className, ...props }: SVGProps<SVGSVGElement>) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.5}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
      {...props}
    >
      <rect x="2.5" y="7" width="15" height="10" rx="2.5" />
      <path d="M17.5 10.5h2.5a1.5 1.5 0 0 1 0 3h-2.5" />
      <circle cx="7" cy="12" r="1.5" />
      <path d="M11 10.5h3.5" />
      <path d="M11 13.5h2.5" />
    </svg>
  );
}

/**
 * Minimalist 1.5-stroke monochrome sushi roll / nigiri icon matching lucide-react's optical stroke language.
 */
export function SushiRollIcon({ className, ...props }: SVGProps<SVGSVGElement>) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.5}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
      {...props}
    >
      <ellipse cx="12" cy="9.5" rx="7.5" ry="3.8" />
      <path d="M4.5 9.5v5c0 2.1 3.36 3.8 7.5 3.8s7.5-1.7 7.5-3.8v-5" />
      <ellipse cx="12" cy="9.5" rx="2.6" ry="1.2" />
    </svg>
  );
}
