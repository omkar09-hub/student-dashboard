"use client";

import { motion } from "framer-motion";
import { Flame, Star } from "lucide-react";

const STREAK = 12; // mock streak value

export default function HeroTile() {
  return (
    <motion.article
      whileHover={{ scale: 1.01 }}
      transition={{ type: "spring", stiffness: 300, damping: 20 }}
      className="relative col-span-1 md:col-span-2 rounded-2xl overflow-hidden border border-[#1e1e2e] bg-[#13131e] grain-texture"
      style={{ minHeight: 180 }}
    >
      {/* Gradient mesh background */}
      <div
        aria-hidden="true"
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse at 20% 50%, rgba(99,102,241,0.12) 0%, transparent 60%), radial-gradient(ellipse at 80% 20%, rgba(168,85,247,0.08) 0%, transparent 55%)",
        }}
      />

      {/* Glowing border on hover via box-shadow trick (transform/opacity only) */}
      <motion.div
        aria-hidden="true"
        initial={{ opacity: 0 }}
        whileHover={{ opacity: 1 }}
        transition={{ duration: 0.25 }}
        className="absolute inset-0 rounded-2xl pointer-events-none"
        style={{
          boxShadow: "inset 0 0 0 1px rgba(99,102,241,0.4)",
        }}
      />

      <div className="relative z-10 p-6 flex flex-col justify-between h-full gap-4">
        <div>
          <p className="text-xs font-medium text-indigo-400 uppercase tracking-widest mb-1">
            Good morning
          </p>
          <h2 className="text-2xl md:text-3xl font-bold text-white leading-tight">
            Welcome back,{" "}
            <span className="bg-gradient-to-r from-indigo-400 to-purple-400 bg-clip-text text-transparent">
              Omkar
            </span>{" "}
            👋
          </h2>
          <p className="mt-2 text-sm text-[#8888aa]">
            You have{" "}
            <span className="text-white font-medium">4 active courses</span>{" "}
            in progress. Keep the momentum going!
          </p>
        </div>

        {/* Streak indicator */}
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-2 bg-amber-500/10 border border-amber-500/20 rounded-full px-4 py-2">
            <Flame className="w-4 h-4 text-amber-400" />
            <span className="text-sm font-semibold text-amber-300">
              {STREAK} Day Streak
            </span>
          </div>
          <StreakDots streak={STREAK} />
        </div>
      </div>
    </motion.article>
  );
}

function StreakDots({ streak }: { streak: number }) {
  const dots = Array.from({ length: 7 });
  return (
    <div className="flex items-center gap-1" aria-label={`${streak} day streak, last 7 days`}>
      {dots.map((_, i) => {
        const isActive = i < Math.min(streak, 7);
        return (
          <motion.div
            key={i}
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ delay: 0.4 + i * 0.05, type: "spring", stiffness: 400, damping: 20 }}
            className={`w-2 h-2 rounded-full ${
              isActive
                ? "bg-amber-400"
                : "bg-[#2a2a3e]"
            }`}
          />
        );
      })}
      <Star className="w-3 h-3 text-amber-400 ml-1" />
    </div>
  );
}
