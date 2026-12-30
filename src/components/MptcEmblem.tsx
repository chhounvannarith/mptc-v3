interface MptcEmblemProps {
  className?: string;
}

export function MptcEmblem({ className = 'w-11 h-11' }: MptcEmblemProps) {
  return (
    <svg
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      {/* Outer institutional seal ring */}
      <circle cx="32" cy="32" r="30" fill="#004282" />
      <circle cx="32" cy="32" r="26.5" stroke="#F58220" strokeWidth="1.5" />
      <circle cx="32" cy="32" r="22.5" stroke="rgba(255,255,255,0.22)" strokeWidth="0.75" />

      {/* Digital signal arcs representing telecommunications */}
      <path
        d="M21 27C24 22.8 27.8 20.8 32 20.8C36.2 20.8 40 22.8 43 27"
        stroke="#14B1E7"
        strokeWidth="2.1"
        strokeLinecap="round"
      />
      <path
        d="M24.8 30.8C26.9 28.1 29.3 26.8 32 26.8C34.7 26.8 37.1 28.1 39.2 30.8"
        stroke="#FFFFFF"
        strokeWidth="2"
        strokeLinecap="round"
      />

      {/* Central Angkor-inspired spire + transmission node */}
      <path d="M32 16L34.2 21.5H29.8L32 16Z" fill="#F58220" />
      <circle cx="32" cy="33.5" r="2.8" fill="#F58220" />
      <path
        d="M32 36.5V45.5M26 45.5H38"
        stroke="#FFFFFF"
        strokeWidth="2.2"
        strokeLinecap="round"
      />

      {/* Stylized postal wing base */}
      <path
        d="M19 41.5L26 37.8M45 41.5L38 37.8"
        stroke="#14B1E7"
        strokeWidth="1.8"
        strokeLinecap="round"
      />
      <path
        d="M21 47.5H43"
        stroke="#F58220"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
    </svg>
  );
}
