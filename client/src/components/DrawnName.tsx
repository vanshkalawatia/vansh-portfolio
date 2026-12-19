import { PixelHeroSprite } from "@/components/PixelIcons";

export function DrawnName() {
  return (
    <div role="img" aria-label="Vansh Kalawatia" className="select-none">
      <span className="sr-only">Vansh Kalawatia</span>
      <div className="flex flex-col gap-1">
        <div className="flex items-center gap-3">
          <span className="font-pixel text-[clamp(2rem,5.4vw,3.9rem)] leading-[1.15] text-foreground pixel-text-shadow">
            VANSH
          </span>
          <PixelHeroSprite className="w-10 h-10 sm:w-14 sm:h-14 rpg-bob shrink-0" />
        </div>
        <span className="font-pixel text-[clamp(1.6rem,4.4vw,3.2rem)] leading-[1.15] text-primary pixel-text-shadow">
          KALAWATIA
        </span>
      </div>
    </div>
  );
}
