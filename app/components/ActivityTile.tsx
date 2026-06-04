"use client";

import { motion } from "framer-motion";
import { Activity } from "lucide-react";

// Generate 10 weeks × 7 days of mock activity data (0–4 intensity)
function generateActivity() {
  const weeks = 10;
  const days = 7;
  return Array.from({ length: weeks }, (_, w) =>
    Array.from({ length: days }, (_, d) => {
      // Make recent weeks more active
      const recency = (w + 1) / weeks;
      const rand = Math.random();
      if (rand > 0.55 - recency * 0.2) return Math.floor(rand * 4) + 1;
      return 0;
    })
  );
}

const ACTIVITY_DATA = generateActivity();

const INTENSITY_CLASSES: Record<number, string> = {
  0: "bg-[#1e1e2e]",
  1: "bg-indigo-900/60",
  2: "bg-indigo-700/70",
  3: "bg-indigo-500/80",
  4: "bg-indigo-400",
};

const DAY_LABELS = ["Mon", "Wed", "Fri"];

export default function ActivityTile() {
  return (
    <motion.article
      whileHover={{ scale: 1.01 }}
      transition={{ type: "spring", stiffness: 300, damping: 20 }}
      className="relative rounded-2xl border border-[#1e1e2e] bg-[#13131e] overflow-hidden grain-texture p-5 flex flex-col gap-4"
    >
      {/* Gradient background */}
      <div
        aria-hidden="true"
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse at 80% 20%, rgba(99,102,241,0.08) 0%, transparent 55%)",
        }}
      />

      {/* Hover glow */}
      <motion.div
        aria-hidden="true"
        initial={{ opacity: 0 }}
        whileHover={{ opacity: 1 }}
        transition={{ duration: 0.25 }}
        className="absolute inset-0 rounded-2xl pointer-events-none"
        style={{ boxShadow: "inset 0 0 0 1px rgba(99,102,241,0.3)" }}
      />

      <div className="relative z-10 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Activity className="w-4 h-4 text-indigo-400" />
          <h3 className="text-sm font-semibold text-white">Learning Activity</h3>
        </div>
        <span className="text-xs text-[#6b6b8a]">Last 10 weeks</span>
      </div>

      {/* Contribution grid */}
      <div
        role="img"
        aria-label="Learning activity contribution graph for the last 10 weeks"
        className="relative z-10 flex gap-1"
      >
        {ACTIVITY_DATA.map((week, wi) => (
          <div key={wi} className="flex flex-col gap-1">
            {week.map((level, di) => (
              <motion.div
                key={di}
                initial={{ opacity: 0, scale: 0.5 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{
                  delay: wi * 0.04 + di * 0.01,
                  type: "spring",
                  stiffness: 400,
                  damping: 20,
                }}
                className={`w-3 h-3 rounded-sm ${INTENSITY_CLASSES[level]}`}
                title={`Week ${wi + 1}, Day ${di + 1}: ${level > 0 ? `${level * 25} min` : "No activity"}`}
              />
            ))}
          </div>
        ))}
      </div>

      {/* Legend */}
      <div className="relative z-10 flex items-center gap-2">
        <span className="text-xs text-[#6b6b8a]">Less</span>
        {[0, 1, 2, 3, 4].map((l) => (
          <div
            key={l}
            className={`w-3 h-3 rounded-sm ${INTENSITY_CLASSES[l]}`}
            aria-hidden="true"
          />
        ))}
        <span className="text-xs text-[#6b6b8a]">More</span>
      </div>
    </motion.article>
  );
}
