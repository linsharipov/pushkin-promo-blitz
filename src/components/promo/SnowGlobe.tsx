// Drop the real picture at src/assets/snow-globe.jpg (or .png/.webp) and it replaces the drawing.
const photos = import.meta.glob<string>("/src/assets/snow-globe.{jpg,jpeg,png,webp}", { eager: true, import: "default" });
const photo = Object.values(photos)[0];

export function SnowGlobe({ className = "" }: { className?: string }) {
  if (photo) {
    return <img src={photo} alt="Снежный шар с Театром Пушкина" className={`h-auto w-full object-contain [mask-image:radial-gradient(ellipse_closest-side_at_50%_50%,black_90%,transparent_100%)] ${className}`} fetchPriority="high" />;
  }
  return (
    <svg viewBox="0 0 400 460" role="img" aria-label="Снежный шар с Театром Пушкина" className={`h-auto w-full ${className}`}>
      <defs>
        <radialGradient id="glass" cx="40%" cy="35%" r="70%">
          <stop offset="0%" stopColor="#2a4588" />
          <stop offset="70%" stopColor="#13244d" />
          <stop offset="100%" stopColor="#0b1736" />
        </radialGradient>
        <radialGradient id="glow" cx="50%" cy="70%" r="50%">
          <stop offset="0%" stopColor="#f2b63d" stopOpacity="0.45" />
          <stop offset="100%" stopColor="#f2b63d" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="base" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#9a2435" />
          <stop offset="100%" stopColor="#4a0c17" />
        </linearGradient>
        <linearGradient id="goldline" x1="0" x2="1">
          <stop offset="0%" stopColor="#d99a24" />
          <stop offset="50%" stopColor="#f6d98f" />
          <stop offset="100%" stopColor="#d99a24" />
        </linearGradient>
        <clipPath id="sphere"><circle cx="200" cy="190" r="170" /></clipPath>
      </defs>
      <circle cx="200" cy="190" r="170" fill="url(#glass)" />
      <g clipPath="url(#sphere)">
        <circle cx="200" cy="270" r="160" fill="url(#glow)" />
        <ellipse cx="200" cy="330" rx="190" ry="40" fill="#fff6e0" opacity="0.92" />
        {/* theatre building */}
        <rect x="110" y="200" width="180" height="110" fill="#e8dcc0" />
        <polygon points="100,200 200,150 300,200" fill="#f3ead3" />
        <polygon points="100,200 200,150 300,200" fill="none" stroke="#c9b68c" strokeWidth="2" />
        <rect x="100" y="198" width="200" height="8" fill="#c9b68c" />
        {[124, 150, 176, 212, 238, 264].map((x) => (
          <rect key={x} x={x} y="208" width="10" height="100" fill="#f7f0de" />
        ))}
        {[136, 162, 222, 250].map((x) => (
          <rect key={`w${x}`} x={x} y="226" width="12" height="20" rx="6" fill="#f2b63d" />
        ))}
        {[136, 162, 222, 250].map((x) => (
          <rect key={`v${x}`} x={x} y="264" width="12" height="18" fill="#f2b63d" opacity="0.9" />
        ))}
        <rect x="188" y="252" width="24" height="56" rx="12" fill="#f6c45a" />
        <rect x="100" y="306" width="200" height="8" fill="#c9b68c" />
        {/* tree */}
        <polygon points="320,315 345,240 370,315" fill="#1f5a3c" />
        <polygon points="326,280 345,215 364,280" fill="#26704a" />
        <circle cx="345" cy="212" r="5" fill="#f2b63d" />
        {[[334, 300], [356, 292], [345, 262], [338, 276], [352, 306]].map(([x, y]) => (
          <circle key={`${x}-${y}`} cx={x} cy={y} r="3" fill="#f6d98f" />
        ))}
        {/* snow */}
        {[[70, 90], [130, 60], [260, 70], [320, 120], [90, 170], [300, 180], [200, 100], [60, 250], [170, 130], [340, 220], [240, 120]].map(([x, y]) => (
          <circle key={`s${x}-${y}`} cx={x} cy={y} r="3" fill="#fff6e0" opacity="0.85" />
        ))}
      </g>
      <ellipse cx="140" cy="110" rx="46" ry="22" fill="#ffffff" opacity="0.12" transform="rotate(-30 140 110)" />
      <circle cx="200" cy="190" r="170" fill="none" stroke="#e9c77b" strokeOpacity="0.35" strokeWidth="2" />
      <path d="M70 340 Q200 380 330 340 L350 420 Q200 450 50 420 Z" fill="url(#base)" />
      <path d="M60 372 Q200 404 340 372" fill="none" stroke="url(#goldline)" strokeWidth="4" />
      <path d="M52 418 Q200 448 348 418" fill="none" stroke="url(#goldline)" strokeWidth="3" />
    </svg>
  );
}
