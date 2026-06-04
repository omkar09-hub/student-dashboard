"use client";

import * as LucideIcons from "lucide-react";

const ICON_MAP: Record<string, string> = {
  Code2: "Code2",
  Palette: "Palette",
  Database: "Database",
  Globe: "Globe",
  Cpu: "Cpu",
  BrainCircuit: "BrainCircuit",
  FlaskConical: "FlaskConical",
  Music: "Music",
  Camera: "Camera",
  BookOpen: "BookOpen",
  Layers: "Layers",
  Rocket: "Rocket",
  // lowercase aliases
  code: "Code2",
  palette: "Palette",
  database: "Database",
  globe: "Globe",
  cpu: "Cpu",
  brain: "BrainCircuit",
  flask: "FlaskConical",
  music: "Music",
  camera: "Camera",
  book: "BookOpen",
  layers: "Layers",
  rocket: "Rocket",
};

export default function DynamicIcon({
  name,
  className,
}: {
  name: string;
  className?: string;
}) {
  const iconKey = ICON_MAP[name] ?? "BookOpen";
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const Icon = (LucideIcons as any)[iconKey];
  if (!Icon) return null;
  return <Icon className={className} />;
}
