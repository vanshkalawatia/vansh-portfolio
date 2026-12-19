import React from "react";

interface SectionHeadingProps {
  title: string;
  subtitle?: string;
  number?: number;
}

const sectionNumbers: Record<string, number> = {
  leetcode: 0,
  "leetcode-&-problem-solving": 0,
  "problem-solving": 0,
  "dungeon-log": 0,
  experience: 1,
  "save-log": 1,
  "selected-work": 2,
  projects: 2,
  "quest-log": 2,
  capabilities: 3,
  skills: 3,
  "skill-tree": 3,
  background: 4,
  education: 4,
  "guild-badges": 4,
  writing: 5,
  blog: 5,
  journal: 5,
  "beyond-code": 6,
  "side-quests": 6,
  "get-in-touch": 7,
  contact: 7,
};

export function SectionHeading({ title, subtitle, number }: SectionHeadingProps) {
  const sectionKey = title.toLowerCase().replace(/\s+/g, "-");
  const displayNumber = number !== undefined ? number : (sectionNumbers[sectionKey] ?? 1);
  const formattedNumber = String(displayNumber).padStart(2, "0");

  return (
    <div className="mb-12 md:mb-14" data-testid="section-heading">
      <div className="flex flex-wrap items-center gap-3 md:gap-4">
        <span
          aria-hidden="true"
          className="inline-flex items-center px-3 py-2 bg-primary text-primary-foreground font-pixel text-xs md:text-sm border-2 border-foreground shadow-[3px_3px_0_0_hsl(var(--rpg-shadow))] shrink-0"
        >
          LV.{formattedNumber}
        </span>
        <div>
          <h2 className="display-lg text-foreground pixel-text-shadow uppercase">{title}</h2>
          <div
            aria-hidden="true"
            className="mt-2 h-[4px] w-40 md:w-56"
            style={{
              backgroundImage:
                "repeating-linear-gradient(90deg, hsl(var(--primary)) 0px, hsl(var(--primary)) 12px, transparent 12px, transparent 16px)",
            }}
          />
        </div>
      </div>

      {subtitle && (
        <p className="mt-4 text-sm md:text-base text-muted-foreground max-w-2xl leading-relaxed flex items-start gap-2">
          <span aria-hidden="true" className="text-primary font-pixel text-[10px] mt-1 shrink-0">&gt;</span>
          <span>{subtitle}</span>
        </p>
      )}
    </div>
  );
}
