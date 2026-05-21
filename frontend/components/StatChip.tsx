import { Star } from "lucide-react";

type StatChipProps = {
  label: string;
  value: string;
  icon?: "star";
};

export function StatChip({ label, value, icon }: StatChipProps) {
  return (
    <span className="inline-flex items-center gap-2 rounded-noir border border-noir-outline/70 bg-noir-surfaceLow px-3 py-2 text-xs font-bold uppercase tracking-[0.1em] text-noir-muted">
      {icon === "star" ? (
        <Star className="h-3.5 w-3.5 fill-noir-gold text-noir-gold" />
      ) : null}
      <span className="text-noir-gold">{value}</span>
      <span>{label}</span>
    </span>
  );
}
