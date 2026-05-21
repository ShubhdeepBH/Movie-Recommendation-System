import { Star } from "lucide-react";

type RatingBadgeProps = {
  rating: string;
  match?: string;
  compact?: boolean;
};

export function RatingBadge({ rating, match, compact = false }: RatingBadgeProps) {
  return (
    <div
      className={`inline-flex items-center gap-2 rounded-noir border border-noir-gold/35 bg-noir-black/80 text-noir-gold shadow-glow backdrop-blur-md ${
        compact ? "px-2 py-1 text-xs" : "px-3 py-2 text-sm"
      } font-bold uppercase tracking-[0.1em]`}
    >
      <Star className="h-3.5 w-3.5 fill-noir-gold text-noir-gold" />
      <span>{rating}</span>
      {match ? (
        <span className="hidden text-noir-muted sm:inline">{match} Match</span>
      ) : null}
    </div>
  );
}
