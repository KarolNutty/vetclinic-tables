const PawIcon = ({ className = "" }: { className?: string }) => (
  <svg
    viewBox="0 0 64 64"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
  >
    <ellipse cx="20" cy="16" rx="7" ry="9" fill="currentColor" opacity="0.85" />
    <ellipse cx="44" cy="16" rx="7" ry="9" fill="currentColor" opacity="0.85" />
    <ellipse cx="10" cy="32" rx="5.5" ry="7" fill="currentColor" opacity="0.85" />
    <ellipse cx="54" cy="32" rx="5.5" ry="7" fill="currentColor" opacity="0.85" />
    <path
      d="M32 26c-10 0-18 6-18 14 0 6 4 12 10 13 2.5.5 5 1 8 1s5.5-.5 8-1c6-1 10-7 10-13 0-8-8-14-18-14z"
      fill="currentColor"
    />
  </svg>
);

export default PawIcon;
