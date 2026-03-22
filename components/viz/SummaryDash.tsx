"use client";

import { motion } from "framer-motion";

const STATS = [
  { value: "30.47%", label: "Sobreprecio en verduras", color: "var(--accent-d1)" },
  { value: "26.19%", label: "Sobreprecio en tortillas", color: "var(--accent-d1)" },
  { value: "7x", label: "Crecimiento del margen bancario", color: "var(--gold)" },
  { value: "56%", label: "Trabajadores informales", color: "var(--accent-d1)" },
  { value: "45 a\u00f1os", label: "Las mismas empresas en el top", color: "var(--accent-d10)" },
  { value: "25x", label: "Brecha ingreso clase alta vs pobreza", color: "var(--gold)" },
];

export default function SummaryDash() {
  return (
    <div className="grid grid-cols-2 gap-4 max-w-lg mx-auto">
      {STATS.map((stat, i) => (
        <motion.div
          key={stat.label}
          className="rounded-xl bg-[var(--bg-card)] border border-[var(--viz-grid)] p-4 text-center"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: i * 0.1 }}
        >
          <div
            className="font-mono text-2xl font-bold mb-1"
            style={{ color: stat.color }}
          >
            {stat.value}
          </div>
          <div className="text-xs text-[var(--text-muted)]">{stat.label}</div>
        </motion.div>
      ))}
    </div>
  );
}
