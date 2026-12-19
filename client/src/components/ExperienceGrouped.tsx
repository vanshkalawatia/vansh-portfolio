import { PixelShield, PixelStar } from "@/components/PixelIcons";

export interface ExperienceEntry {
  id: number;
  title: string;
  company: string;
  period: string;
  description: string[];
}

interface ExperienceGroupedProps {
  experiences: ExperienceEntry[];
}

const MONTH_INDEX: Record<string, number> = {
  jan: 0,
  feb: 1,
  mar: 2,
  apr: 3,
  may: 4,
  jun: 5,
  jul: 6,
  aug: 7,
  sep: 8,
  oct: 9,
  nov: 10,
  dec: 11,
};

function isPresentPeriod(period: string): boolean {
  return /present|current|ongoing/i.test(period);
}

/** Parses end date of a period string (e.g. "May 2026 – Jul 2026") into a sortable timestamp. */
function getEndSortValue(period: string): number {
  if (isPresentPeriod(period)) return Number.MAX_SAFE_INTEGER;
  const parts = period.split(/[–—-]/).map((p) => p.trim());
  const endPart = parts[parts.length - 1] || period;
  const yearMatch = endPart.match(/(\d{4})/);
  const year = yearMatch ? Number(yearMatch[1]) : 0;
  const monthMatch = endPart.match(/([A-Za-z]{3})/);
  const month = monthMatch ? (MONTH_INDEX[monthMatch[1].toLowerCase()] ?? 11) : 11;
  return year * 12 + month;
}

export function ExperienceGrouped({ experiences }: ExperienceGroupedProps) {
  const sorted = [...experiences].sort(
    (a, b) => getEndSortValue(b.period) - getEndSortValue(a.period)
  );

  return (
    <div className="relative pl-7 sm:pl-10">
      {/* Continuous stepped pixel vertical timeline spine */}
      <div
        aria-hidden="true"
        className="absolute left-[9px] sm:left-[13px] top-6 bottom-6 w-[4px]"
        style={{
          backgroundImage:
            "repeating-linear-gradient(180deg, hsl(var(--border)) 0px, hsl(var(--border)) 10px, transparent 10px, transparent 16px)",
        }}
      />

      <div className="space-y-6">
        {sorted.map((role, idx) => {
          const isActive = isPresentPeriod(role.period);
          const bullets = role.description.filter((line) => !line.startsWith("Tech:"));
          const techLine = role.description.find((line) => line.startsWith("Tech:"));
          const techChips = techLine
            ? techLine
                .replace(/^Tech:\s*/, "")
                .split(",")
                .map((c) => c.trim())
                .filter(Boolean)
            : [];

          return (
            <div key={role.id} className="relative">
              {/* Square pixel checkpoint node on the timeline rail */}
              <span
                aria-hidden="true"
                className={`absolute -left-7 sm:-left-10 top-6 w-[22px] h-[22px] sm:w-[26px] sm:h-[26px] flex items-center justify-center border-[3px] shadow-[2px_2px_0_0_hsl(var(--rpg-shadow))] ${
                  isActive
                    ? "bg-primary border-foreground"
                    : "bg-card border-primary"
                }`}
              >
                <span
                  className={`w-2 h-2 ${
                    isActive ? "bg-primary-foreground rpg-blink" : "bg-gold"
                  }`}
                />
              </span>

              <article
                className={`p-5 sm:p-7 ${
                  isActive ? "pixel-box-accent" : "pixel-box pixel-box-hover"
                }`}
              >
                {/* Top Save Slot header bar */}
                <div className="flex flex-wrap items-center justify-between gap-3 pb-4 mb-4 border-b-2 border-dashed border-border">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="inline-flex items-center gap-1.5 font-pixel text-[10px] text-primary">
                      <PixelShield className="w-3.5 h-3.5" />
                      SAVE {String(idx + 1).padStart(2, "0")}
                    </span>
                    <span
                      className={`px-2 py-0.5 font-pixel text-[8px] border-2 ${
                        isActive
                          ? "bg-primary text-primary-foreground border-foreground"
                          : "bg-secondary text-gold border-border"
                      }`}
                    >
                      {isActive ? "ACTIVE" : "CLEARED"}
                    </span>
                  </div>

                  <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-secondary border-2 border-border text-foreground font-hud text-[11px] uppercase whitespace-nowrap">
                    <PixelStar className={`w-3 h-3 ${isActive ? "text-primary" : "text-gold"}`} />
                    {role.period}
                  </span>
                </div>

                {/* Role & Organization */}
                <div className="mb-4">
                  <h3 className="font-pixel text-xs sm:text-sm md:text-base text-foreground leading-relaxed">
                    {role.title}
                  </h3>
                  <p className="font-hud text-xs text-gold uppercase mt-1.5">
                    {role.company}
                  </p>
                </div>

                {/* Clean bullet log */}
                {bullets.length > 0 && (
                  <ul className="space-y-2">
                    {bullets.map((line, li) => (
                      <li
                        key={li}
                        className="flex items-start gap-2.5 text-sm leading-relaxed text-muted-foreground"
                      >
                        <span
                          className="font-pixel text-[9px] text-primary mt-1.5 shrink-0"
                          aria-hidden="true"
                        >
                          &gt;
                        </span>
                        <span>{line}</span>
                      </li>
                    ))}
                  </ul>
                )}

                {/* Tech chips footer */}
                {techChips.length > 0 && (
                  <div className="flex flex-wrap gap-2 mt-5 pt-4 border-t-2 border-dashed border-border">
                    {techChips.map((chip) => (
                      <span key={chip} className="tech-chip">
                        {chip}
                      </span>
                    ))}
                  </div>
                )}
              </article>
            </div>
          );
        })}
      </div>
    </div>
  );
}
