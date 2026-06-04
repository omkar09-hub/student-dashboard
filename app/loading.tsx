import CoursesSkeleton from "./components/CoursesSkeleton";

export default function Loading() {
  return (
    <div className="flex h-screen overflow-hidden bg-[#0a0a0f]">
      {/* Sidebar skeleton */}
      <div className="hidden md:flex flex-col w-[220px] shrink-0 bg-[#0f0f16] border-r border-[#1e1e2e] animate-pulse">
        <div className="flex items-center gap-3 px-4 py-5 border-b border-[#1e1e2e]">
          <div className="w-8 h-8 rounded-lg bg-[#1e1e2e]" />
          <div className="h-4 w-20 rounded bg-[#1e1e2e]" />
        </div>
        <div className="p-2 space-y-1">
          {[1, 2, 3, 4, 5].map((i) => (
            <div key={i} className="flex items-center gap-3 px-3 py-2.5">
              <div className="w-4 h-4 rounded bg-[#1e1e2e]" />
              <div className="h-3 w-24 rounded bg-[#1e1e2e]" />
            </div>
          ))}
        </div>
      </div>

      {/* Main skeleton */}
      <div className="flex-1 p-4 md:p-6 space-y-4 animate-pulse">
        {/* Header */}
        <div className="h-12 w-full rounded-xl bg-[#0f0f16] border border-[#1e1e2e]" />

        {/* Bento grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {/* Hero skeleton — col-span-2 */}
          <div className="md:col-span-2 rounded-2xl border border-[#1e1e2e] bg-[#13131e] p-6 space-y-3" style={{ minHeight: 180 }}>
            <div className="h-3 w-20 rounded-full bg-[#1e1e2e]" />
            <div className="h-7 w-3/4 rounded-lg bg-[#1e1e2e]" />
            <div className="h-3 w-full rounded-full bg-[#1a1a2a]" />
            <div className="h-8 w-36 rounded-full bg-[#1e1e2e] mt-2" />
          </div>

          {/* Activity skeleton */}
          <div className="rounded-2xl border border-[#1e1e2e] bg-[#13131e] p-5 space-y-3" style={{ minHeight: 180 }}>
            <div className="h-4 w-32 rounded bg-[#1e1e2e]" />
            <div className="flex gap-1">
              {Array.from({ length: 10 }).map((_, w) => (
                <div key={w} className="flex flex-col gap-1">
                  {Array.from({ length: 7 }).map((_, d) => (
                    <div key={d} className="w-3 h-3 rounded-sm bg-[#1e1e2e]" />
                  ))}
                </div>
              ))}
            </div>
          </div>

          {/* Course card skeletons */}
          <CoursesSkeleton />
        </div>
      </div>
    </div>
  );
}
