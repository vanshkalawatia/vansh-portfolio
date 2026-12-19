import { Link } from "wouter";
import { ArrowLeft } from "lucide-react";
import { PixelHeart } from "@/components/PixelIcons";
import { sfxClick } from "@/lib/sfx";

export default function NotFound() {
  return (
    <div className="min-h-screen w-full flex items-center justify-center bg-background p-4">
      <div className="pixel-box-accent p-8 max-w-md w-full text-center space-y-5">
        <div className="flex justify-center gap-2 text-hp">
          <PixelHeart className="w-6 h-6 opacity-25" />
          <PixelHeart className="w-6 h-6 opacity-25" />
          <PixelHeart className="w-6 h-6 rpg-blink" />
        </div>
        <h1 className="font-pixel text-2xl text-foreground pixel-text-shadow">
          404 · GAME OVER
        </h1>
        <p className="text-sm text-muted-foreground">
          You wandered off the world map. That stage does not exist.
        </p>
        <div className="pt-2">
          <Link href="/" onClick={sfxClick} className="pixel-btn pixel-btn-primary">
            <ArrowLeft className="w-4 h-4" />
            CONTINUE?
          </Link>
        </div>
      </div>
    </div>
  );
}
