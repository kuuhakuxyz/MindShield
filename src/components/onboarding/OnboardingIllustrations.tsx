import React from 'react';

/**
 * Cohesive minimalist editorial vector illustrations for MindShield onboarding & welcome.
 * Strict palette adherence: Navy #24324A / #172338, Lavender #E9E5FF / #8578E8,
 * Mint #DDF5E9 / #4D9B79, Sky #E3F0FC / #6B9DD4, Warm Cream #FBF8F3.
 */

export function SlidePatternsIllustration() {
  return (
    <svg
      viewBox="0 0 340 248"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="w-full max-w-[285px] sm:max-w-[310px] max-h-[29dvh] sm:max-h-[215px] h-auto mx-auto"
      role="img"
      aria-label="Illustration of a student resting calmly surrounded by floating sleep, screen time, and wellness cards"
    >
      {/* Organic ambient backdrop blobs */}
      <ellipse cx="170" cy="136" rx="132" ry="96" fill="#E9E5FF" fillOpacity="0.58" />
      <circle cx="256" cy="82" r="52" fill="#DDF5E9" fillOpacity="0.68" />
      <circle cx="78" cy="174" r="44" fill="#E3F0FC" fillOpacity="0.75" />

      {/* Ground shadow */}
      <ellipse cx="170" cy="216" rx="88" ry="12" fill="#24324A" fillOpacity="0.08" />

      {/* Calm editorial student figure seated with laptop */}
      {/* Cushion / warm seat */}
      <rect x="116" y="182" width="108" height="32" rx="16" fill="#FBF8F3" stroke="#E5DEC9" strokeWidth="1.5" />
      {/* Seated torso */}
      <path d="M142 184C142 153 153 140 170 140C187 140 198 153 198 184H142Z" fill="#24324A" />
      {/* Soft lavender collar */}
      <path d="M161 142C164 148 176 148 179 142" stroke="#E9E5FF" strokeWidth="3" strokeLinecap="round" />
      {/* Head */}
      <circle cx="170" cy="117" r="18" fill="#F6DAC8" />
      {/* Stylized hair */}
      <path d="M152 116C152 103 161 96 172 96C182 96 189 103 189 114C185 109 178 106 168 107C160 108 155 112 152 116Z" fill="#172338" />
      {/* Peaceful eyes */}
      <path d="M163 118C164.5 119.8 166.5 119.8 168 118" stroke="#172338" strokeWidth="1.7" strokeLinecap="round" />
      <path d="M174 118C175.5 119.8 177.5 119.8 179 118" stroke="#172338" strokeWidth="1.7" strokeLinecap="round" />
      {/* Gentle smile */}
      <path d="M167 125C169 127 172 127 174 125" stroke="#8F5B3C" strokeWidth="1.6" strokeLinecap="round" />
      {/* Minimal notebook / tablet in lap */}
      <rect x="148" y="168" width="44" height="24" rx="6" fill="#FFFFFF" stroke="#DCE1EC" strokeWidth="1.5" />
      <line x1="156" y1="176" x2="184" y2="176" stroke="#8578E8" strokeWidth="2.5" strokeLinecap="round" />
      <line x1="156" y1="183" x2="176" y2="183" stroke="#CBD3E1" strokeWidth="2.5" strokeLinecap="round" />

      {/* Floating Card 1: Sleep Rhythm (Top Left) */}
      <g filter="url(#softShadow1)">
        <rect x="22" y="42" width="112" height="58" rx="16" fill="#FFFFFF" stroke="#E9ECF2" strokeWidth="1.2" />
        <circle cx="44" cy="71" r="13" fill="#E3F0FC" />
        {/* Crescent moon */}
        <path d="M47 65.8C43.5 66.5 41.3 69.9 42.1 73.4C42.9 76.8 46.3 78.8 49.7 77.9C47.1 79.4 43.7 78.8 41.6 76.4C39.2 73.7 39.4 69.5 42.1 67.1C43.5 65.9 45.3 65.4 47 65.8Z" fill="#6B9DD4" />
        <text x="64" y="65" fill="#5E687B" fontSize="9.5" fontWeight="600" fontFamily="Manrope, sans-serif">Sleep</text>
        <text x="64" y="81" fill="#172338" fontSize="13.5" fontWeight="800" fontFamily="Manrope, sans-serif">7h 20m</text>
      </g>

      {/* Floating Card 2: Wellbeing Signal (Top Right) */}
      <g filter="url(#softShadow1)">
        <rect x="210" y="34" width="110" height="66" rx="16" fill="#FFFFFF" stroke="#E9ECF2" strokeWidth="1.2" />
        {/* Mini semi-arc */}
        <path d="M236 74 A 24 24 0 0 1 284 74" stroke="#DDF5E9" strokeWidth="6" strokeLinecap="round" />
        <path d="M236 74 A 24 24 0 0 1 255 51.5" stroke="#4D9B79" strokeWidth="6" strokeLinecap="round" />
        <circle cx="255" cy="51.5" r="3.5" fill="#FFFFFF" stroke="#4D9B79" strokeWidth="2" />
        <text x="260" y="75" textAnchor="middle" fill="#172338" fontSize="13" fontWeight="800" fontFamily="Manrope, sans-serif">32</text>
        <text x="260" y="90" textAnchor="middle" fill="#2D6E52" fontSize="9.5" fontWeight="700" fontFamily="Manrope, sans-serif">Calm signal</text>
      </g>

      {/* Floating Card 3: Screen Balance (Bottom Left) */}
      <g filter="url(#softShadow1)">
        <rect x="18" y="132" width="96" height="46" rx="14" fill="#FFFFFF" stroke="#E9ECF2" strokeWidth="1.2" />
        <rect x="30" y="146" width="24" height="6" rx="3" fill="#24324A" />
        <rect x="57" y="146" width="16" height="6" rx="3" fill="#8578E8" />
        <text x="30" y="167" fill="#5E687B" fontSize="9.5" fontWeight="600" fontFamily="Manrope, sans-serif">Screen balance</text>
      </g>

      {/* Floating Card 4: Calendar Dot (Bottom Right) */}
      <g filter="url(#softShadow1)">
        <rect x="232" y="134" width="90" height="50" rx="14" fill="#FFFFFF" stroke="#E9ECF2" strokeWidth="1.2" />
        <text x="244" y="153" fill="#5E687B" fontSize="9" fontWeight="700" fontFamily="Manrope, sans-serif">THIS WEEK</text>
        <circle cx="249" cy="168" r="4" fill="#DDF5E9" />
        <circle cx="263" cy="168" r="4" fill="#8578E8" />
        <circle cx="277" cy="168" r="4" fill="#4D9B79" />
        <circle cx="291" cy="168" r="4" fill="#E3F0FC" />
        <circle cx="305" cy="168" r="4" fill="#DDF5E9" />
      </g>

      <defs>
        <filter id="softShadow1" x="0" y="0" width="340" height="248" filterUnits="userSpaceOnUse" colorInterpolationFilters="sRGB">
          <feDropShadow dx="0" dy="8" stdDeviation="8" floodColor="#172338" floodOpacity="0.06" />
        </filter>
      </defs>
    </svg>
  );
}

