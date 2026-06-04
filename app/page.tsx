import { Suspense } from "react";
import Sidebar from "./components/Sidebar";
import MobileNav from "./components/MobileNav";
import HeroTile from "./components/HeroTile";
import ActivityTile from "./components/ActivityTile";
import CoursesGrid from "./components/CoursesGrid";
import CoursesSkeleton from "./components/CoursesSkeleton";
import { BentoGrid, BentoTile } from "./components/BentoGrid";
import CoursesWrapper from "./components/CoursesWrapper";
import { Zap } from "lucide-react";

export default function DashboardPage() {
  return (
    <div className="flex h-screen overflow-hidden bg-[#0a0a0f]">
      {/* ── Sidebar (desktop) ── */}
      <Sidebar />

      {/* ── Main scrollable area ── */}
      <div className="flex-1 overflow-y-auto pb-20 md:pb-0">
        {/* Top bar */}
        <header className="sticky top-0 z-40 flex items-center justify-between px-5 py-3 bg-[#0a0a0f]/80 backdrop-blur border-b border-[#1e1e2e]">
          <div className="flex items-center gap-2 md:hidden">
            <div className="w-7 h-7 rounded-lg bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center">
              <Zap className="w-3.5 h-3.5 text-white" />
            </div>
            <span className="font-bold text-sm text-white">LearnOS</span>
          </div>

          <div className="hidden md:block">
            <h1 className="text-sm font-semibold text-white">Dashboard</h1>
            <p className="text-xs text-[#6b6b8a]">Thursday, June 4 2026</p>
          </div>

          <div className="flex items-center gap-3 ml-auto">
            <div
              aria-label="User profile"
              className="w-8 h-8 rounded-full bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center text-white text-xs font-bold cursor-pointer"
            >
              O
            </div>
          </div>
        </header>

        {/* Bento content */}
        <main className="p-4 md:p-6 max-w-6xl mx-auto">
          <BentoGrid>
            {/* Hero tile — spans 2 columns on md+ */}
            <BentoTile className="md:col-span-2">
              <HeroTile />
            </BentoTile>

            {/* Activity tile */}
            <BentoTile>
              <ActivityTile />
            </BentoTile>
          </BentoGrid>

          {/* Course tiles rendered outside motion container to avoid RSC/client boundary issues */}
          <CoursesWrapper>
            <Suspense fallback={<CoursesSkeleton />}>
              <CoursesGrid />
            </Suspense>
          </CoursesWrapper>
        </main>
      </div>

      {/* ── Bottom nav (mobile) ── */}
      <MobileNav />
    </div>
  );
}
