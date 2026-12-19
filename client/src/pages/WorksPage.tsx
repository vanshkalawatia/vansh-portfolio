import { useMemo, useState } from "react";
import { Link } from "wouter";
import { AnimatePresence } from "framer-motion";
import { ArrowLeft } from "lucide-react";
import { useProjects } from "@/hooks/use-portfolio";
import { ProjectCell } from "@/components/ProjectCell";
import { ProjectModal } from "@/components/ProjectModal";
import { PixelChest } from "@/components/PixelIcons";
import { sfxClick } from "@/lib/sfx";

const FILTERS = ["ALL", "PYTHON", "WEB", "DSA"] as const;
type FilterKey = (typeof FILTERS)[number];

export default function WorksPage() {
  const { data: projects, isLoading } = useProjects();
  const [detailId, setDetailId] = useState<number | null>(null);
  const [filter, setFilter] = useState<FilterKey>("ALL");

  const filtered = useMemo(() => {
    if (!projects) return [];
    if (filter === "ALL") return projects;
    return projects.filter((p: any) => {
      const hay = `${p.title} ${p.description} ${(p.techStack || []).join(" ")}`.toLowerCase();
      if (filter === "PYTHON") return hay.includes("python") || hay.includes("socket") || hay.includes("cli");
      if (filter === "WEB") return hay.includes("react") || hay.includes("typescript") || hay.includes("vite") || hay.includes("html");
      if (filter === "DSA") return hay.includes("dsa") || hay.includes("leetcode") || hay.includes("algorithm");
      return true;
    });
  }, [projects, filter]);

  const detailIndex = filtered.findIndex((p: any) => p.id === detailId);

  return (
    <main className="min-h-screen bg-background">
      <div className="max-w-6xl mx-auto px-4 md:px-8 py-20 md:py-24">
        <Link href="/" onClick={sfxClick} className="pixel-btn !py-2 !px-3.5 !text-[10px] mb-8">
          <ArrowLeft className="w-3.5 h-3.5" />
          BACK TO TOWN
        </Link>

        <div className="flex flex-wrap items-center gap-3 mb-3">
          <PixelChest className="w-6 h-6 text-primary" />
          <h1 className="display-lg text-foreground pixel-text-shadow">QUEST BOARD</h1>
        </div>
        <p className="text-sm md:text-base text-muted-foreground max-w-[64ch]">
          &gt; Live public repositories synced from GitHub. Select any quest to inspect details.
        </p>

        <div className="flex flex-wrap gap-2 mt-8">
          {FILTERS.map((key) => (
            <button
              key={key}
              type="button"
              onClick={() => {
                sfxClick();
                setFilter(key);
              }}
              className={`pixel-btn !py-2 !px-3.5 !text-[10px] ${
                filter === key ? "pixel-btn-primary" : ""
              }`}
            >
              {key}
            </button>
          ))}
        </div>

        {isLoading && (
          <div className="grid sm:grid-cols-2 gap-5 mt-10">
            {[...Array(4)].map((_, i) => (
              <div key={i} className="pixel-box p-7 animate-pulse h-52" />
            ))}
          </div>
        )}

        {filtered.length > 0 && (
          <div className="grid sm:grid-cols-2 gap-5 mt-10">
            {filtered.map((project: any, index: number) => (
              <ProjectCell
                key={project.id}
                project={project}
                index={index}
                onDetails={(p) => setDetailId(p.id)}
              />
            ))}
          </div>
        )}
      </div>

      <AnimatePresence>
        {filtered.length > 0 && detailIndex >= 0 && (
          <ProjectModal
            projects={filtered}
            startIndex={detailIndex}
            onClose={() => setDetailId(null)}
          />
        )}
      </AnimatePresence>
    </main>
  );
}