export function SlideWorkloadIllustration() {
  return (
    <svg
      viewBox="0 0 340 248"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="w-full max-w-[285px] sm:max-w-[310px] max-h-[29dvh] sm:max-h-[215px] h-auto mx-auto"
      role="img"
      aria-label="Illustration of a clean weekly academic planner with organized assignment cards and completion checkmarks"
    >
      {/* Ambient soft shapes */}
      <ellipse cx="172" cy="130" rx="134" ry="94" fill="#E3F0FC" fillOpacity="0.65" />
      <circle cx="80" cy="68" r="42" fill="#E9E5FF" fillOpacity="0.7" />
      <circle cx="272" cy="184" r="42" fill="#DDF5E9" fillOpacity="0.72" />

      {/* Main Floating Weekly Planner Card */}
      <g filter="url(#softShadow2)">
        <rect x="48" y="34" width="244" height="176" rx="22" fill="#FFFFFF" stroke="#E9ECF2" strokeWidth="1.5" />
        {/* Header bar */}
        <text x="68" y="61" fill="#172338" fontSize="13" fontWeight="800" fontFamily="Manrope, sans-serif">Weekly rhythm</text>
        <rect x="218" y="48" width="54" height="18" rx="9" fill="#DDF5E9" />
        <text x="245" y="60.5" textAnchor="middle" fill="#235D44" fontSize="9.5" fontWeight="700" fontFamily="Manrope, sans-serif">Balanced</text>

        {/* Mon - Sun mini date row */}
        {['M', 'T', 'W', 'T', 'F', 'S', 'S'].map((letter, idx) => {
          const x = 68 + idx * 30;
          const isHighlight = idx === 3;
          return (
            <g key={`${letter}-${idx}`}>
              <rect
                x={x}
                y="74"
                width="24"
                height="28"
                rx="8"
                fill={isHighlight ? '#24324A' : '#F6F7FB'}
              />
              <text
                x={x + 12}
                y="87"
                textAnchor="middle"
                fill={isHighlight ? '#FFFFFF' : '#5E687B'}
                fontSize="9"
                fontWeight="700"
                fontFamily="Manrope, sans-serif"
              >
                {letter}
              </text>
              <circle
                cx={x + 12}
                cy="95"
                r="2.3"
                fill={isHighlight ? '#7FD1AA' : idx === 1 || idx === 4 ? '#8578E8' : '#CBD3E1'}
              />
            </g>
          );
        })}

        {/* Task Row 1 - Completed */}
        <rect x="68" y="114" width="204" height="36" rx="12" fill="#FAFBFD" stroke="#EFF2F7" strokeWidth="1.2" />
        <rect x="78" y="123" width="18" height="18" rx="6" fill="#4D9B79" />
        <path d="M83 132L86 135L91.5 129" stroke="#FFFFFF" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        <text x="106" y="130" fill="#5E687B" fontSize="10.5" fontWeight="700" fontFamily="Manrope, sans-serif">HCI Prototype Wireframes</text>
        <text x="106" y="142" fill="#4D9B79" fontSize="9" fontWeight="600" fontFamily="Manrope, sans-serif">Completed ahead of schedule</text>

        {/* Task Row 2 - In Progress */}
        <rect x="68" y="158" width="204" height="36" rx="12" fill="#FBF8F3" stroke="#EDE3D5" strokeWidth="1.2" />
        <rect x="78" y="167" width="18" height="18" rx="6" fill="#FFFFFF" stroke="#8578E8" strokeWidth="1.8" />
        <text x="106" y="174" fill="#172338" fontSize="10.5" fontWeight="700" fontFamily="Manrope, sans-serif">Database Assignment 2</text>
        {/* Subtle progress bar */}
        <rect x="106" y="180" width="96" height="5" rx="2.5" fill="#E9E5FF" />
        <rect x="106" y="180" width="62" height="5" rx="2.5" fill="#8578E8" />
      </g>

      {/* Floating gentle step badge bottom-right */}
      <g filter="url(#softShadow2)">
        <rect x="206" y="188" width="114" height="38" rx="13" fill="#24324A" />
        <circle cx="224" cy="207" r="7" fill="#DDF5E9" />
        <path d="M221 207L223.2 209.2L227.5 204.8" stroke="#235D44" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
        <text x="237" y="210.5" fill="#FFFFFF" fontSize="10" fontWeight="700" fontFamily="Manrope, sans-serif">2 steps eased</text>
      </g>

      <defs>
        <filter id="softShadow2" x="0" y="0" width="340" height="248" filterUnits="userSpaceOnUse" colorInterpolationFilters="sRGB">
          <feDropShadow dx="0" dy="10" stdDeviation="10" floodColor="#172338" floodOpacity="0.08" />
        </filter>
      </defs>
    </svg>
  );
}

