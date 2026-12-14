import { cn } from '@/lib/utils';

interface ClubUrmenetaHeroMarkProps {
  className?: string;
}

/**
 * Pure mathematical vector SVG reconstruction of the official Club Urmeneta
 * (Loungebar & Restaurant · By La Barra) crest:
 * - Zero raster upscaling (infinite vector sharpness on 4K/Retina displays).
 * - Symmetrical circular tree emblem inside crisp ivory ring.
 * - Custom Copperplate-inspired vector wordmarks ("CLUB" in antique gold, "URMENETA" in warm ivory).
 */
export function ClubUrmenetaHeroMark({ className }: ClubUrmenetaHeroMarkProps) {
  return (
    <div
      className={cn(
        'mx-auto flex w-full max-w-[330px] flex-col items-center select-none sm:max-w-[430px] lg:max-w-[485px]',
        className
      )}
    >
      <svg
        viewBox="0 0 520 356"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="block h-auto w-full"
        shapeRendering="geometricPrecision"
        aria-hidden="true"
      >
        {/* Official circular botanical tree emblem */}
        <g transform="translate(178 14) scale(0.82)">
          <circle cx="100" cy="100" r="93.5" stroke="#ECEEE4" strokeWidth="3.6" fill="none" />
          <g
            stroke="#C8B674"
            strokeWidth="5.1"
            strokeLinecap="round"
            strokeLinejoin="round"
            fill="none"
          >
            {/* Center vertical trunk & upper crown forks */}
            <path d="M 100 183 L 100 80" />
            <path d="M 100 86 C 97 65 92 47 80 21" />
            <path d="M 100 86 C 103 65 108 47 120 21" />
            <path d="M 96 58 C 98 43 102 30 107 18" />
            <path d="M 94 49 C 93 36 93 26 93 18" />

            {/* Left lower curved trunk sweeping into lower-left boughs */}
            <path d="M 79 180 C 92 160 92 135 77 121 C 62 109 42 115 27 136" />
            <path d="M 76 121 C 59 112 39 112 20 119" />
            <path d="M 81 114 C 62 101 40 98 18 103" />

            {/* Left upper ascending limb & evenly spaced radiating boughs */}
            <path d="M 85 110 C 85 88 82 67 74 45 C 71 36 68 29 66 25" />
            <path d="M 84 97 C 66 87 44 85 19 86" />
            <path d="M 82 82 C 65 73 46 69 24 68" />
            <path d="M 79 67 C 64 58 49 53 33 50" />
            <path d="M 75 53 C 62 45 53 40 44 35" />
            <path d="M 72 44 C 66 36 61 30 56 27" />

            {/* Right lower curved trunk sweeping into lower-right boughs */}
            <path d="M 121 180 C 108 160 108 135 123 121 C 138 109 158 115 173 136" />
            <path d="M 124 121 C 141 112 161 112 180 119" />
            <path d="M 119 114 C 138 101 160 98 182 103" />

            {/* Right upper ascending limb & evenly spaced radiating boughs */}
            <path d="M 115 110 C 115 88 118 67 126 45 C 129 36 132 29 134 25" />
            <path d="M 116 97 C 134 87 156 85 181 86" />
            <path d="M 118 82 C 135 73 154 69 176 68" />
            <path d="M 121 67 C 136 58 151 53 167 50" />
            <path d="M 125 53 C 138 45 147 40 156 35" />
            <path d="M 128 44 C 134 36 139 30 144 27" />
          </g>
        </g>

        {/* Wordmark: CLUB (antique gold vector glyphs) */}
        <g>
          <path
            d="M 89 15 C 80 6 65 2 48 2 C 19 2 3 20 3 50 C 3 80 19 98 49 98 C 66 98 81 93 91 83 L 84 65 C 76 74 64 79 50 79 C 32 79 23 68 23 50 C 23 32 32 21 50 21 C 63 21 75 25 83 33 Z"
            fill="#C8B674"
            fillRule="evenodd"
            transform="translate(167.97 194.00) scale(0.3700)"
          />
          <path
            d="M 5 5 L 35 5 L 35 10.5 C 31 11 29.5 12.5 29.5 16.5 L 29.5 77.5 L 72 77.5 C 76 77.5 78 75.5 78.5 71.5 L 84 71.5 L 84 95 L 5 95 L 5 89.5 C 9 89 10.5 87.5 10.5 83.5 L 10.5 16.5 C 10.5 12.5 9 11 5 10.5 Z"
            fill="#C8B674"
            fillRule="evenodd"
            transform="translate(218.47 194.00) scale(0.3700)"
          />
          <path
            d="M 4 5 L 33 5 L 33 10.5 C 29 11 27.5 12.5 27.5 16.5 L 27.5 55 C 27.5 70 36 78.5 51 78.5 C 66 78.5 74.5 70 74.5 55 L 74.5 16.5 C 74.5 12.5 73 11 69 10.5 L 69 5 L 98 5 L 98 10.5 C 94 11 92.5 12.5 92.5 16.5 L 92.5 56 C 92.5 82 76.5 97 51 97 C 25.5 97 9.5 82 9.5 56 L 9.5 16.5 C 9.5 12.5 8 11 4 10.5 Z"
            fill="#C8B674"
            fillRule="evenodd"
            transform="translate(264.53 194.00) scale(0.3700)"
          />
          <path
            d="M 5 5 L 57 5 C 78 5 90.5 13.5 90.5 28.5 C 90.5 38 84 44.5 74.5 47.8 C 87 50.8 94.5 59 94.5 70.5 C 94.5 86.5 81 95 58 95 L 5 95 L 5 89.5 C 9 89 10.5 87.5 10.5 83.5 L 10.5 16.5 C 10.5 12.5 9 11 5 10.5 Z M 29 20.5 L 29 41.5 L 54.5 41.5 C 65.5 41.5 71.5 37 71.5 30.8 C 71.5 24.5 65.5 20.5 54.5 20.5 Z M 29 56.5 L 29 79.5 L 56.5 79.5 C 68.5 79.5 75.5 75 75.5 67.8 C 75.5 60.5 68.5 56.5 56.5 56.5 Z"
            fill="#C8B674"
            fillRule="evenodd"
            transform="translate(315.77 194.00) scale(0.3700)"
          />
        </g>

        {/* Wordmark: URMENETA (warm ivory vector glyphs) */}
        <g>
          <path
            d="M 4 5 L 33 5 L 33 10.5 C 29 11 27.5 12.5 27.5 16.5 L 27.5 55 C 27.5 70 36 78.5 51 78.5 C 66 78.5 74.5 70 74.5 55 L 74.5 16.5 C 74.5 12.5 73 11 69 10.5 L 69 5 L 98 5 L 98 10.5 C 94 11 92.5 12.5 92.5 16.5 L 92.5 56 C 92.5 82 76.5 97 51 97 C 25.5 97 9.5 82 9.5 56 L 9.5 16.5 C 9.5 12.5 8 11 4 10.5 Z"
            fill="#EFF1E9"
            fillRule="evenodd"
            transform="translate(42.13 241.00) scale(0.4300)"
          />
          <path
            d="M 5 5 L 58 5 C 80 5 93 15 93 33 C 93 46.5 84.5 55.5 71 59 L 91 84.5 C 93 87.5 95 89 98.5 89.5 L 98.5 95 L 69 95 L 69 89.5 C 72 89 72.5 87.5 70.5 84.5 L 52 61 L 29 61 L 29 83.5 C 29 87.5 30.5 89 34.5 89.5 L 34.5 95 L 5 95 L 5 89.5 C 9 89 10.5 87.5 10.5 83.5 L 10.5 16.5 C 10.5 12.5 9 11 5 10.5 Z M 29 20.5 L 29 46 L 56 46 C 68 46 74.5 41 74.5 33 C 74.5 25 68 20.5 56 20.5 Z"
            fill="#EFF1E9"
            fillRule="evenodd"
            transform="translate(97.99 241.00) scale(0.4300)"
          />
          <path
            d="M 4 5 L 34 5 L 61 59 L 88 5 L 118 5 L 118 10.5 C 114 11 112.5 12.5 112.5 16.5 L 112.5 83.5 C 112.5 87.5 114 89 118 89.5 L 118 95 L 89 95 L 89 89.5 C 93 89 94.5 87.5 94.5 83.5 L 94.5 32 L 66.5 86.5 L 55.5 86.5 L 27.5 32 L 27.5 83.5 C 27.5 87.5 29 89 33 89.5 L 33 95 L 4 95 L 4 89.5 C 8 89 9.5 87.5 9.5 83.5 L 9.5 16.5 C 9.5 12.5 8 11 4 10.5 Z"
            fill="#EFF1E9"
            fillRule="evenodd"
            transform="translate(153.85 241.00) scale(0.4300)"
          />
          <path
            d="M 5 5 L 85 5 L 85 27 L 79.5 27 C 79 23 77 21 73 21 L 29 21 L 29 42 L 66 42 C 69.5 42 71.5 40.5 72 37 L 77.5 37 L 77.5 62 L 72 62 C 71.5 58.5 69.5 57 66 57 L 29 57 L 29 79 L 74 79 C 78 79 80 77 80.5 73 L 86 73 L 86 95 L 5 95 L 5 89.5 C 9 89 10.5 87.5 10.5 83.5 L 10.5 16.5 C 10.5 12.5 9 11 5 10.5 Z"
            fill="#EFF1E9"
            fillRule="evenodd"
            transform="translate(218.31 241.00) scale(0.4300)"
          />
          <path
            d="M 4 5 L 33 5 L 77 64 L 77 16.5 C 77 12.5 75.5 11 71.5 10.5 L 71.5 5 L 99 5 L 99 10.5 C 95 11 93.5 12.5 93.5 16.5 L 93.5 95 L 75 95 L 27 30 L 27 83.5 C 27 87.5 28.5 89 32.5 89.5 L 32.5 95 L 4 95 L 4 89.5 C 8 89 9.5 87.5 9.5 83.5 L 9.5 16.5 C 9.5 12.5 8 11 4 10.5 Z"
            fill="#EFF1E9"
            fillRule="evenodd"
            transform="translate(269.87 241.00) scale(0.4300)"
          />
          <path
            d="M 5 5 L 85 5 L 85 27 L 79.5 27 C 79 23 77 21 73 21 L 29 21 L 29 42 L 66 42 C 69.5 42 71.5 40.5 72 37 L 77.5 37 L 77.5 62 L 72 62 C 71.5 58.5 69.5 57 66 57 L 29 57 L 29 79 L 74 79 C 78 79 80 77 80.5 73 L 86 73 L 86 95 L 5 95 L 5 89.5 C 9 89 10.5 87.5 10.5 83.5 L 10.5 16.5 C 10.5 12.5 9 11 5 10.5 Z"
            fill="#EFF1E9"
            fillRule="evenodd"
            transform="translate(326.59 241.00) scale(0.4300)"
          />
          <path
            d="M 3 5 L 95 5 L 95 28 L 89.5 28 C 89 24 87 22 83 22 L 58 22 L 58 83.5 C 58 87.5 59.5 89 63.5 89.5 L 63.5 95 L 34.5 95 L 34.5 89.5 C 38.5 89 40 87.5 40 83.5 L 40 22 L 15 22 C 11 22 9 24 8.5 28 L 3 28 Z"
            fill="#EFF1E9"
            fillRule="evenodd"
            transform="translate(378.15 241.00) scale(0.4300)"
          />
          <path
            d="M 39 5 L 67 5 L 99 84.5 C 100.5 88 102 89 104 89.5 L 104 95 L 73.5 95 L 73.5 89.5 C 76.5 89 78 88 77 85 L 70.5 69 L 35.5 69 L 29 85 C 28 88 29.5 89 32.5 89.5 L 32.5 95 L 2 95 L 2 89.5 C 4 89 5.5 88 7 84.5 Z M 53 24 L 40 55 L 66 55 Z"
            fill="#EFF1E9"
            fillRule="evenodd"
            transform="translate(432.29 241.00) scale(0.4300)"
          />
        </g>

        {/* Sub-line: LOUNGEBAR & RESTAURANT */}
        <g
          fontFamily="'Plus Jakarta Sans', 'DM Sans', system-ui, -apple-system, sans-serif"
          fontSize="13"
          fontWeight="700"
        >
          <text x="237" y="308" textAnchor="end" fill="#C8B674" letterSpacing="5.2">
            LOUNGEBAR
          </text>
          <text x="253" y="308" textAnchor="middle" fill="#EFF1E9" fontSize="14">
            &amp;
          </text>
          <text x="270" y="308" textAnchor="start" fill="#EFF1E9" letterSpacing="5.2">
            RESTAURANT
          </text>
        </g>

        {/* Signature endorsement: BY LA BARRA */}
        <text
          x="260"
          y="335"
          textAnchor="middle"
          fill="#9DB5AF"
          fontFamily="'DM Sans', system-ui, -apple-system, sans-serif"
          fontSize="10.5"
          fontWeight="500"
          letterSpacing="6.8"
        >
          BY LA BARRA
        </text>
      </svg>
    </div>
  );
}
