import { useState } from "react";
import { Link } from "wouter";
import { AnimatePresence } from "framer-motion";
import { ArrowDown, ArrowUpRight, Download, GraduationCap, Award } from "lucide-react";
import { SiGithub, SiLeetcode, SiX, SiInstagram } from "react-icons/si";
import { FaLinkedin } from "react-icons/fa6";
import { Navbar } from "@/components/Navbar";
import {
  useExperiences,
  useProjects,
  useSkills,
  usePersonalInfo,
  useEducation,
  useCertifications,
  useInterests,
  useHeroPhrases,
  useBlogs,
  useGitHubProfile,
  useLeetCodeStats,
  getLeetCodeXpProgress,
} from "@/hooks/use-portfolio";
import { LeetCodeSection } from "@/components/LeetCodeSection";
import { SectionHeading } from "@/components/SectionHeading";
import { SocialLinks } from "@/components/SocialLinks";
import { DrawnName } from "@/components/DrawnName";
import { SmoothTicker } from "@/components/SmoothTicker";
import { StatsStrip } from "@/components/StatsStrip";
import { ExperienceGrouped } from "@/components/ExperienceGrouped";
import { ProjectCell } from "@/components/ProjectCell";
import { ProjectModal } from "@/components/ProjectModal";
import { SkillsMindMap } from "@/components/SkillsMindMap";
import { CapabilityMarquee } from "@/components/CapabilityMarquee";
import { BlogSection } from "@/components/BlogSection";
import { ContactForm } from "@/components/ContactForm";
import {
  PixelArrow,
  PixelCoin,
  PixelHeart,
  PixelStar,
  PixelTrophy,
} from "@/components/PixelIcons";
import { scrollToSection } from "@/lib/scroll-to";
import { sfxClick, sfxSelect } from "@/lib/sfx";

