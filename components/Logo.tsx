"use client";

interface LogoProps {
  size?: number;
  withText?: boolean;
  light?: boolean;
}

export default function Logo({ size = 40, withText = true, light = false }: LogoProps) {
  return (
    <div className="flex items-center gap-3">
      {/* SVG Logo: S and V interleaved inside a circuit-board hexagon */}
      <svg
        width={size}
        height={size}
        viewBox="0 0 48 48"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-label="Saivira logo"
      >
        {/* Hexagon background */}
        <polygon
          points="24,2 44,13 44,35 24,46 4,35 4,13"
          fill="url(#grad)"
          stroke="none"
        />
        {/* Circuit dots at corners */}
        <circle cx="24" cy="2"  r="1.8" fill="rgba(255,255,255,0.4)" />
        <circle cx="44" cy="13" r="1.8" fill="rgba(255,255,255,0.4)" />
        <circle cx="44" cy="35" r="1.8" fill="rgba(255,255,255,0.4)" />
        <circle cx="24" cy="46" r="1.8" fill="rgba(255,255,255,0.4)" />
        <circle cx="4"  cy="35" r="1.8" fill="rgba(255,255,255,0.4)" />
        <circle cx="4"  cy="13" r="1.8" fill="rgba(255,255,255,0.4)" />
        {/* Circuit trace lines */}
        <line x1="14" y1="24" x2="20" y2="24" stroke="rgba(255,255,255,0.3)" strokeWidth="1"/>
        <line x1="28" y1="24" x2="34" y2="24" stroke="rgba(255,255,255,0.3)" strokeWidth="1"/>
        <line x1="24" y1="10" x2="24" y2="16" stroke="rgba(255,255,255,0.3)" strokeWidth="1"/>
        <line x1="24" y1="32" x2="24" y2="38" stroke="rgba(255,255,255,0.3)" strokeWidth="1"/>
        {/* S letter */}
        <path
          d="M18.5 19.5 C18.5 18 19.5 17 21.5 17 C23.5 17 24.5 18 24.5 19.5 C24.5 21 23 21.8 21 22.5 C19 23.2 17.5 24.2 17.5 26 C17.5 27.8 18.8 29 21 29 C23.2 29 24.5 27.8 24.5 26.2"
          stroke="white"
          strokeWidth="2.2"
          strokeLinecap="round"
          fill="none"
        />
        {/* V letter */}
        <path
          d="M25.5 17 L29.5 27 L33.5 17"
          stroke="rgba(255,255,255,0.9)"
          strokeWidth="2.2"
          strokeLinecap="round"
          strokeLinejoin="round"
          fill="none"
        />
        <defs>
          <linearGradient id="grad" x1="4" y1="2" x2="44" y2="46" gradientUnits="userSpaceOnUse">
            <stop offset="0%"   stopColor="#4f46e5" />
            <stop offset="100%" stopColor="#0ea5e9" />
          </linearGradient>
        </defs>
      </svg>

      {withText && (
        <div className="flex flex-col leading-none">
          <span
            className={`text-xl font-bold tracking-tight ${
              light ? "text-white" : "text-gray-900"
            }`}
          >
            Saivira
          </span>
          <span
            className={`text-xs font-medium tracking-widest uppercase ${
              light ? "text-indigo-200" : "text-indigo-500"
            }`}
          >
            Technologies
          </span>
        </div>
      )}
    </div>
  );
}
