import { ArrowUpRight } from "lucide-react";
import { PixelArrow, PixelChest, PixelStar } from "@/components/PixelIcons";
import { sfxClick, sfxOpen } from "@/lib/sfx";

interface ProjectCellProps {
  project: any;
  index: number;
  className?: string;
  lead?: boolean;
  onDetails: (project: any) => void;
}

export function ProjectCell({
  project,
  index,
  className = "",
  lead = false,
  onDetails,
}: ProjectCellProps) {
  const num = String(index + 1).padStart(2, "0");

  return (
    <article
      className={`pixel-box pixel-box-hover relative p-6 md:p-7 flex flex-col overflow-hidden ${
        lead ? "pixel-box-accent" : ""
      } ${className}`}
    >
      {/* Ghost quest number */}
      <span
        aria-hidden="true"
        className="ghost-num pointer-events-none absolute top-3 right-4 select-none text-4xl md:text-5xl leading-none"
      >
        {num}
      </span>

      <div className="flex flex-wrap items-center gap-2 mb-3">
        <span className="inline-flex items-center gap-1.5 font-pixel text-[10px] text-primary">
          <PixelChest className="w-3.5 h-3.5" />
          QUEST {num}
        </span>
        {lead && (
          <span className="px-2 py-0.5 bg-gold/20 border-2 border-foreground font-pixel text-[8px] text-gold">
            MAIN
          </span>
        )}
        {typeof project.stars === "number" && project.stars > 0 && (
          <span className="inline-flex items-center gap-1 px-2 py-0.5 bg-secondary border-2 border-border font-hud text-[10px] text-gold">
            <PixelStar className="w-2.5 h-2.5" />
            {project.stars}
          </span>
        )}
      </div>

      <h3 className={`font-pixel leading-relaxed text-foreground pr-12 ${lead ? "text-sm md:text-base" : "text-xs md:text-sm"}`}>
        {project.title}
      </h3>

      <p className="text-sm text-muted-foreground mt-3 leading-relaxed flex-1">
        {project.description}
      </p>

      <div className="flex flex-wrap gap-2 mt-5">
        {project.techStack.map((tech: string) => (
          <span key={tech} className="tech-chip">
            {tech}
          </span>
        ))}
      </div>

      <div className="flex flex-wrap items-center gap-3 mt-6 pt-4 border-t-2 border-dashed border-border">
        <button
          type="button"
          onClick={() => {
            sfxOpen();
            onDetails(project);
          }}
          className="pixel-btn pixel-btn-primary !py-2 !px-3.5 !text-[10px]"
        >
          <PixelArrow className="w-2.5 h-2.5" />
          INSPECT
        </button>

        {project.liveUrl && (
          <a
            href={project.liveUrl}
            target="_blank"
            rel="noopener noreferrer"
            onClick={sfxClick}
            className="pixel-btn !py-2 !px-3.5 !text-[10px]"
          >
            LIVE
            <ArrowUpRight className="w-3.5 h-3.5" />
          </a>
        )}

        {project.link && (
          <a
            href={project.link}
            target="_blank"
            rel="noopener noreferrer"
            onClick={sfxClick}
            className="inline-flex items-center gap-1 font-hud text-[11px] uppercase text-muted-foreground hover:text-primary transition-colors ml-auto"
          >
            GITHUB
            <ArrowUpRight className="w-3.5 h-3.5" />
          </a>
        )}
      </div>
    </article>
  );
}
