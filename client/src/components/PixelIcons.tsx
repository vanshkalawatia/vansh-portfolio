interface PixelIconProps {
  className?: string;
}

/** Crisp 8x8 pixel heart (HP). */
export function PixelHeart({ className = "w-4 h-4" }: PixelIconProps) {
  return (
    <svg viewBox="0 0 8 8" className={className} shapeRendering="crispEdges" aria-hidden="true">
      <path
        fill="currentColor"
        d="M1 1h2v1h2V1h2v1h1v2H7v1H6v1H5v1H3V6H2V5H1V4H0V2h1V1z"
      />
    </svg>
  );
}

/** Crisp 8x8 pixel star / XP spark. */
export function PixelStar({ className = "w-4 h-4" }: PixelIconProps) {
  return (
    <svg viewBox="0 0 8 8" className={className} shapeRendering="crispEdges" aria-hidden="true">
      <path
        fill="currentColor"
        d="M3 0h2v2h3v2H6v1h1v3H5V6H3v2H1V5h1V4H0V2h3V0z"
      />
    </svg>
  );
}

/** Crisp 8x8 pixel sword (Quests / LeetCode). */
export function PixelSword({ className = "w-4 h-4" }: PixelIconProps) {
  return (
    <svg viewBox="0 0 8 8" className={className} shapeRendering="crispEdges" aria-hidden="true">
      <path
        fill="currentColor"
        d="M6 0h2v2H7v1H6v1H5v1H3v1H2v2H0V6h2V5h1V3h1V2h1V1h1V0z"
      />
    </svg>
  );
}

/** Crisp 8x8 pixel shield (Badges / Security). */
export function PixelShield({ className = "w-4 h-4" }: PixelIconProps) {
  return (
    <svg viewBox="0 0 8 8" className={className} shapeRendering="crispEdges" aria-hidden="true">
      <path
        fill="currentColor"
        d="M1 0h6v1h1v4H7v1H6v1H5v1H3V7H2V6H1V5H0V1h1V0zm2 2v3h1v1h1V5h1V2H3z"
      />
    </svg>
  );
}

/** Crisp 8x8 pixel scroll (Journal / Blog / Resume). */
export function PixelScroll({ className = "w-4 h-4" }: PixelIconProps) {
  return (
    <svg viewBox="0 0 8 8" className={className} shapeRendering="crispEdges" aria-hidden="true">
      <path
        fill="currentColor"
        d="M1 0h6v1h1v1H7v4h1v1H7v1H1V7H0V6h1V2H0V1h1V0zm1 2v4h4V2H2zm1 1h2v1H3V3z"
      />
    </svg>
  );
}

/** Crisp 8x8 pixel coin (Gold / Repos). */
export function PixelCoin({ className = "w-4 h-4" }: PixelIconProps) {
  return (
    <svg viewBox="0 0 8 8" className={className} shapeRendering="crispEdges" aria-hidden="true">
      <path
        fill="currentColor"
        d="M2 0h4v1h1v1h1v4H7v1H6v1H2V7H1V6H0V2h1V1h1V0zm1 2v4h2V2H3z"
      />
    </svg>
  );
}

/** Crisp 8x8 pixel gem (MP / Skills). */
export function PixelGem({ className = "w-4 h-4" }: PixelIconProps) {
  return (
    <svg viewBox="0 0 8 8" className={className} shapeRendering="crispEdges" aria-hidden="true">
      <path
        fill="currentColor"
        d="M2 1h4v1h1v1h1v1H7v1H6v1H5v1H3V6H2V5H1V4H0V3h1V2h1V1z"
      />
    </svg>
  );
}

/** Crisp 8x8 pixel chest / folder (Inventory / Projects). */
export function PixelChest({ className = "w-4 h-4" }: PixelIconProps) {
  return (
    <svg viewBox="0 0 8 8" className={className} shapeRendering="crispEdges" aria-hidden="true">
      <path
        fill="currentColor"
        d="M1 1h6v1h1v2H5V3H3v1H0V2h1V1zM0 5h3v1h2V5h3v2H7v1H1V7H0V5z"
      />
    </svg>
  );
}

/** Crisp 8x8 pixel trophy (Certifications). */
export function PixelTrophy({ className = "w-4 h-4" }: PixelIconProps) {
  return (
    <svg viewBox="0 0 8 8" className={className} shapeRendering="crispEdges" aria-hidden="true">
      <path
        fill="currentColor"
        d="M1 0h6v1h1v2H7v1H5v2h1v1h1v1H1V7h1V6h1V4H1V3H0V1h1V0z"
      />
    </svg>
  );
}

/** Crisp 8x8 pixel letter / envelope (Contact). */
export function PixelMail({ className = "w-4 h-4" }: PixelIconProps) {
  return (
    <svg viewBox="0 0 8 8" className={className} shapeRendering="crispEdges" aria-hidden="true">
      <path
        fill="currentColor"
        d="M0 1h8v1H7v1H6v1H5v1H3V4H2V3H1V2H0V1zm0 2h1v1h1v1h4V4h1V3h1v4H0V3z"
      />
    </svg>
  );
}

/** 8x8 RPG cursor arrow. */
export function PixelArrow({ className = "w-3 h-3" }: PixelIconProps) {
  return (
    <svg viewBox="0 0 8 8" className={className} shapeRendering="crispEdges" aria-hidden="true">
      <path fill="currentColor" d="M1 0h2v1h2v1h2v1h1v2H7v1H5v1H3v1H1V0z" />
    </svg>
  );
}

/** Cute 12x12 pixel developer mascot sprite (stands next to name in Hero!). */
export function PixelHeroSprite({ className = "w-16 h-16" }: PixelIconProps) {
  return (
    <svg viewBox="0 0 12 12" className={className} shapeRendering="crispEdges" aria-hidden="true">
      {/* Hair / Cap */}
      <rect x="3" y="1" width="6" height="1" fill="hsl(var(--primary))" />
      <rect x="2" y="2" width="8" height="2" fill="hsl(var(--primary))" />
      {/* Visor */}
      <rect x="3" y="3" width="7" height="1" fill="hsl(var(--foreground))" />
      {/* Face */}
      <rect x="3" y="4" width="6" height="3" fill="#f3c6a5" />
      {/* Eyes */}
      <rect x="4" y="5" width="1" height="1" fill="#18181b" />
      <rect x="7" y="5" width="1" height="1" fill="#18181b" />
      {/* Tunic / Hoodie */}
      <rect x="2" y="7" width="8" height="3" fill="hsl(var(--primary))" />
      <rect x="5" y="7" width="2" height="2" fill="hsl(var(--primary-foreground))" opacity="0.35" />
      {/* Hands */}
      <rect x="1" y="8" width="1" height="2" fill="#f3c6a5" />
      <rect x="10" y="8" width="1" height="2" fill="#f3c6a5" />
      {/* Boots */}
      <rect x="3" y="10" width="2" height="2" fill="hsl(var(--foreground))" />
      <rect x="7" y="10" width="2" height="2" fill="hsl(var(--foreground))" />
    </svg>
  );
}
