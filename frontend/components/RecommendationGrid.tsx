import type { Movie } from "@/lib/types";
import { MovieCard } from "@/components/MovieCard";

type RecommendationGridProps = {
  onMovieSelect?: (movie: Movie) => void;
  movies: Movie[];
  isLoading?: boolean;
  error?: string | null;
  selectedTitle: string;
};

export function RecommendationGrid({
  movies,
  isLoading = false,
  error,
  selectedTitle,
  onMovieSelect,
}: RecommendationGridProps) {
  return (
    <section className="space-y-6">
      <div className="max-w-3xl">
        <p className="text-sm font-bold uppercase tracking-[0.1em] text-noir-gold">
          Top Matches
        </p>
        <h2 className="mt-2 font-display text-4xl uppercase tracking-[0.05em] text-white md:text-5xl">
          Recommended For Tonight
        </h2>
        <p className="mt-4 text-base leading-7 text-noir-muted">
          {movies.length > 0
            ? `Showing recommendations based on ${selectedTitle}.`
            : "Search for a movie title to generate recommendations from the content similarity model."}
        </p>
      </div>

      {isLoading ? <RecommendationGridSkeleton /> : null}

      {!isLoading && error ? (
        <div className="rounded-noir-lg border border-red-300/20 bg-red-950/20 p-5 text-red-100">
          {error}
        </div>
      ) : null}

      {!isLoading && !error && movies.length === 0 ? (
        <div className="rounded-noir-lg border border-white/10 bg-noir-surfaceLow/72 p-6 text-noir-muted">
          Your recommendations will appear here after you search.
        </div>
      ) : null}

      {!isLoading && movies.length > 0 ? (
        <div className="grid grid-cols-2 gap-4 sm:gap-5 md:grid-cols-3 lg:grid-cols-5">
          {movies.map((movie, index) => (
            <MovieCard
              key={`grid-${movie.id}-${movie.title}`}
              movie={movie}
              priority={index < 2}
              variant="grid"
              onClick={() => onMovieSelect?.(movie)}
            />
          ))}
        </div>
      ) : null}
    </section>
  );
}

function RecommendationGridSkeleton() {
  return (
    <div className="grid grid-cols-2 gap-4 sm:gap-5 md:grid-cols-3 lg:grid-cols-5">
      {Array.from({ length: 5 }).map((_, index) => (
        <div
          key={index}
          className="film-shimmer aspect-[2/3] animate-shimmer rounded-noir border border-white/10"
        />
      ))}
    </div>
  );
}
