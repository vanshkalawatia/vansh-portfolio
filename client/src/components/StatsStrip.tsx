import { PixelCoin, PixelScroll, PixelSword, PixelTrophy } from "@/components/PixelIcons";

export interface StatItem {
  value: number;
  suffix?: string;
  label: string;
  pct?: number;
}

interface StatsStripProps {
  stats: StatItem[];
}

const STAT_META = [
  { key: "XP", color: "text-primary", bar: "bg-primary", Icon: PixelSword, pct: 68 },
  { key: "REPOS", color: "text-gold", bar: "text-gold", Icon: PixelCoin, pct: 55 },
  { key: "BADGES", color: "text-mp", bar: "text-mp", Icon: PixelTrophy, pct: 75 },
  { key: "LOGS", color: "text-hp", bar: "text-hp", Icon: PixelScroll, pct: 45 },
];

/** 4-slot Retro RPG Status HUD strip. */
export function StatsStrip({ stats }: StatsStripProps) {
  return (
    <div className="py-6">
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((stat, i) => {
          const meta = STAT_META[i % STAT_META.length];
          const Icon = meta.Icon;
          return (
            <div key={stat.label} className="pixel-box pixel-box-hover p-4 sm:p-5 flex flex-col gap-3">
              <div className="flex items-center justify-between">
                <span className={`inline-flex items-center gap-1.5 font-pixel text-[10px] ${meta.color}`}>
                  <Icon className="w-3.5 h-3.5" />
                  {meta.key}
                </span>
                <span className="font-vt text-lg leading-none text-muted-foreground">
                  {String(stat.value).padStart(2, "0")}{stat.suffix}
                </span>
              </div>

              <div className="font-pixel text-2xl sm:text-3xl text-foreground pixel-text-shadow">
                {String(stat.value).padStart(2, "0")}
                <span className={`text-lg ${meta.color}`}>{stat.suffix}</span>
              </div>

              <div className="pixel-bar-track">
                <div
                  className={`pixel-bar-fill ${meta.color}`}
                  style={{ width: `${Math.min(100, Math.max(8, stat.pct ?? meta.pct))}%` }}
                />
              </div>

              <div className="mono-label text-[10px] text-muted-foreground">
                {stat.label}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
