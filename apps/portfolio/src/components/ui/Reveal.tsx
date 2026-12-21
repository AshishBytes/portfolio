import type { ReactNode } from "react";
import { motion } from "motion/react";

interface RevealProps {
  children: ReactNode;
  delay?: number;
  className?: string;
  y?: number;
}

const EXPO_EASE = [0.16, 1, 0.3, 1] as const;

/**
 * Viewport-triggered subtle rise reveal aligned with MotionSites editorial easing.
 * Respects MotionConfig reducedMotion="user".
 */
export function Reveal({
  children,
  delay = 0,
  className,
  y = 14,
}: RevealProps) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: "some" }}
      transition={{ duration: 0.42, delay: Math.min(delay, 0.12), ease: EXPO_EASE }}
    >
      {children}
    </motion.div>
  );
}
