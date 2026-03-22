"use client";

import { motion } from "framer-motion";
import { COLORS } from "@/lib/constants";

interface WaffleChartProps {
  subStep: number;
}

const MARKUP = 14.54;
const FILLED = Math.round(MARKUP);

export default function WaffleChart({ subStep }: WaffleChartProps) {
  const active = subStep >= 1;

  return (
    <div className="flex flex-col items-center gap-6">
      <h3 className="text-center text-base font-semibold text-[var(--text)]">
        De cada $100 en transporte
      </h3>
      <div className="grid grid-cols-10 gap-1.5 w-fit">
        {Array.from({ length: 100 }, (_, i) => {
          const isFilled = active && i < FILLED;
          return (
            <motion.div
              key={i}
              className="waffle-cell w-6 h-6 rounded-sm"
              initial={{ backgroundColor: COLORS.vizGrid }}
              animate={{
                backgroundColor: isFilled ? COLORS.d1 : COLORS.vizGrid,
              }}
              transition={{ duration: 0.3, delay: isFilled ? i * 0.02 : 0 }}
            />
          );
        })}
      </div>
      {active && (
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="text-center text-sm text-[var(--gold)] max-w-xs"
        >
          <span className="font-mono font-bold text-lg">${MARKUP}</span> de
          cada $100 son sobreprecio por falta de competencia
        </motion.p>
      )}
    </div>
  );
}
