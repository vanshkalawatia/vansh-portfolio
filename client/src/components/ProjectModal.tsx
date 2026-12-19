import { useCallback, useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowLeft, ArrowRight, ArrowUpRight, X } from "lucide-react";
import { PixelChest, PixelStar } from "@/components/PixelIcons";
import { sfxClick, sfxClose } from "@/lib/sfx";

interface ProjectModalProps {
  projects: any[];
  startIndex: number;
  onClose: () => void;
}

export function ProjectModal({ projects, startIndex, onClose }: ProjectModalProps) {
  const [[index], setIndex] = useState<[number, number]>([startIndex, 0]);

  const handleClose = useCallback(() => {
    sfxClose();
    onClose();
  }, [onClose]);

  const step = useCallback(
    (d: number) => {
      sfxClick();
      setIndex(([i]) => [(i + d + projects.length) % projects.length, d]);
    },
    [projects.length]
  );

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") handleClose();
      if (e.key === "ArrowRight") step(1);
      if (e.key === "ArrowLeft") step(-1);
    };
    window.addEventListener("keydown", onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = prev;
    };
  }, [handleClose, step]);

  const project = projects[index];
  if (!project) return null;

  return (
    <motion.div
      role="dialog"
      aria-modal="true"
      aria-label={`Project details: ${project.title}`}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.14 }}
      className="fixed inset-0 z-[80] bg-background/85 flex items-center justify-center p-4"
      onClick={handleClose}
    >
      <div
        className="relative w-full max-w-2xl pixel-box-accent p-6 md:p-8 bg-card"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between gap-3 border-b-2 border-dashed border-border pb-4">
          <span className="inline-flex items-center gap-2 font-pixel text-[11px] text-primary">
            <PixelChest className="w-4 h-4" />
            QUEST {String(index + 1).padStart(2, "0")} / {String(projects.length).padStart(2, "0")}
          </span>
          <button
            type="button"
            onClick={handleClose}
            aria-label="Close project dialog"
            className="pixel-btn !p-1.5"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="py-6 min-h-[12rem]">
          <AnimatePresence mode="wait">
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.15 }}
            >
              <h3 className="font-pixel text-base md:text-lg text-foreground leading-relaxed">
                {project.title}
              </h3>

              <p className="text-sm text-muted-foreground mt-4 leading-relaxed">
                {project.description}
              </p>

              <div className="flex flex-wrap gap-2 mt-5">
                {project.techStack.map((tech: string) => (
                  <span key={tech} className="tech-chip">
                    {tech}
                  </span>
                ))}
              </div>

              {(typeof project.stars === "number" || typeof project.forks === "number") && (
                <div className="flex flex-wrap gap-4 mt-5 mono-label text-[11px] text-muted-foreground">
                  {typeof project.stars === "number" && (
                    <span className="inline-flex items-center gap-1.5 text-gold">
                      <PixelStar className="w-3 h-3" /> {project.stars} STARS
                    </span>
                  )}
                  {typeof project.forks === "number" && (
                    <span>FORKS: {project.forks}</span>
                  )}
                  {project.pushedAt && (
                    <span>UPDATED: {new Date(project.pushedAt).toLocaleDateString()}</span>
                  )}
                </div>
              )}
            </motion.div>
          </AnimatePresence>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 pt-4 border-t-2 border-dashed border-border">
          <div className="flex items-center gap-2">
            <button type="button" onClick={() => step(-1)} aria-label="Previous quest" className="pixel-btn !p-2">
              <ArrowLeft className="w-4 h-4" />
            </button>
            <button type="button" onClick={() => step(1)} aria-label="Next quest" className="pixel-btn !p-2">
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={sfxClick}
                className="pixel-btn !py-2 !px-3.5 !text-[10px]"
              >
                LIVE DEMO <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
            )}
            {project.link && (
              <a
                href={project.link}
                target="_blank"
                rel="noopener noreferrer"
                onClick={sfxClick}
                className="pixel-btn pixel-btn-primary !py-2 !px-3.5 !text-[10px]"
              >
                VIEW REPO <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
            )}
          </div>
        </div>
      </div>
    </motion.div>
  );
}
