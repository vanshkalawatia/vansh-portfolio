import { PixelGem, PixelShield, PixelSword, PixelTrophy, PixelCoin } from "@/components/PixelIcons";

export interface SkillGroup {
  id: number;
  category: string;
  items: string[];
}

interface SkillsMindMapProps {
  skills: SkillGroup[];
}

const SLOT_ICONS = [PixelSword, PixelCoin, PixelShield, PixelGem, PixelTrophy];
const SLOT_COLORS = ["text-primary", "text-gold", "text-mp", "text-hp", "text-primary"];

/** Retro RPG Inventory / Skill Tree grid. Crisp and readable at every screen size. */
export function SkillsMindMap({ skills }: SkillsMindMapProps) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
      {skills.map((group, idx) => {
        const Icon = SLOT_ICONS[idx % SLOT_ICONS.length];
        const color = SLOT_COLORS[idx % SLOT_COLORS.length];

        return (
          <div key={group.id} className="pixel-box pixel-box-hover p-5 flex flex-col gap-4">
            <div className="flex items-center justify-between gap-2 border-b-2 border-dashed border-border pb-3">
              <span className={`inline-flex items-center gap-2 font-pixel text-[10px] leading-relaxed ${color}`}>
                <Icon className="w-4 h-4 shrink-0" />
                {group.category.trim().toUpperCase()}
              </span>
              <span className="font-vt text-lg text-muted-foreground shrink-0">
                x{group.items.length}
              </span>
            </div>

            <ul className="space-y-2.5 flex-1">
              {group.items.map((item, i) => (
                <li
                  key={item}
                  className="flex items-center gap-2.5 px-3 py-2 bg-secondary border-2 border-border text-sm text-foreground"
                >
                  <span className={`font-pixel text-[9px] shrink-0 ${color}`}>
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        );
      })}
    </div>
  );
}
