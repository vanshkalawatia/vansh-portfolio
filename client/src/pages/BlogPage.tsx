import { Link } from "wouter";
import { ArrowLeft, Calendar, ExternalLink } from "lucide-react";
import { useBlogs } from "@/hooks/use-portfolio";
import { PixelScroll } from "@/components/PixelIcons";
import { sfxClick } from "@/lib/sfx";

export default function BlogPage() {
  const { data: blogs, isLoading } = useBlogs();

  return (
    <main className="min-h-screen bg-background">
      <div className="max-w-6xl mx-auto px-4 md:px-8 py-20 md:py-24">
        <Link href="/" onClick={sfxClick} className="pixel-btn !py-2 !px-3.5 !text-[10px] mb-8">
          <ArrowLeft className="w-3.5 h-3.5" />
          BACK TO TOWN
        </Link>

        <div className="flex flex-wrap items-center gap-3 mb-3">
          <PixelScroll className="w-6 h-6 text-primary" />
          <h1 className="display-lg text-foreground pixel-text-shadow">JOURNAL LOGS</h1>
        </div>
        <p className="text-sm md:text-base text-muted-foreground max-w-[64ch]">
          &gt; Writing down what I learn about backend engineering, languages, and debugging.
        </p>

        {isLoading && (
          <div className="grid md:grid-cols-2 gap-5 mt-10">
            {[...Array(2)].map((_, i) => (
              <div key={i} className="pixel-box p-7 animate-pulse h-48" />
            ))}
          </div>
        )}

        {blogs && blogs.length > 0 && (
          <div className="grid md:grid-cols-2 gap-5 mt-10">
            {blogs.map((blog: any, idx: number) => (
              <article
                key={blog.id}
                onClick={() => {
                  sfxClick();
                  window.open(blog.externalLink, "_blank", "noopener,noreferrer");
                }}
                className="pixel-box pixel-box-hover p-6 flex flex-col cursor-pointer group"
              >
                <div className="flex flex-wrap items-center justify-between gap-2 mb-4 pb-3 border-b-2 border-dashed border-border">
                  <span className="font-pixel text-[10px] text-primary">
                    ENTRY {String(idx + 1).padStart(2, "0")}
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

                <h2 className="font-pixel text-xs sm:text-sm leading-relaxed text-foreground group-hover:text-primary transition-colors">
                  {blog.title}
                </h2>
                <p className="text-sm text-muted-foreground mt-3 leading-relaxed flex-1">
                  {blog.description}
                </p>

                <div className="flex flex-wrap gap-2 mt-5">
                  {blog.tags.map((tag: string) => (
                    <span key={tag} className="tech-chip">
                      {tag}
                    </span>
                  ))}
                </div>

                <div className="mt-5 pt-4 border-t-2 border-dashed border-border">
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
                    OPEN ARTICLE
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    </main>
  );
}
