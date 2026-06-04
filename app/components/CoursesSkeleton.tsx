export default function CoursesSkeleton() {
  return (
    <div className="contents">
      {Array.from({ length: 4 }).map((_, i) => (
        <div
          key={i}
          aria-hidden="true"
          className="rounded-2xl border border-[#1e1e2e] bg-[#13131e] p-5 flex flex-col gap-4 animate-pulse"
          style={{ minHeight: 180 }}
        >
          <div className="flex items-start gap-3">
            <div className="w-9 h-9 rounded-xl bg-[#1e1e2e] shrink-0" />
            <div className="flex-1 space-y-2 pt-1">
              <div className="h-3.5 w-3/4 rounded-full bg-[#1e1e2e]" />
              <div className="h-3 w-1/2 rounded-full bg-[#1a1a2a]" />
            </div>
          </div>
          <div className="mt-auto space-y-2">
            <div className="flex justify-between">
              <div className="h-3 w-14 rounded-full bg-[#1a1a2a]" />
              <div className="h-3 w-8 rounded-full bg-[#1a1a2a]" />
            </div>
            <div className="h-1.5 w-full rounded-full bg-[#1e1e2e]" />
          </div>
        </div>
      ))}
    </div>
  );
}
