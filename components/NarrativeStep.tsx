"use client";

import { motion } from "framer-motion";

interface NarrativeStepProps {
  sofia?: string;
  rodrigo?: string;
  dato?: string;
  active: boolean;
}

export default function NarrativeStep({
  sofia,
  rodrigo,
  dato,
  active,
}: NarrativeStepProps) {
  return (
    <motion.div
      className="narrative-step"
      animate={{ opacity: active ? 1 : 0.3 }}
      transition={{ duration: 0.4 }}
    >
      <div className="step-content space-y-4">
        {sofia && (
          <div className="flex gap-3">
            <span className="mt-1 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[var(--accent-d1)] text-xs font-bold text-white">
              S
            </span>
            <p className="text-sm leading-relaxed text-[var(--text)]">
              {sofia}
            </p>
          </div>
        )}
        {rodrigo && (
          <div className="flex gap-3">
            <span className="mt-1 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[var(--accent-d10)] text-xs font-bold text-white">
              R
            </span>
            <p className="text-sm leading-relaxed text-[var(--text)]">
              {rodrigo}
            </p>
          </div>
        )}
        {dato && (
          <p className="border-l-2 border-[var(--gold)] pl-3 text-sm leading-relaxed text-[var(--gold)]">
            {dato}
          </p>
        )}
      </div>
    </motion.div>
  );
}
