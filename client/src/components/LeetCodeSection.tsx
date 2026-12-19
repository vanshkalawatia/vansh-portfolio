import { ExternalLink } from "lucide-react";
import { SiLeetcode } from "react-icons/si";
import { PixelHeart, PixelShield, PixelStar, PixelSword, PixelTrophy } from "@/components/PixelIcons";
import { DEFAULT_LEETCODE_STATS, getLeetCodeXpProgress, useLeetCodeStats } from "@/hooks/use-portfolio";
import { sfxClick } from "@/lib/sfx";

export function LeetCodeSection() {
  const { data, isFetching } = useLeetCodeStats();
  const stats = data ?? DEFAULT_LEETCODE_STATS;
  const { nextTarget, pct } = getLeetCodeXpProgress(stats.totalSolved);

  return (
    <div className="space-y-6">
      {/* Top Dungeon Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="pixel-box p-5 flex flex-col justify-between gap-3">
          <div className="flex items-center justify-between text-muted-foreground">
            <span className="mono-label text-[10px]">XP / SOLVED</span>
            <PixelSword className="w-4 h-4 text-primary" />
          </div>
          <div className="flex items-baseline gap-2">
            <span className="font-pixel text-2xl text-foreground">{stats.totalSolved}</span>
            <span className="font-vt text-xl text-muted-foreground">/ {nextTarget}</span>
          </div>
          <div className="pixel-bar-track">
            <div className="pixel-bar-fill text-primary" style={{ width: `${pct}%` }} />
          </div>
        </div>

        <div className="pixel-box p-5 flex flex-col justify-between gap-3">
          <div className="flex items-center justify-between text-muted-foreground">
            <span className="mono-label text-[10px]">GLOBAL RANK</span>
            <PixelTrophy className="w-4 h-4 text-gold" />
          </div>
          <span className="font-pixel text-lg sm:text-xl text-gold break-all">{stats.ranking}</span>
          <span className="mono-label text-[10px] text-muted-foreground">LEADERBOARD</span>
        </div>

        <div className="pixel-box p-5 flex flex-col justify-between gap-3">
          <div className="flex items-center justify-between text-muted-foreground">
            <span className="mono-label text-[10px]">MAIN WEAPON</span>
            <PixelShield className="w-4 h-4 text-mp" />
          </div>
          <span className="font-pixel text-lg sm:text-xl text-foreground">PYTHON 3</span>
          <span className="mono-label text-[10px] text-mp">EQUIPPED</span>
        </div>

        <div className="pixel-box p-5 flex flex-col justify-between gap-3">
          <div className="flex items-center justify-between text-muted-foreground">
            <span className="mono-label text-[10px]">ACCEPT RATE</span>
            <PixelHeart className="w-4 h-4 text-hp rpg-blink" />
          </div>
          <span className="font-pixel text-xl text-foreground">{stats.acceptanceRate}</span>
          <span className="mono-label text-[10px] text-primary">
            {isFetching ? "SYNCING..." : stats.isLive ? "LIVE API" : "CACHED"}
          </span>
        </div>
      </div>

      {/* Difficulty HP/MP/XP Bars */}
      <div className="pixel-box p-6 md:p-7">
        <div className="flex flex-wrap items-center justify-between gap-2 mb-6">
          <h3 className="font-pixel text-xs text-foreground uppercase flex items-center gap-2">
            <PixelStar className="w-3.5 h-3.5 text-gold" />
            DIFFICULTY METERS
          </h3>
          <a
            href="https://leetcode.com/u/vanshkalawatia/"
            target="_blank"
            rel="noopener noreferrer"
            onClick={sfxClick}
            className="pixel-btn !py-2 !px-3 !text-[10px]"
          >
            <SiLeetcode className="w-3.5 h-3.5" />
            OPEN PROFILE
            <ExternalLink className="w-3 h-3" />
          </a>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            { label: "EASY", solved: stats.easySolved, total: stats.totalEasy, color: "text-primary" },
            { label: "MEDIUM", solved: stats.mediumSolved, total: stats.totalMedium, color: "text-gold" },
            { label: "HARD", solved: stats.hardSolved, total: stats.totalHard, color: "text-hp" },
          ].map((row) => {
            const w = Math.min(100, Math.max(row.solved > 0 ? 8 : 0, (row.solved / (row.total || 1)) * 100 * 6));
            return (
              <div key={row.label} className="space-y-2.5">
                <div className="flex justify-between items-baseline">
                  <span className={`font-pixel text-[11px] ${row.color}`}>{row.label}</span>
                  <span className="font-vt text-xl leading-none text-muted-foreground">
                    <strong className="text-foreground">{row.solved}</strong> / {row.total}
                  </span>
                </div>
                <div className="pixel-bar-track">
                  <div className={`pixel-bar-fill ${row.color}`} style={{ width: `${w}%` }} />
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Recent Battle Log (Submissions) */}
      <div className="pixel-box p-6 md:p-7">
        <h3 className="font-pixel text-xs text-foreground uppercase mb-5">
          RECENT QUESTS CLEARED
        </h3>
        <div className="divide-y-2 divide-dashed divide-border">
          {stats.submissions.slice(0, 5).map((sub, i) => (
            <a
              key={`${sub.titleSlug}-${i}`}
              href={
                sub.titleSlug
                  ? `https://leetcode.com/problems/${sub.titleSlug}/`
                  : "https://leetcode.com/u/vanshkalawatia/"
              }
              target="_blank"
              rel="noopener noreferrer"
              onClick={sfxClick}
              className="flex flex-wrap items-center justify-between gap-3 py-3 group hover:bg-secondary/60 px-2 -mx-2 transition-colors"
            >
              <span className="flex items-center gap-3 text-sm text-foreground group-hover:text-primary transition-colors">
                <span className="font-pixel text-[10px] text-primary">[OK]</span>
                <span>{sub.title}</span>
              </span>
              <span className="tech-chip">{sub.lang}</span>
            </a>
          ))}
        </div>
      </div>
    </div>
  );
}