export default function Home() {
  const { data: experiences } = useExperiences();
  const { data: projects } = useProjects();
  const { data: skills } = useSkills();
  const { data: personalInfo } = usePersonalInfo();
  const { data: education } = useEducation();
  const { data: certifications } = useCertifications();
  const { data: interests } = useInterests();
  const { data: blogs } = useBlogs();
  const { data: ghProfile } = useGitHubProfile();
  const { data: leetCodeStats } = useLeetCodeStats();
  const heroPhrases = useHeroPhrases();
  const [detailId, setDetailId] = useState<number | null>(null);
  const openDetails = (p: { id: number }) => setDetailId(p.id);
  const detailIndex = projects?.findIndex((p: any) => p.id === detailId) ?? -1;

  if (!personalInfo) return null;

  const postCount = blogs?.length ?? 0;
  const repoCount = ghProfile?.public_repos ?? 6;
  const solvedCount = leetCodeStats?.totalSolved ?? 23;
  const { nextTarget: xpNextTarget, pct: xpPct } = getLeetCodeXpProgress(solvedCount);
  const certCount = certifications?.length ?? 3;

  const avatarSrc = personalInfo.avatarUrl.startsWith("http")
    ? personalInfo.avatarUrl
    : `${import.meta.env.BASE_URL || "./"}${personalInfo.avatarUrl.replace(/^\.?\//, "")}`;

  return (
    <div className="min-h-screen bg-background text-foreground overflow-x-hidden">
      <Navbar />

      <main className="max-w-6xl mx-auto px-4 md:px-8">
        {/* ============ TITLE SCREEN / HERO ============ */}
        <section id="hero" className="relative min-h-[88dvh] flex items-center pt-24 pb-14">
          <div className="w-full grid lg:grid-cols-[minmax(0,7fr)_minmax(0,4fr)] gap-10 lg:gap-12 items-center">
            {/* Left: Title dialog */}
            <div>
              <div className="inline-flex items-center gap-2 px-3.5 py-2 bg-card border-2 border-primary text-primary shadow-[3px_3px_0_0_hsl(var(--rpg-shadow))] mb-6">
                <span className="w-2 h-2 bg-primary rpg-blink" aria-hidden="true" />
                <span className="font-pixel text-[10px]">
                  PRESS START &middot; CS STUDENT
                </span>
              </div>

              <DrawnName />

              {/* Dialogue ticker box */}
              <div className="pixel-box px-4 py-3 mt-6 max-w-xl flex items-center gap-3">
                <PixelArrow className="w-3 h-3 text-primary rpg-blink shrink-0" />
                <SmoothTicker
                  phrases={heroPhrases}
                  className="text-xs sm:text-sm text-foreground font-mono"
                />
              </div>

              <p className="mt-5 text-muted-foreground text-sm md:text-base max-w-[56ch] leading-relaxed">
                {personalInfo.bio}
              </p>

              {/* Action buttons */}
              <div className="flex flex-wrap gap-3 mt-8">
                <a
                  href="#projects"
                  onClick={(e) => {
                    e.preventDefault();
                    sfxSelect();
                    scrollToSection("projects");
                  }}
                  className="pixel-btn pixel-btn-primary"
                >
                  <PixelArrow className="w-3 h-3" />
                  VIEW QUESTS
                </a>

                <a
                  href="#contact"
                  onClick={(e) => {
                    e.preventDefault();
                    sfxClick();
                    scrollToSection("contact");
                  }}
                  className="pixel-btn"
                >
                  SEND MESSAGE
                </a>

                {personalInfo.resumeUrl && (
                  <a
                    href={personalInfo.resumeUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={sfxClick}
                    className="pixel-btn"
                  >
                    RESUME <Download className="w-3.5 h-3.5" />
                  </a>
                )}
              </div>

              {/* Social quick links */}
              <div className="flex items-center gap-2 mt-7">
                {[
                  { href: personalInfo.github, label: "GitHub", Icon: SiGithub },
                  { href: personalInfo.linkedin, label: "LinkedIn", Icon: FaLinkedin },
                  { href: personalInfo.leetcode, label: "LeetCode", Icon: SiLeetcode },
                  { href: personalInfo.twitter, label: "X (Twitter)", Icon: SiX },
                  { href: personalInfo.instagram, label: "Instagram", Icon: SiInstagram },
                ].map(({ href, label, Icon }) => (
                  <a
                    key={label}
                    href={href ?? "#"}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={label}
                    onClick={sfxClick}
                    className="pixel-box-sm p-2.5 text-muted-foreground hover:text-primary hover:border-primary transition-colors"
                  >
                    <Icon className="w-4 h-4" />
                  </a>
                ))}
              </div>
            </div>

            {/* Right: RPG Character Status Card */}
            <aside className="pixel-box-accent p-5 sm:p-6 max-w-sm w-full mx-auto lg:ml-auto">
              <div className="flex items-center justify-between border-b-2 border-dashed border-border pb-3 mb-4">
                <span className="font-pixel text-[10px] text-gold">PLAYER CARD</span>
                <span className="font-pixel text-[10px] text-primary">LV.03</span>
              </div>

              <div className="relative border-[3px] border-foreground bg-secondary overflow-hidden shadow-[4px_4px_0_0_hsl(var(--rpg-shadow))]">
                <img
                  src={avatarSrc}
                  alt={personalInfo.name}
                  loading="eager"
                  decoding="async"
                  width={400}
                  height={400}
                  className="w-full aspect-square object-cover pixelated"
                />
                <span className="absolute bottom-2 right-2 px-2 py-1 bg-background/90 border-2 border-primary font-pixel text-[8px] text-primary">
                  ONLINE
                </span>
              </div>

              <div className="mt-5 space-y-3">
                <div>
                  <div className="flex justify-between items-center mb-1">
                    <span className="inline-flex items-center gap-1.5 font-pixel text-[9px] text-hp">
                      <PixelHeart className="w-3 h-3" /> HP
                    </span>
                    <span className="font-vt text-lg leading-none text-muted-foreground">
                      100 / 100
                    </span>
                  </div>
                  <div className="pixel-bar-track !h-3">
                    <div className="pixel-bar-fill text-hp" style={{ width: "100%" }} />
                  </div>
                </div>

                <div>
                  <div className="flex justify-between items-center mb-1">
                    <span className="inline-flex items-center gap-1.5 font-pixel text-[9px] text-primary">
                      <PixelStar className="w-3 h-3" /> XP (LC)
                    </span>
                    <span className="font-vt text-lg leading-none text-muted-foreground">
                      {solvedCount} / {xpNextTarget}
                    </span>
                  </div>
                  <div className="pixel-bar-track !h-3">
                    <div
                      className="pixel-bar-fill text-primary"
                      style={{ width: `${xpPct}%` }}
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-2 pt-2 border-t-2 border-dashed border-border mono-label text-[10px]">
                  <span className="inline-flex items-center gap-1.5 text-gold">
                    <PixelCoin className="w-3 h-3" /> {repoCount} REPOS
                  </span>
                  <span className="inline-flex items-center gap-1.5 text-mp justify-end">
                    <PixelTrophy className="w-3 h-3" /> {certCount} BADGES
                  </span>
                </div>

                <div className="flex justify-between mono-label text-[10px] text-muted-foreground pt-1">
                  <span>JAIPUR &middot; INDIA</span>
                  <span>OPEN TO INTERN</span>
                </div>

                <div className="bg-secondary border-2 border-border p-2.5 font-mono text-[10px] leading-relaxed space-y-0.5">
                  <div className="text-primary">&gt; status: 200 OK</div>
                  <div className="text-gold">&gt; hire me? -&gt; 201 Created</div>
                  <div className="text-hp">&gt; 404 Internship Not Found... Yet</div>
                </div>
              </div>
            </aside>
          </div>

          <a
            href="#leetcode"
            onClick={(e) => {
              e.preventDefault();
              sfxClick();
              scrollToSection("leetcode");
            }}
            aria-label="Scroll to Stats section"
            className="hidden md:inline-flex items-center gap-2 font-pixel text-[9px] text-muted-foreground hover:text-primary absolute bottom-4 left-1/2 -translate-x-1/2 rpg-bob"
          >
            <ArrowDown className="w-3.5 h-3.5" />
            SCROLL
          </a>
        </section>

        {/* ============ TICKER ============ */}
        <CapabilityMarquee />

        {/* ============ HUD STATS STRIP ============ */}
        <StatsStrip
          stats={[
            { value: solvedCount, label: "LeetCode Solved", pct: xpPct },
            { value: repoCount, label: "GitHub Repos", pct: Math.min(100, Math.max(20, repoCount * 10)) },
            { value: certCount, label: "NPTEL Badges", pct: Math.min(100, Math.max(25, certCount * 25)) },
            { value: postCount, label: "Journal Posts", pct: Math.min(100, Math.max(20, postCount * 20)) },
          ]}
        />

        {/* ============ 00: DUNGEON LOG (LEETCODE) ============ */}
        <section id="leetcode" className="rule-t py-20 md:py-24 cv-auto">
          <SectionHeading
            number={0}
            title="Dungeon Log"
            subtitle="Live LeetCode battle stats fetched directly on reload"
          />
          <LeetCodeSection />
        </section>

        {/* ============ 01: SAVE LOG (EXPERIENCE) ============ */}
        <section id="experience" className="rule-t py-20 md:py-24 cv-auto">
          <SectionHeading
            number={1}
            title="Save Log"
            subtitle="Where I am right now and what I am building"
          />
          {experiences && experiences.length > 0 && (
            <ExperienceGrouped experiences={experiences} />
          )}
        </section>

        {/* ============ 02: QUEST LOG (PROJECTS) ============ */}
        <section id="projects" className="rule-t py-20 md:py-24 cv-auto">
          <SectionHeading
            number={2}
            title="Quest Log"
            subtitle="Live GitHub repos merged with my featured learning projects"
          />

          {projects && projects.length > 0 && (
            <>
              <div className="grid sm:grid-cols-2 lg:grid-cols-12 gap-5">
                <ProjectCell
                  project={projects[0]}
                  index={0}
                  className="sm:col-span-2 lg:col-span-7"
                  lead
                  onDetails={openDetails}
                />
                {projects[1] && (
                  <ProjectCell
                    project={projects[1]}
                    index={1}
                    className="sm:col-span-2 lg:col-span-5"
                    onDetails={openDetails}
                  />
                )}
                {projects.slice(2).map((project: any, index: number) => (
                  <ProjectCell
                    key={project.id}
                    project={project}
                    index={index + 2}
                    className="sm:col-span-1 lg:col-span-6"
                    onDetails={openDetails}
                  />
                ))}
              </div>
              <div className="text-center mt-10">
                <Link href="/works" onClick={sfxClick} className="pixel-btn">
                  OPEN FULL QUEST BOARD
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </>
          )}
        </section>

        {/* ============ 03: SKILL INVENTORY ============ */}
        <section id="skills" className="rule-t py-20 md:py-24 cv-auto">
          <SectionHeading
            number={3}
            title="Skill Tree"
            subtitle="Core languages, tools, and fundamentals equipped so far"
          />
          {skills && skills.length > 0 && <SkillsMindMap skills={skills} />}
        </section>

        {/* ============ 04: ACADEMY & GUILD BADGES ============ */}
        <section id="education" className="rule-t py-20 md:py-24 cv-auto">
          <SectionHeading
            number={4}
            title="Guild Badges"
            subtitle="Education and verified NPTEL certifications"
          />
          <div className="grid md:grid-cols-2 gap-8">
            <div className="space-y-4">
              <h3 className="font-pixel text-xs text-gold uppercase flex items-center gap-2 mb-4">
                <GraduationCap className="w-4 h-4" /> ACADEMY
              </h3>
              {education?.map((edu, idx) => (
                <div key={idx} className="pixel-box p-5 flex items-start gap-4">
                  <div className="w-11 h-11 bg-primary/15 border-2 border-primary flex items-center justify-center shrink-0">
                    <GraduationCap className="w-5 h-5 text-primary" aria-hidden="true" />
                  </div>
                  <div>
                    <div className="font-bold text-sm leading-snug">{edu.degree}</div>
                    <div className="text-sm text-muted-foreground mt-1">{edu.institution}</div>
                    <div className="mono-label text-[10px] text-primary mt-2">{edu.period}</div>
                  </div>
                </div>
              ))}
            </div>

            <div className="space-y-4">
              <h3 className="font-pixel text-xs text-mp uppercase flex items-center gap-2 mb-4">
                <Award className="w-4 h-4" /> NPTEL RELICS
              </h3>
              {certifications?.map((cert, idx) => (
                <div key={idx} className="pixel-box pixel-box-hover p-5 flex items-start gap-4">
                  <div className="w-11 h-11 bg-secondary border-2 border-border flex items-center justify-center shrink-0">
                    <PixelTrophy className="w-5 h-5 text-gold" />
                  </div>
                  <div>
                    <div className="font-bold text-sm leading-snug">{cert.title}</div>
                    <div className="text-sm text-muted-foreground mt-1">
                      {cert.issuer} &middot; {cert.field}
                    </div>
                    {cert.details && (
                      <p className="text-xs text-muted-foreground/90 mt-2 leading-relaxed">
                        {cert.details}
                      </p>
                    )}
                    <div className="flex flex-wrap items-center gap-x-3 gap-y-1 mono-label text-[10px] text-gold mt-2">
                      <span>{cert.year} &middot; VERIFIED</span>
                      {cert.credentialId && (
                        <span className="text-muted-foreground">ID: {cert.credentialId}</span>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ============ 05: JOURNAL (BLOG) ============ */}
        <BlogSection />

        {/* ============ 06: SIDE QUESTS (BEYOND CODE) ============ */}
        <section id="personal" className="rule-t py-20 md:py-24 cv-auto">
          <SectionHeading
            number={6}
            title="Side Quests"
            subtitle="Things I enjoy outside the terminal"
          />
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {interests?.map((interest, idx) => (
              <div key={idx} className="pixel-box pixel-box-hover p-5 flex items-start gap-3">
                <span className="text-2xl leading-none shrink-0" aria-hidden="true">
                  {interest.icon}
                </span>
                <div>
                  <div className="font-pixel text-[11px] text-foreground">{interest.title}</div>
                  <p className="text-xs text-muted-foreground mt-2 leading-relaxed">
                    {interest.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>

          <div className="pixel-box p-7 mt-8 text-center">
            <p className="text-sm text-muted-foreground mb-5 max-w-xl mx-auto">
              Find me across the map for code updates, posts, and daily progress.
            </p>
            <SocialLinks
              personalInfo={{
                github: personalInfo.github || "",
                linkedin: personalInfo.linkedin || "",
                email: personalInfo.email || "",
                leetcode: personalInfo.leetcode || "",
                twitter: personalInfo.twitter || "",
                instagram: personalInfo.instagram || "",
              }}
            />
          </div>
        </section>

        {/* ============ 07: CONTACT / INN BOARD ============ */}
        <section id="contact" className="rule-t py-20 md:py-24 cv-auto">
          <SectionHeading
            number={7}
            title="Get In Touch"
            subtitle="Leave a note on the board for collaborations, feedback, or opportunities"
          />
          <ContactForm email={personalInfo.email} />
        </section>
      </main>

      {/* ============ FOOTER ============ */}
      <footer className="rule-t py-8 mt-8 bg-card/70">
        <div className="max-w-6xl mx-auto px-4 md:px-8 flex flex-wrap items-center justify-between gap-3 mono-label text-[10px] text-muted-foreground">
          <span>CRAFTED BY {personalInfo.name.toUpperCase()}</span>
          <span className="inline-flex items-center gap-1.5 text-primary">
            <PixelHeart className="w-3 h-3 text-hp" />
            &copy; {new Date().getFullYear()} &middot; ALL SAVES PROTECTED
          </span>
        </div>
      </footer>

      <AnimatePresence>
        {projects && detailIndex >= 0 && (
          <ProjectModal
            projects={projects}
            startIndex={detailIndex}
            onClose={() => setDetailId(null)}
          />
        )}
      </AnimatePresence>
    </div>
  );
}
