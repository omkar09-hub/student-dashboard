"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import type { Course } from "../../types";
import DynamicIcon from "./DynamicIcon";

// Gradient pairs per card index for visual variety
const GRADIENTS = [
  { from: "rgba(99,102,241,0.18)", to: "rgba(168,85,247,0.08)" },
  { from: "rgba(20,184,166,0.15)", to: "rgba(59,130,246,0.08)" },
  { from: "rgba(245,158,11,0.15)", to: "rgba(239,68,68,0.07)" },
  { from: "rgba(168,85,247,0.16)", to: "rgba(236,72,153,0.08)" },
];

const ICON_COLORS = [
  "text-indigo-400 bg-indigo-500/15",
  "text-teal-400 bg-teal-500/15",
  "text-amber-400 bg-amber-500/15",
  "text-purple-400 bg-purple-500/15",
];

const PROGRESS_COLORS = [
  "from-indigo-500 to-purple-500",
  "from-teal-500 to-blue-500",
  "from-amber-500 to-orange-500",
  "from-purple-500 to-pink-500",
];

interface Props {
  course: Course;
  index: number;
}

export default function CourseCard({ course, index }: Props) {
  const barRef = useRef<HTMLDivElement>(null);
  const inView = useInView(barRef, { once: true, margin: "-50px" });

  const gradIdx = index % GRADIENTS.length;
  const grad = GRADIENTS[gradIdx];
  const iconColor = ICON_COLORS[gradIdx];
  const progressColor = PROGRESS_COLORS[gradIdx];
  const clamped = Math.min(100, Math.max(0, course.progress));

  return (
    <motion.article
      whileHover={{
        scale: 1.02,
        transition: { type: "spring", stiffness: 300, damping: 20 },
      }}
      className="relative rounded-2xl border border-[#1e1e2e] bg-[#13131e] overflow-hidden grain-texture flex flex-col gap-4 p-5 cursor-default"
      style={{ minHeight: 180 }}
    >
      {/* Gradient mesh background */}
      <div
        aria-hidden="true"
        className="absolute inset-0 pointer-events-none"
        style={{
          background: `radial-gradient(ellipse at 10% 20%, ${grad.from} 0%, transparent 55%), radial-gradient(ellipse at 90% 80%, ${grad.to} 0%, transparent 55%)`,
        }}
      />

      {/* Hover glow border */}
      <motion.div
        aria-hidden="true"
        initial={{ opacity: 0 }}
        whileHover={{ opacity: 1 }}
        transition={{ duration: 0.2 }}
        className="absolute inset-0 rounded-2xl pointer-events-none"
        style={{
          boxShadow: `inset 0 0 0 1px ${grad.from.replace("0.18", "0.5").replace("0.15", "0.5").replace("0.16", "0.5")}`,
        }}
      />

      {/* Content */}
      <div className="relative z-10 flex items-start gap-3">
        <div
          className={`w-9 h-9 rounded-xl flex items-center justify-center shrink-0 ${iconColor}`}
        >
          <DynamicIcon name={course.icon_name} className="w-4 h-4" />
        </div>
        <div className="flex-1 min-w-0">
          <h3 className="text-sm font-semibold text-white leading-snug line-clamp-2">
            {course.title}
          </h3>
        </div>
      </div>

      {/* Progress */}
      <div className="relative z-10 mt-auto space-y-2">
        <div className="flex items-center justify-between text-xs">
          <span className="text-[#6b6b8a]">Progress</span>
          <span className="font-semibold text-white">{clamped}%</span>
        </div>

        {/* Progress bar track */}
        <div
          ref={barRef}
          className="w-full h-1.5 rounded-full bg-[#1e1e2e] overflow-hidden"
          role="progressbar"
          aria-valuenow={clamped}
          aria-valuemin={0}
          aria-valuemax={100}
          aria-label={`${course.title} progress`}
        >
          <motion.div
            className={`h-full rounded-full bg-gradient-to-r ${progressColor}`}
            initial={{ width: "0%" }}
            animate={inView ? { width: `${clamped}%` } : { width: "0%" }}
            transition={{ duration: 1, delay: 0.15, ease: [0.25, 0.46, 0.45, 0.94] }}
          />
        </div>
      </div>
    </motion.article>
  );
}
