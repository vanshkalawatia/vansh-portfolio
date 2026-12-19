import { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { SiGithub, SiLeetcode } from "react-icons/si";
import { FaLinkedin } from "react-icons/fa6";
import { ThemeControls } from "@/components/ThemeProvider";
import { PixelArrow, PixelSword } from "@/components/PixelIcons";
import { scrollToSection, activeSection } from "@/lib/scroll-to";
import { sfxClick } from "@/lib/sfx";

const navItems = [
  { name: "Stats", to: "leetcode" },
  { name: "Log", to: "experience" },
  { name: "Quests", to: "projects" },
  { name: "Skills", to: "skills" },
  { name: "Badges", to: "education" },
  { name: "Journal", to: "blog" },
  { name: "Mail", to: "contact" },
];

const navIds = navItems.map((item) => item.to);

const socialLinks = [
  { href: "https://github.com/vanshkalawatia", label: "GitHub", Icon: SiGithub },
  { href: "https://linkedin.com/in/vanshkalawatia", label: "LinkedIn", Icon: FaLinkedin },
  { href: "https://leetcode.com/u/vanshkalawatia/", label: "LeetCode", Icon: SiLeetcode },
];

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState<string | null>(null);

  useEffect(() => {
    let queued = false;
    const handleScroll = () => {
      setScrolled(window.scrollY > 32);
      if (queued) return;
      queued = true;
      requestAnimationFrame(() => {
        queued = false;
        setActive(activeSection(navIds));
      });
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("resize", handleScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleScroll);
    };
  }, []);

  return (
    <nav
      aria-label="Primary navigation"
      className={`fixed top-0 left-0 right-0 z-50 transition-colors duration-150 ${
        scrolled || isOpen
          ? "bg-background/95 border-b-[3px] border-border shadow-[0_4px_0_0_hsl(var(--rpg-shadow))]"
          : "bg-background/70 border-b-2 border-border/50"
      }`}
    >
      <div className="max-w-6xl mx-auto px-4 md:px-6 h-16 flex items-center justify-between gap-3">
        {/* Player 1 wordmark */}
        <a
          href="#hero"
          onClick={(e) => {
            e.preventDefault();
            sfxClick();
            window.scrollTo({ top: 0, behavior: "smooth" });
          }}
          className="flex items-center gap-2 shrink-0 cursor-pointer group"
        >
          <span className="inline-flex items-center justify-center w-8 h-8 bg-primary text-primary-foreground border-2 border-foreground shadow-[2px_2px_0_0_hsl(var(--rpg-shadow))]">
            <PixelSword className="w-4 h-4" />
          </span>
          <span className="font-pixel text-[11px] sm:text-xs tracking-wide">
            <span className="text-gold mr-1">P1</span>
            <span>VANSH</span>
          </span>
        </a>

        {/* Desktop RPG menu bar */}
        <div className="hidden lg:flex items-center gap-0.5 pixel-box-sm px-1 py-1 bg-card">
          {navItems.map((item) => {
            const isActive = active === item.to;
            return (
              <a
                key={item.name}
                href={`#${item.to}`}
                onClick={(e) => {
                  e.preventDefault();
                  sfxClick();
                  scrollToSection(item.to);
                }}
                aria-current={isActive ? "true" : undefined}
                className={`nav-pill ${isActive ? "nav-pill-on" : ""}`}
              >
                {isActive && <PixelArrow className="w-2.5 h-2.5 mr-1.5" />}
                {item.name}
              </a>
            );
          })}
        </div>

        {/* Right HUD cluster */}
        <div className="flex items-center gap-1.5">
          <div className="hidden md:flex items-center gap-0.5 pixel-box-sm px-1.5 py-1 bg-card">
            {socialLinks.map(({ href, label, Icon }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={label}
                onClick={sfxClick}
                className="p-1.5 text-muted-foreground hover:text-primary transition-colors"
              >
                <Icon className="w-3.5 h-3.5" />
              </a>
            ))}
            <span className="w-[2px] h-4 bg-border mx-1" aria-hidden="true" />
            <ThemeControls />
          </div>

          <div className="md:hidden">
            <ThemeControls />
          </div>

          <button
            type="button"
            className="lg:hidden pixel-box-sm p-1.5 text-foreground"
            onClick={() => {
              setIsOpen((open) => !open);
              sfxClick();
            }}
            aria-label={isOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={isOpen}
            aria-controls="mobile-navigation"
          >
            {isOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile RPG menu drawer */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            id="mobile-navigation"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.16 }}
            className="lg:hidden bg-card border-t-[3px] border-border overflow-hidden"
          >
            <div className="px-5 py-4 flex flex-col gap-1.5">
              {navItems.map((item) => {
                const isActive = active === item.to;
                return (
                  <a
                    key={item.name}
                    href={`#${item.to}`}
                    onClick={(e) => {
                      e.preventDefault();
                      sfxClick();
                      setIsOpen(false);
                      requestAnimationFrame(() => scrollToSection(item.to));
                    }}
                    aria-current={isActive ? "true" : undefined}
                    className={`flex items-center gap-2 py-2.5 px-3 font-hud text-xs uppercase border-2 ${
                      isActive
                        ? "bg-primary text-primary-foreground border-foreground"
                        : "border-transparent text-muted-foreground hover:border-border hover:text-primary"
                    }`}
                  >
                    <PixelArrow className={`w-2.5 h-2.5 ${isActive ? "opacity-100" : "opacity-30"}`} />
                    {item.name}
                  </a>
                );
              })}
              <div className="border-t-2 border-dashed border-border pt-3 mt-2 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  {socialLinks.map(({ href, label, Icon }) => (
                    <a
                      key={label}
                      href={href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={label}
                      className="p-2 border-2 border-border bg-secondary text-foreground hover:border-primary hover:text-primary"
                    >
                      <Icon className="w-4 h-4" />
                    </a>
                  ))}
                </div>
                <ThemeControls />
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
