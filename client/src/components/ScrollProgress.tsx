import { motion, useScroll, useSpring } from "framer-motion";

export function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 30,
    mass: 0.3,
  });

  return (
    <motion.div
      aria-hidden="true"
      className="fixed inset-x-0 top-0 z-[70] h-[4px] origin-left bg-primary"
      style={{
        scaleX,
        backgroundImage:
          "repeating-linear-gradient(90deg, hsl(var(--primary)) 0px, hsl(var(--primary)) 10px, hsl(var(--background)) 10px, hsl(var(--background)) 12px)",
      }}
    />
  );
}
