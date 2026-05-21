import type { Movie } from "@/lib/types";
import { RatingBadge } from "@/components/RatingBadge";

type MovieCardProps = {
  movie: Movie;
  priority?: boolean;
  variant?: "rail" | "grid" | "compact";
  onClick?: () => void;
};

export function MovieCard({
  movie,
  priority = false,
  variant = "rail",
  onClick,
}: MovieCardProps) {
  const isRail = variant === "rail";
  const isCompact = variant === "compact";

  return (
    <article
      onClick={onClick}
      className={
        isRail
          ? "group min-w-[190px] max-w-[220px] flex-1"
          : "group w-full cursor-pointer select-none"
      }
    >
      <div className="relative aspect-[2/3] overflow-hidden rounded-noir border border-white/10 bg-noir-surface transition duration-300 ease-out group-hover:-translate-y-2 group-hover:scale-[1.035] group-hover:border-noir-gold/45 group-hover:shadow-glow-strong">
        <img
          src={movie.posterUrl}
          alt={`${movie.title} poster`}
          className="h-full w-full object-cover transition duration-500 ease-out group-hover:scale-110 group-hover:saturate-125"
          loading={priority ? "eager" : "lazy"}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-noir-black via-noir-black/34 to-transparent opacity-80 transition duration-300 group-hover:opacity-100" />
        <div className="absolute left-3 top-3 transition duration-300 group-hover:-translate-y-1">
          <RatingBadge rating={movie.rating} compact={isCompact} />
        </div>

        <div className="absolute inset-x-0 bottom-0 p-4 transition duration-300 group-hover:translate-y-[-4px]">
          <h3
            className={`font-display uppercase tracking-[0.05em] text-white ${
              isCompact ? "text-xl leading-5" : "text-2xl leading-6"
            }`}
          >
            {movie.title}
          </h3>
          <div className="mt-2 flex flex-wrap gap-2 text-xs font-bold uppercase tracking-[0.1em] text-noir-muted">
            {movie.year ? <span>{movie.year}</span> : null}
            {movie.runtime ? <span>{movie.runtime}</span> : null}
            {!movie.year && !movie.runtime ? <span>Recommended</span> : null}
          </div>
          <p className="mt-3 line-clamp-2 max-h-0 text-sm leading-5 text-noir-muted opacity-0 transition-all duration-300 group-hover:max-h-12 group-hover:opacity-100">
            {movie.synopsis}
          </p>
          {/* <div className="mt-4 flex translate-y-3 gap-2 opacity-0 transition duration-300 group-hover:translate-y-0 group-hover:opacity-100">
            <button className="inline-flex h-9 items-center gap-2 rounded-noir bg-noir-gold px-3 font-display text-lg uppercase tracking-[0.05em] text-noir-black transition hover:bg-noir-goldSoft">
              <Play className="h-3.5 w-3.5 fill-current" />
              Preview
            </button>
            <button
              className="grid h-9 w-9 place-items-center rounded-noir border border-noir-outline bg-noir-black/60 text-noir-gold transition hover:border-noir-gold hover:bg-noir-gold hover:text-noir-black"
              aria-label={`Add ${movie.title} to watchlist`}
            >
              <Plus className="h-4 w-4" />
            </button>
          </div> */}
        </div>
      </div>
    </article>
  );
}
