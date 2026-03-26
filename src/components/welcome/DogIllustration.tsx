const DogIllustration = ({ className = "" }: { className?: string }) => (
  <svg
    viewBox="0 0 120 120"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
  >
    {/* Body */}
    <ellipse cx="60" cy="78" rx="32" ry="26" fill="#FDDCB5" />
    {/* Head */}
    <circle cx="60" cy="50" r="26" fill="#FDDCB5" />
    {/* Left ear */}
    <ellipse cx="38" cy="34" rx="11" ry="16" fill="#F5B87A" transform="rotate(-15 38 34)" />
    {/* Right ear */}
    <ellipse cx="82" cy="34" rx="11" ry="16" fill="#F5B87A" transform="rotate(15 82 34)" />
    {/* Eyes */}
    <circle cx="51" cy="47" r="5" fill="#3D2B1F" />
    <circle cx="69" cy="47" r="5" fill="#3D2B1F" />
    <circle cx="52.5" cy="45.5" r="1.5" fill="white" />
    <circle cx="70.5" cy="45.5" r="1.5" fill="white" />
    {/* Nose */}
    <ellipse cx="60" cy="57" rx="6" ry="4" fill="#C47B50" />
    <circle cx="58" cy="56" r="1.2" fill="#9E5A30" />
    {/* Mouth */}
    <path d="M54 61 Q60 67 66 61" stroke="#C47B50" strokeWidth="2" strokeLinecap="round" fill="none" />
    {/* Tail */}
    <path d="M92 68 Q108 48 104 36" stroke="#FDDCB5" strokeWidth="10" strokeLinecap="round" fill="none" />
    {/* Front paws */}
    <ellipse cx="42" cy="100" rx="12" ry="8" fill="#FDDCB5" />
    <ellipse cx="78" cy="100" rx="12" ry="8" fill="#FDDCB5" />
    {/* Collar */}
    <path d="M36 68 Q60 76 84 68" stroke="#7EC8E3" strokeWidth="5" strokeLinecap="round" fill="none" />
    <circle cx="60" cy="73" r="4" fill="#F9D74B" />
  </svg>
);

export default DogIllustration;
