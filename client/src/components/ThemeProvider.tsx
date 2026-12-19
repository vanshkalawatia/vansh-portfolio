import { createContext, useContext, useState, useEffect, type ReactNode } from "react";
import { Moon, Sun, Palette, Tv, Volume2, VolumeX, Music } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { isSfxEnabled, setSfxEnabled, sfxClick, sfxSelect } from "@/lib/sfx";
import { isBgmEnabled, setBgmEnabled, startBgm, stopBgm, subscribeBgmState } from "@/lib/bgm";

/**
 * Retro Pixel RPG Theme System
 * - Default: Night Dungeon (dark) + Forest Hero (emerald cartridge)
 * - Light mode: Overworld Day (warm parchment)
 * - Calm looping retro RPG background music (ON by default, unlocks on first interaction)
 * - Toggleable CRT scanlines & optional 8-bit Web Audio SFX
 */

const ACCENTS = {
  green: {
    name: "Forest Hero",
    dark: "142 70% 52%",
    light: "152 68% 30%",
  },
  cyan: {
    name: "Mana Mage",
    dark: "192 92% 60%",
    light: "198 86% 32%",
  },
  orange: {
    name: "Fire Knight",
    dark: "38 96% 58%",
    light: "24 90% 42%",
  },
  pink: {
    name: "Crimson Heart",
    dark: "346 86% 64%",
    light: "344 76% 42%",
  },
  purple: {
    name: "Shadow Sage",
    dark: "262 88% 72%",
    light: "264 78% 46%",
  },
  blue: {
    name: "Cobalt Paladin",
    dark: "218 96% 68%",
    light: "224 76% 44%",
  },
} as const;

export type AccentKey = keyof typeof ACCENTS;

type ThemeContextValue = {
  isDark: boolean;
  currentTheme: AccentKey;
  crtOn: boolean;
  sfxOn: boolean;
  bgmOn: boolean;
  bgmPlaying: boolean;
  toggleDark: () => void;
  changeTheme: (key: AccentKey) => void;
  toggleCrt: () => void;
  toggleSfx: () => void;
  toggleBgm: () => void;
};

const ThemeContext = createContext<ThemeContextValue | null>(null);

function applyTheme(theme: AccentKey, isDark: boolean, crtOn: boolean) {
  const root = document.documentElement;
  const palette = ACCENTS[theme];
  root.dataset.colorMode = isDark ? "dark" : "light";
  root.dataset.crt = crtOn ? "on" : "off";
  root.style.setProperty("--primary", isDark ? palette.dark : palette.light);
  root.style.setProperty("--accent", isDark ? palette.dark : palette.light);
  root.style.setProperty("--ring", isDark ? palette.dark : palette.light);
}

