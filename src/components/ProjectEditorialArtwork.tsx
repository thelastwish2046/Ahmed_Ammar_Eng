interface ProjectEditorialArtworkProps {
  roleId: string;
}

/**
 * Minimalist editorial architectural line drawings (Claude/Anthropic editorial style)
 * for site roles without site photography. Adapts seamlessly to Light and OLED Dark modes.
 */
export function ProjectEditorialArtwork({ roleId }: ProjectEditorialArtworkProps) {
  if (roleId === 'r3') {
    // Command Headquarters, Al Tajy Camp — structural colonnade, raft slab & drafting arc
    return (
      <div
        aria-hidden="true"
        className="w-full h-full flex items-center justify-center bg-[#EAE2D6] dark:bg-[#141210] text-[#1E1C18] dark:text-[#E5DDD2]"
      >
        <svg
          viewBox="0 0 320 180"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="w-full h-full max-w-[320px] max-h-[180px]"
        >
          {/* Subtle architectural compass arc */}
          <path
            d="M214 34 A62 62 0 0 1 258 94"
            className="stroke-[#7A5C3A]/40 dark:stroke-[#C9A574]/40"
            strokeWidth="1.25"
            strokeDasharray="3 4"
            strokeLinecap="round"
          />

          {/* Warm bronze geometric accent plane behind central bay */}
          <rect
            x="116"
            y="50"
            width="88"
            height="72"
            rx="2"
            className="fill-[#7A5C3A]/16 dark:fill-[#C9A574]/15"
          />

          {/* Ground datum line */}
          <line
            x1="34"
            y1="138"
            x2="286"
            y2="138"
            stroke="currentColor"
            strokeOpacity="0.35"
            strokeWidth="1.25"
            strokeLinecap="round"
          />

          {/* Raft foundation slab (bronze accent fill + crisp outline) */}
          <rect
            x="64"
            y="122"
            width="192"
            height="16"
            rx="1.5"
            className="fill-[#7A5C3A]/28 dark:fill-[#C9A574]/26 stroke-[#7A5C3A] dark:stroke-[#C9A574]"
            strokeWidth="1.5"
          />
          {/* Subtle rebar hatching ticks inside raft slab */}
          <line
            x1="74"
            y1="130"
            x2="246"
            y2="130"
            className="stroke-[#7A5C3A]/65 dark:stroke-[#C9A574]/65"
            strokeWidth="1.2"
            strokeDasharray="6 5"
            strokeLinecap="round"
          />

          {/* Main structural roof beam / entablature */}
          <rect
            x="72"
            y="56"
            width="176"
            height="10"
            rx="1.5"
            stroke="currentColor"
            strokeWidth="1.5"
          />

          {/* Upper command penthouse block */}
          <rect
            x="122"
            y="40"
            width="76"
            height="16"
            rx="1.5"
            stroke="currentColor"
            strokeWidth="1.5"
          />

          {/* Rhythmic structural columns (representing 154 columns) */}
          {[84, 108, 132, 160, 188, 212, 236].map((x) => (
            <line
              key={x}
              x1={x}
              y1="66"
              x2={x}
              y2="122"
              stroke="currentColor"
              strokeWidth="1.75"
              strokeLinecap="round"
            />
          ))}

          {/* Mid structural floor slab */}
          <line
            x1="76"
            y1="94"
            x2="244"
            y2="94"
            stroke="currentColor"
            strokeWidth="1.4"
            strokeLinecap="round"
          />

          {/* Subtle dimension marker lines on left */}
          <line
            x1="50"
            y1="56"
            x2="50"
            y2="122"
            className="stroke-[#7A5C3A]/55 dark:stroke-[#C9A574]/55"
            strokeWidth="1.15"
            strokeLinecap="round"
          />
          <line
            x1="46"
            y1="56"
            x2="54"
            y2="56"
            className="stroke-[#7A5C3A]/55 dark:stroke-[#C9A574]/55"
            strokeWidth="1.15"
            strokeLinecap="round"
          />
          <line
            x1="46"
            y1="122"
            x2="54"
            y2="122"
            className="stroke-[#7A5C3A]/55 dark:stroke-[#C9A574]/55"
            strokeWidth="1.15"
            strokeLinecap="round"
          />
        </svg>
      </div>
    );
  }

  // Al-Rehab Residential Complex (r5) — stepped residential elevations & surveying sightline
  return (
    <div
      aria-hidden="true"
      className="w-full h-full flex items-center justify-center bg-[#EAE2D6] dark:bg-[#141210] text-[#1E1C18] dark:text-[#E5DDD2]"
    >
      <svg
        viewBox="0 0 320 180"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-full h-full max-w-[320px] max-h-[180px]"
      >
        {/* Soft warm sun / horizon circle accent */}
        <circle
          cx="236"
          cy="56"
          r="16"
          className="fill-[#7A5C3A]/20 dark:fill-[#C9A574]/20"
        />

        {/* Ground line */}
        <line
          x1="34"
          y1="138"
          x2="286"
          y2="138"
          stroke="currentColor"
          strokeOpacity="0.35"
          strokeWidth="1.25"
          strokeLinecap="round"
        />

        {/* Left residential block (stepped volume with subtle bronze wash) */}
        <rect
          x="68"
          y="76"
          width="54"
          height="62"
          rx="1.5"
          className="fill-[#7A5C3A]/14 dark:fill-[#C9A574]/14"
          stroke="currentColor"
          strokeWidth="1.5"
        />
        {/* Left block minimalist window bars */}
        {[88, 102, 116].map((y) => (
          <g key={y}>
            <line
              x1="80"
              y1={y}
              x2="92"
              y2={y}
              stroke="currentColor"
              strokeWidth="1.4"
              strokeLinecap="round"
            />
            <line
              x1="100"
              y1={y}
              x2="110"
              y2={y}
              stroke="currentColor"
              strokeWidth="1.4"
              strokeLinecap="round"
            />
          </g>
        ))}

        {/* Center taller residential tower */}
        <rect
          x="122"
          y="46"
          width="66"
          height="92"
          rx="1.5"
          className="fill-[#EAE2D6] dark:fill-[#141210]"
          stroke="currentColor"
          strokeWidth="1.6"
        />
        {/* Bronze architectural vertical fin / stair core */}
        <rect
          x="166"
          y="46"
          width="22"
          height="92"
          className="fill-[#7A5C3A]/24 dark:fill-[#C9A574]/22 stroke-[#7A5C3A] dark:stroke-[#C9A574]"
          strokeWidth="1.4"
        />
        {/* Center tower window lines */}
        {[62, 76, 90, 104, 118].map((y) => (
          <line
            key={y}
            x1="134"
            y1={y}
            x2="156"
            y2={y}
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
          />
        ))}

        {/* Right low residential wing */}
        <rect
          x="188"
          y="92"
          width="48"
          height="46"
          rx="1.5"
          stroke="currentColor"
          strokeWidth="1.5"
        />
        {[106, 120].map((y) => (
          <line
            key={y}
            x1="200"
            y1={y}
            x2="224"
            y2={y}
            stroke="currentColor"
            strokeWidth="1.4"
            strokeLinecap="round"
          />
        ))}

        {/* Minimalist surveying level tripod on right foreground */}
        <g className="stroke-[#7A5C3A] dark:stroke-[#C9A574]" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round">
          <rect x="251" y="106" width="12" height="6" rx="1" />
          <line x1="257" y1="112" x2="249" y2="138" />
          <line x1="257" y1="112" x2="257" y2="138" />
          <line x1="257" y1="112" x2="265" y2="138" />
        </g>
        {/* Subtle surveying sightline */}
        <line
          x1="190"
          y1="109"
          x2="248"
          y2="109"
          className="stroke-[#7A5C3A]/50 dark:stroke-[#C9A574]/50"
          strokeWidth="1.15"
          strokeDasharray="3 4"
          strokeLinecap="round"
        />
      </svg>
    </div>
  );
}
