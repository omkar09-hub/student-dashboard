import { supabase } from "../../lib/supabase";
import type { Course } from "../../types";
import CourseCard from "./CourseCard";
import { BookOpen } from "lucide-react";

export default async function CoursesGrid() {
  const { data, error } = await supabase
    .from("courses")
    .select("id, title, progress, icon_name, created_at")
    .order("created_at", { ascending: true });

  if (error) {
    return (
      <div role="alert" className="col-span-full rounded-2xl border border-red-500/20 bg-red-500/5 p-6 text-center">
        <p className="text-red-400 font-medium text-sm">Could not load courses: {error.message}</p>
      </div>
    );
  }

  const courses = (data ?? []) as Course[];

  if (courses.length === 0) {
    return (
      <div className="col-span-full rounded-2xl border border-dashed border-[#2a2a3e] p-10 text-center">
        <BookOpen className="w-10 h-10 text-[#2a2a3e] mx-auto mb-3" />
        <p className="text-[#6b6b8a] text-sm">No courses found.</p>
      </div>
    );
  }

  return (
    <>
      {courses.map((course, i) => (
        <CourseCard key={course.id} course={course} index={i} />
      ))}
    </>
  );
}