export function ThemeProvider({ children }: { children: ReactNode }) {
  const [isDark, setIsDark] = useState(true);
  const [currentTheme, setCurrentTheme] = useState<AccentKey>("green");
  const [crtOn, setCrtOn] = useState(true);
  const [sfxOn, setSfxOn] = useState(false);
  const [bgmOn, setBgmOn] = useState(true);
  const [bgmPlaying, setBgmPlaying] = useState(false);

  useEffect(() => subscribeBgmState(setBgmPlaying), []);

  useEffect(() => {
    const savedDark = localStorage.getItem("dark-mode") !== "false";
    const rawTheme = localStorage.getItem("app-theme") as AccentKey | null;
    const savedTheme: AccentKey = rawTheme && rawTheme in ACCENTS ? rawTheme : "green";
    const savedCrt = localStorage.getItem("rpg-crt") !== "false";
    const savedSfx = isSfxEnabled();
    const savedBgm = isBgmEnabled();

    setCurrentTheme(savedTheme);
    setIsDark(savedDark);
    setCrtOn(savedCrt);
    setSfxOn(savedSfx);
    setBgmOn(savedBgm);
    applyTheme(savedTheme, savedDark, savedCrt);

    if (!savedBgm) return;

    // Try immediate autoplay; if blocked by browser policy, unlock cleanly on first gesture.
    let unlocked = false;
    const tryStart = async () => {
      if (unlocked || !isBgmEnabled()) return;
      const started = await startBgm();
      if (started) {
        unlocked = true;
        cleanup();
      }
    };

    const cleanup = () => {
      window.removeEventListener("pointerdown", tryStart);
      window.removeEventListener("click", tryStart);
      window.removeEventListener("keydown", tryStart);
      window.removeEventListener("touchstart", tryStart);
    };

    void tryStart();
    window.addEventListener("pointerdown", tryStart, { passive: true });
    window.addEventListener("click", tryStart, { passive: true });
    window.addEventListener("keydown", tryStart, { passive: true });
    window.addEventListener("touchstart", tryStart, { passive: true });

    return cleanup;
  }, []);

  const toggleDark = () => {
    const next = !isDark;
    setIsDark(next);
    localStorage.setItem("dark-mode", String(next));
    applyTheme(currentTheme, next, crtOn);
    sfxSelect();
  };

  const changeTheme = (key: AccentKey) => {
    setCurrentTheme(key);
    localStorage.setItem("app-theme", key);
    applyTheme(key, isDark, crtOn);
    sfxSelect();
  };

  const toggleCrt = () => {
    const next = !crtOn;
    setCrtOn(next);
    localStorage.setItem("rpg-crt", String(next));
    applyTheme(currentTheme, isDark, next);
    sfxClick();
  };

  const toggleSfx = () => {
    const next = !sfxOn;
    setSfxOn(next);
    setSfxEnabled(next);
    if (next) sfxSelect();
  };

  const toggleBgm = () => {
    const next = !bgmOn;
    setBgmOn(next);
    setBgmEnabled(next);
    if (next) {
      void startBgm();
    } else {
      stopBgm();
    }
    sfxClick();
  };

  return (
    <ThemeContext.Provider
      value={{
        isDark,
        currentTheme,
        crtOn,
        sfxOn,
        bgmOn,
        bgmPlaying,
        toggleDark,
        changeTheme,
        toggleCrt,
        toggleSfx,
        toggleBgm,
      }}
    >
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  const ctx = useContext(ThemeContext);
  if (!ctx) throw new Error("useTheme must be used within ThemeProvider");
  return ctx;
}

/** Compact RPG HUD controls: BGM, SFX, CRT, Day/Night, and Cartridge Palette. */
export function ThemeControls() {
  const {
    isDark,
    currentTheme,
    crtOn,
    sfxOn,
    bgmOn,
    bgmPlaying,
    toggleDark,
    changeTheme,
    toggleCrt,
    toggleSfx,
    toggleBgm,
  } = useTheme();
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="relative flex items-center gap-1">
      <AnimatePresence>
        {isOpen && (
          <>
            <motion.div
              key="backdrop"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.12 }}
              className="fixed inset-0 z-[65] bg-background/60 md:hidden"
              onClick={() => setIsOpen(false)}
              aria-hidden="true"
            />
            <motion.div
              key="picker"
              id="accent-picker"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 10 }}
              transition={{ duration: 0.12 }}
              role="group"
              aria-label="Cartridge color palette"
              className="fixed bottom-24 left-0 right-0 z-[70] mx-auto w-fit p-4 pixel-box md:absolute md:bottom-auto md:left-auto md:right-0 md:top-full md:mt-2 md:w-52 md:p-3"
            >
              <div className="mono-label text-[10px] text-muted-foreground mb-2.5">
                CARTRIDGE PALETTE
              </div>
              <div className="grid grid-cols-3 gap-2">
                {(Object.keys(ACCENTS) as AccentKey[]).map((key) => {
                  const selected = currentTheme === key;
                  return (
                    <button
                      key={key}
                      type="button"
                      onClick={() => {
                        changeTheme(key);
                        setIsOpen(false);
                      }}
                      className={`h-8 w-full border-2 transition-transform hover:-translate-y-0.5 ${
                        selected ? "border-foreground ring-2 ring-primary" : "border-border"
                      }`}
                      style={{
                        backgroundColor: `hsl(${isDark ? ACCENTS[key].dark : ACCENTS[key].light})`,
                      }}
                      title={ACCENTS[key].name}
                      aria-label={ACCENTS[key].name}
                      aria-pressed={selected}
                    />
                  );
                })}
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      <button
        type="button"
        onClick={toggleBgm}
        className={`relative p-1.5 border-2 transition-colors ${
          bgmOn
            ? "border-primary text-primary bg-primary/10"
            : "border-transparent text-muted-foreground hover:text-foreground hover:border-border"
        }`}
        title={
          !bgmOn
            ? "Play chill retro BG music"
            : bgmPlaying
            ? "Playing chill retro BG music (click to mute)"
            : "Music ready — click anywhere to start"
        }
        aria-label={bgmOn ? "Pause background music" : "Play background music"}
        aria-pressed={bgmOn}
      >
        <Music className={`w-3.5 h-3.5 ${bgmPlaying ? "rpg-bob" : "opacity-75"}`} />
        {bgmOn && !bgmPlaying && (
          <span
            aria-hidden="true"
            className="absolute -top-1 -right-1 w-2 h-2 bg-gold rpg-blink"
          />
        )}
      </button>

      <button
        type="button"
        onClick={toggleSfx}
        className={`p-1.5 border-2 transition-colors ${
          sfxOn
            ? "border-primary text-primary bg-primary/10"
            : "border-transparent text-muted-foreground hover:text-foreground hover:border-border"
        }`}
        title={sfxOn ? "Mute 8-bit SFX" : "Enable 8-bit SFX"}
        aria-label={sfxOn ? "Mute 8-bit sound effects" : "Enable 8-bit sound effects"}
        aria-pressed={sfxOn}
      >
        {sfxOn ? <Volume2 className="w-3.5 h-3.5" /> : <VolumeX className="w-3.5 h-3.5" />}
      </button>

      <button
        type="button"
        onClick={toggleCrt}
        className={`hidden sm:inline-flex p-1.5 border-2 transition-colors ${
          crtOn
            ? "border-primary text-primary bg-primary/10"
            : "border-transparent text-muted-foreground hover:text-foreground hover:border-border"
        }`}
        title={crtOn ? "Turn off CRT scanlines" : "Turn on CRT scanlines"}
        aria-label={crtOn ? "Turn off CRT scanlines" : "Turn on CRT scanlines"}
        aria-pressed={crtOn}
      >
        <Tv className="w-3.5 h-3.5" />
      </button>

      <button
        type="button"
        onClick={toggleDark}
        className="p-1.5 border-2 border-transparent text-muted-foreground hover:text-foreground hover:border-border transition-colors"
        title={isDark ? "Overworld Day mode" : "Night Dungeon mode"}
        aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
        aria-pressed={isDark}
      >
        {isDark ? <Sun className="w-3.5 h-3.5" /> : <Moon className="w-3.5 h-3.5" />}
      </button>

      <button
        type="button"
        onClick={() => {
          setIsOpen((open) => !open);
          sfxClick();
        }}
        className="p-1.5 border-2 border-transparent text-muted-foreground hover:text-foreground hover:border-border transition-colors"
        title="Cartridge palette"
        aria-label="Choose cartridge color palette"
        aria-expanded={isOpen}
        aria-controls="accent-picker"
      >
        <Palette className="w-3.5 h-3.5" />
      </button>
    </div>
  );
}
