const CatIllustration = ({ className = "" }: { className?: string }) => (
  <svg
    viewBox="0 0 120 120"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
  >
    {/* Body */}
    <ellipse cx="60" cy="80" rx="28" ry="24" fill="#D4C5E2" />
    {/* Head */}
    <circle cx="60" cy="50" r="24" fill="#D4C5E2" />
    {/* Left ear */}
    <polygon points="36,32 28,12 50,26" fill="#D4C5E2" />
    <polygon points="38,30 32,16 48,26" fill="#F5B8C8" />
    {/* Right ear */}
    <polygon points="84,32 92,12 70,26" fill="#D4C5E2" />
    <polygon points="82,30 88,16 72,26" fill="#F5B8C8" />
    {/* Eyes */}
    <ellipse cx="50" cy="48" rx="5" ry="6" fill="#3D9A6E" />
    <ellipse cx="70" cy="48" rx="5" ry="6" fill="#3D9A6E" />
    <ellipse cx="50" cy="48" rx="2" ry="5" fill="#1A1A2E" />
    <ellipse cx="70" cy="48" rx="2" ry="5" fill="#1A1A2E" />
    <circle cx="51.5" cy="46" r="1.2" fill="white" />
    <circle cx="71.5" cy="46" r="1.2" fill="white" />
    {/* Nose */}
    <polygon points="60,56 56,60 64,60" fill="#E8729A" />
    {/* Mouth */}
    <path d="M56 60 Q60 65 64 60" stroke="#C45280" strokeWidth="1.5" strokeLinecap="round" fill="none" />
    {/* Whiskers left */}
    <line x1="30" y1="56" x2="52" y2="58" stroke="#A89BBE" strokeWidth="1.5" strokeLinecap="round" />
    <line x1="28" y1="60" x2="52" y2="60" stroke="#A89BBE" strokeWidth="1.5" strokeLinecap="round" />
    <line x1="30" y1="64" x2="52" y2="62" stroke="#A89BBE" strokeWidth="1.5" strokeLinecap="round" />
    {/* Whiskers right */}
    <line x1="90" y1="56" x2="68" y2="58" stroke="#A89BBE" strokeWidth="1.5" strokeLinecap="round" />
    <line x1="92" y1="60" x2="68" y2="60" stroke="#A89BBE" strokeWidth="1.5" strokeLinecap="round" />
    <line x1="90" y1="64" x2="68" y2="62" stroke="#A89BBE" strokeWidth="1.5" strokeLinecap="round" />
    {/* Tail */}
    <path d="M88 90 Q110 80 108 60 Q106 46 96 50" stroke="#D4C5E2" strokeWidth="10" strokeLinecap="round" fill="none" />
    {/* Paws */}
    <ellipse cx="44" cy="100" rx="10" ry="7" fill="#D4C5E2" />
    <ellipse cx="76" cy="100" rx="10" ry="7" fill="#D4C5E2" />
    {/* Stripes */}
    <path d="M52 72 Q60 68 68 72" stroke="#BEB0CC" strokeWidth="2" strokeLinecap="round" fill="none" />
    <path d="M50 78 Q60 74 70 78" stroke="#BEB0CC" strokeWidth="2" strokeLinecap="round" fill="none" />
  </svg>
);

export default CatIllustration;