export function SlideSupportIllustration() {
  return (
    <svg
      viewBox="0 0 340 248"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="w-full max-w-[285px] sm:max-w-[310px] max-h-[29dvh] sm:max-h-[215px] h-auto mx-auto"
      role="img"
      aria-label="Illustration of a phone against a peaceful night sky displaying a gentle break reminder notification"
    >
      {/* Peaceful evening sky card backdrop */}
      <rect x="30" y="24" width="280" height="196" rx="34" fill="url(#nightSkyGrad)" />

      {/* Soft clouds */}
      <path d="M56 178C56 169 64 162 74 162C79 154 90 151 99 156C106 156 112 162 112 170C112 175 108 178 103 178H56Z" fill="#E9E5FF" fillOpacity="0.16" />
      <path d="M236 164C236 157 242 151 250 151C254 145 264 143 271 147C277 147 282 152 282 158C282 162 279 164 275 164H236Z" fill="#DDF5E9" fillOpacity="0.18" />

      {/* Crescent Moon */}
      <path
        d="M84 54C74.5 56 68.5 65 70.5 74.5C72.5 84 82 89.5 91.5 87C84 91.5 74.5 89.5 69 83C62 75 63 63 71 56.5C75 53.5 79.5 52.8 84 54Z"
        fill="#FBF8F3"
      />
      {/* Gentle stars */}
      <circle cx="256" cy="56" r="2.6" fill="#DDF5E9" fillOpacity="0.9" />
      <circle cx="276" cy="76" r="1.8" fill="#E9E5FF" fillOpacity="0.85" />
      <circle cx="102" cy="108" r="2" fill="#E9E5FF" fillOpacity="0.7" />
      <circle cx="66" cy="122" r="1.6" fill="#FBF8F3" fillOpacity="0.65" />

      {/* Sleek Mobile Phone Mockup */}
      <g filter="url(#softShadow3)">
        <rect x="116" y="42" width="108" height="178" rx="24" fill="#24324A" stroke="rgba(233,229,255,0.28)" strokeWidth="1.5" />
        <rect x="123" y="50" width="94" height="162" rx="18" fill="#F6F7FB" />
        {/* Top pill speaker */}
        <rect x="155" y="56" width="30" height="4" rx="2" fill="#DCE1EC" />
        {/* Clock inside phone */}
        <text x="170" y="84" textAnchor="middle" fill="#172338" fontSize="16" fontWeight="800" fontFamily="Manrope, sans-serif">10:15</text>
        <text x="170" y="96" textAnchor="middle" fill="#5E687B" fontSize="8.5" fontWeight="600" fontFamily="Manrope, sans-serif">Wind-down window</text>
        {/* Subtle breathing ring inside phone */}
        <circle cx="170" cy="176" r="18" fill="#DDF5E9" fillOpacity="0.85" />
        <circle cx="170" cy="176" r="10" fill="#4D9B79" fillOpacity="0.35" />
      </g>

      {/* Floating Notification Banner overlapping phone */}
      <g filter="url(#softShadow3)">
        <rect x="70" y="108" width="200" height="52" rx="16" fill="#FFFFFF" stroke="#E9ECF2" strokeWidth="1.2" />
        <rect x="82" y="120" width="28" height="28" rx="10" fill="#DDF5E9" />
        {/* Mint leaf icon */}
        <path d="M96 141C96 134 100.5 130 102.5 128.5C96.5 128.2 91.5 131.5 90.8 136.8C90.4 139.2 92 141 94.5 141H96Z" fill="#4D9B79" />
        <text x="119" y="131" fill="#172338" fontSize="11.5" fontWeight="800" fontFamily="Manrope, sans-serif">Time for a little break 🌿</text>
        <text x="119" y="146" fill="#5E687B" fontSize="9.5" fontWeight="600" fontFamily="Manrope, sans-serif">20-min screen-free wind-down</text>
      </g>

      <defs>
        <linearGradient id="nightSkyGrad" x1="30" y1="24" x2="310" y2="220" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#172338" />
          <stop offset="55%" stopColor="#24324A" />
          <stop offset="100%" stopColor="#353E69" />
        </linearGradient>
        <filter id="softShadow3" x="0" y="0" width="340" height="248" filterUnits="userSpaceOnUse" colorInterpolationFilters="sRGB">
          <feDropShadow dx="0" dy="10" stdDeviation="10" floodColor="#172338" floodOpacity="0.16" />
        </filter>
      </defs>
    </svg>
  );
}

