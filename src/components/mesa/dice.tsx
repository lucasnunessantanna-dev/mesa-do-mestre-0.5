import { useEffect, useState } from "react";
import { Eye, Shield, Swords, Wind, Wrench, type LucideIcon } from "lucide-react";
import type { AttributeId } from "@/lib/attributes";

export const attributeIcons: Record<AttributeId, LucideIcon> = { forca: Swords, defesa: Shield, agilidade: Wind, pericia: Wrench, percepcao: Eye };

/** A die face. While `rolling` it tumbles and flickers through numbers; otherwise it shows `value` (or the number of sides when idle). */
export function Die({ value = null, rolling = false, sides = 20, className = "h-12 w-12" }: { value?: number | null; rolling?: boolean; sides?: number; className?: string }) {
  const [face, setFace] = useState(sides);
  useEffect(() => {
    if (!rolling) return;
    const timer = setInterval(() => setFace(1 + Math.floor(Math.random() * sides)), 80);
    return () => clearInterval(timer);
  }, [rolling, sides]);
  const shown = rolling ? face : (value ?? sides);
  return <span className={`die ${rolling ? "die-rolling" : value !== null ? "die-landed" : ""} ${className}`} aria-hidden="true">
    <svg viewBox="0 0 48 48" className="h-full w-full">
      <polygon className="die-body" points="24,3 42.2,13.5 42.2,34.5 24,45 5.8,34.5 5.8,13.5" />
      <path className="die-facets" d="M24 11 11 31H37ZM24 11V3M24 11 5.8 13.5M24 11 42.2 13.5M11 31 5.8 13.5M11 31 5.8 34.5M11 31 24 45M37 31 42.2 13.5M37 31 42.2 34.5M37 31 24 45" />
      <text className="die-number" x="24" y="24.5" textAnchor="middle" dominantBaseline="middle">{shown}</text>
    </svg>
  </span>;
}
