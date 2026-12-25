'use client';

import { motion, useReducedMotion, useScroll } from 'framer-motion';

export default function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const prefersReducedMotion = useReducedMotion();

  if (prefersReducedMotion) {
    return null;
  }

  return (
    <motion.div
      aria-hidden="true"
      className="absolute bottom-0 left-0 right-0 h-[2px] bg-gradient-to-r from-[#4F7DF3] to-[#93B4FF] origin-left pointer-events-none will-change-transform"
      style={{ scaleX: scrollYProgress }}
    />
  );
}
