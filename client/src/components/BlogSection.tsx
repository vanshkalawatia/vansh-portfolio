import { Link } from "wouter";
import { Calendar, ExternalLink } from "lucide-react";
import { useBlogs } from "@/hooks/use-portfolio";
import { SectionHeading } from "@/components/SectionHeading";
import { PixelScroll } from "@/components/PixelIcons";
import { sfxClick } from "@/lib/sfx";

export function BlogSection() {
  const { data: blogs, isLoading } = useBlogs();

  if (isLoading) {
    return (
      <section id="blog" className="rule-t py-20 md:py-24 cv-auto">
        <SectionHeading number={5} title="Journal" subtitle="Loading adventurer logs..." />
      </section>
    );
  }

  if (!blogs || blogs.length === 0) return null;

  return (
    <section id="blog" className="rule-t py-20 md:py-24 cv-auto">
      <SectionHeading
        number={5}
        title="Journal"
        subtitle="Notes on Java, Go, backend basics, and lessons from breaking things"
      />

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {blogs.slice(0, 4).map((blog: any, idx: number) => (
          <article
            key={blog.id}
            onClick={() => {
              sfxClick();
              window.open(blog.externalLink, "_blank", "noopener,noreferrer");
            }}
            className="pixel-box pixel-box-hover p-6 flex flex-col cursor-pointer group"
          >
            <div className="flex flex-wrap items-center justify-between gap-2 mb-4 pb-3 border-b-2 border-dashed border-border">
              <span className="inline-flex items-center gap-2 font-pixel text-[10px] text-primary">
                <PixelScroll className="w-3.5 h-3.5" />
                LOG {String(idx + 1).padStart(2, "0")}
              </span>
              <span className="inline-flex items-center gap-1.5 mono-label text-[10px] text-muted-foreground">
                <Calendar className="w-3 h-3" />
                {new Date(blog.date).toLocaleDateString("en-US", {
                  year: "numeric",
                  month: "short",
                  day: "numeric",
                })}
              </span>
            </div>

            <h3 className="font-pixel text-xs sm:text-sm leading-relaxed text-foreground group-hover:text-primary transition-colors">
              {blog.title}
            </h3>

            <p className="text-sm text-muted-foreground mt-3 leading-relaxed flex-1">
              {blog.description}
            </p>

            <div className="flex flex-wrap gap-2 mt-5">
              {blog.tags.slice(0, 4).map((tag: string) => (
                <span key={tag} className="tech-chip">
                  {tag}
                </span>
              ))}
            </div>

            <div className="mt-5 pt-4 border-t-2 border-dashed border-border flex items-center justify-between">
              <a
                href={blog.externalLink}
                target="_blank"
                rel="noopener noreferrer"
                onClick={(e) => {
                  e.stopPropagation();
                  sfxClick();
                }}
                className="inline-flex items-center gap-1.5 font-hud text-[11px] uppercase text-primary hover:underline underline-offset-4"
              >
                READ ON {blog.platform}
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>
          </article>
        ))}
      </div>

      <div className="text-center mt-10">
        <Link href="/blog" onClick={sfxClick} className="pixel-btn">
          ALL JOURNAL ENTRIES
          <ExternalLink className="w-3.5 h-3.5" />
        </Link>
      </div>
    </section>
  );
}
