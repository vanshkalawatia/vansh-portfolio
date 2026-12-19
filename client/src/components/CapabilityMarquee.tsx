import { PixelStar } from "@/components/PixelIcons";
import { scrollToSection } from "@/lib/scroll-to";
import { sfxClick } from "@/lib/sfx";

const ITEMS = [
  "PYTHON 3",
  "JAVA (NPTEL)",
  "SQL & DATABASES",
  "CRYPTOGRAPHY",
  "PORT SCANNING",
  "SOCKETS",
  "GIT & GITHUB",
  "LINUX CLI",
  "LEETCODE DSA",
];

export function CapabilityMarquee() {
  const row = (hidden: boolean) => (
    <div className="flex items-center gap-6 pr-6" aria-hidden={hidden || undefined}>
      {ITEMS.map((label) => (
        <a
          key={label + (hidden ? "-b" : "-a")}
          href="#skills"
          tabIndex={hidden ? -1 : 0}
          onClick={(e) => {
            e.preventDefault();
            sfxClick();
            scrollToSection("skills");
          }}
          className="inline-flex items-center gap-3 font-hud text-xs tracking-wider text-foreground/90 hover:text-primary transition-colors whitespace-nowrap"
        >
          <PixelStar className="w-3 h-3 text-gold shrink-0" />
          {label}
        </a>
      ))}
    </div>
  );

  return (
    <div className="marquee-host overflow-hidden border-y-[3px] border-border bg-card py-3.5 my-2 shadow-[0_4px_0_0_hsl(var(--rpg-shadow))]">
      <div className="marquee-track">
        {row(false)}
        {row(true)}
      </div>
    </div>
  );
}