export function WelcomeBalanceIllustration() {
  return (
    <svg
      viewBox="0 0 340 210"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="w-full max-w-[280px] sm:max-w-[310px] max-h-[26dvh] sm:max-h-[195px] h-auto mx-auto"
      role="img"
      aria-label="Illustration representing balance between university studies and personal well-being"
    >
      {/* Soft organic backdrop */}
      <ellipse cx="170" cy="112" rx="132" ry="78" fill="#E9E5FF" fillOpacity="0.52" />
      <circle cx="90" cy="88" r="46" fill="#DDF5E9" fillOpacity="0.72" />
      <circle cx="254" cy="126" r="44" fill="#E3F0FC" fillOpacity="0.78" />

      {/* Harmonious balance beam */}
      <path d="M74 152C122 140 218 140 266 152" stroke="#24324A" strokeWidth="3" strokeLinecap="round" />
      {/* Center pivot stone */}
      <path d="M156 172L170 144L184 172H156Z" fill="#24324A" />
      <circle cx="170" cy="144" r="5" fill="#8578E8" />

      {/* Left side: Academic books / notebook */}
      <g filter="url(#welcomeShadow)">
        <rect x="44" y="88" width="110" height="50" rx="14" fill="#FFFFFF" stroke="#E9ECF2" strokeWidth="1.2" />
        <rect x="56" y="100" width="22" height="26" rx="6" fill="#E3F0FC" />
        <line x1="62" y1="108" x2="72" y2="108" stroke="#6B9DD4" strokeWidth="2" strokeLinecap="round" />
        <line x1="62" y1="115" x2="72" y2="115" stroke="#6B9DD4" strokeWidth="2" strokeLinecap="round" />
        <text x="86" y="111" fill="#172338" fontSize="10.5" fontWeight="800" fontFamily="Manrope, sans-serif">Studies</text>
        <text x="86" y="124" fill="#5E687B" fontSize="9" fontWeight="600" fontFamily="Manrope, sans-serif">Clear pace</text>
      </g>

      {/* Right side: Personal Rest & Well-being */}
      <g filter="url(#welcomeShadow)">
        <rect x="184" y="88" width="114" height="50" rx="14" fill="#FFFFFF" stroke="#E9ECF2" strokeWidth="1.2" />
        <circle cx="204" cy="113" r="13" fill="#DDF5E9" />
        <path d="M204 120C204 113 208.5 109 210.5 107.5C204.5 107.2 199.5 110.5 198.8 115.8C198.4 118.2 200 120 202.5 120H204Z" fill="#4D9B79" />
        <text x="224" y="111" fill="#172338" fontSize="10.5" fontWeight="800" fontFamily="Manrope, sans-serif">Well-being</text>
        <text x="224" y="124" fill="#2D6E52" fontSize="9" fontWeight="600" fontFamily="Manrope, sans-serif">Room to rest</text>
      </g>

      {/* Sun / calm aura floating above center */}
      <circle cx="170" cy="54" r="18" fill="#FBF8F3" stroke="#EDE3D5" strokeWidth="1.5" />
      <circle cx="170" cy="54" r="9" fill="#8578E8" fillOpacity="0.3" />
      <circle cx="170" cy="54" r="4.5" fill="#4D9B79" />

      <defs>
        <filter id="welcomeShadow" x="0" y="0" width="340" height="210" filterUnits="userSpaceOnUse" colorInterpolationFilters="sRGB">
          <feDropShadow dx="0" dy="8" stdDeviation="8" floodColor="#172338" floodOpacity="0.06" />
        </filter>
      </defs>
    </svg>
  );
}
