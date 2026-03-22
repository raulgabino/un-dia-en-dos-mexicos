"use client";

import { motion, AnimatePresence } from "framer-motion";

interface TimeIndicatorProps {
  time: string;
}

export default function TimeIndicator({ time }: TimeIndicatorProps) {
  if (!time) return null;

  return (
    <div className="fixed top-4 right-4 z-40 flex items-center gap-2 font-mono text-sm">
      <AnimatePresence mode="wait">
        <motion.span
          key={time}
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 10 }}
          className="rounded-full bg-[var(--bg-card)] border border-[var(--viz-axis)] px-3 py-1 text-[var(--gold)]"
        >
          {time}
        </motion.span>
      </AnimatePresence>
    </div>
  );
}
