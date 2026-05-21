import type { Movie } from "@/lib/types";
import { SearchConsole } from "@/components/SearchConsole";
import { StatChip } from "@/components/StatChip";

type HeroStageProps = {
  movie: Movie | null;
  titles: string[];
  isLoading?: boolean;
  error?: string | null;
  onRecommend: (title: string) => void;
};

export function HeroStage({
  movie,
  titles,
  isLoading = false,
  error,
  onRecommend,
}: HeroStageProps) {
  return (
    <section className="relative min-h-[760px] overflow-hidden">
      {movie?.backdropUrl && (
        <img
          src={movie.backdropUrl}
          alt=""
          className="absolute inset-0 h-full w-full object-cover opacity-[0.42]"
        />
      )}

      <div className="absolute inset-0 bg-[linear-gradient(90deg,#0a0a0a_0%,rgba(10,10,10,0.86)_36%,rgba(10,10,10,0.36)_72%,#0a0a0a_100%)]" />
      <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(10,10,10,0.1)_0%,#0a0a0a_96%)]" />

      <div className="relative mx-auto grid max-w-screenNoir gap-10 px-4 pb-24 pt-20 sm:px-8 lg:grid-cols-[1.15fr_0.85fr] lg:px-16 lg:pt-28">
        <div className="flex max-w-3xl flex-col justify-center">
          <p className="mb-5 text-sm font-bold uppercase tracking-[0.1em] text-noir-gold">
            AI Movie Recommender
          </p>

          {!movie ? (
            <>
              <h1 className="font-display text-5xl uppercase leading-none tracking-[0.02em] text-white sm:text-6xl lg:text-[72px]">
                Discover Your Next Favorite Movie
              </h1>

              <p className="mt-8 max-w-2xl text-lg leading-7 text-noir-text">
                Search any movie title and get intelligent cinematic
                recommendations powered by AI similarity matching.
              </p>
            </>
          ) : (
            <>
              <h1 className="font-display text-6xl uppercase leading-none tracking-[0.02em] text-white sm:text-7xl lg:text-[80px]">
                {movie.title}
              </h1>

              <div className="mt-6 flex flex-wrap gap-3">
                <StatChip
                  label="Rating"
                  value={movie.rating}
                  icon="star"
                />
                <StatChip
                  label={movie.runtime}
                  value={movie.year}
                />
              </div>

              <p className="mt-8 max-w-2xl text-lg leading-7 text-noir-text">
                {movie.synopsis}
              </p>

              <div className="mt-8 flex flex-wrap gap-3">
                {movie.genres.map((genre) => (
                  <span
                    key={genre}
                    className="rounded-noir border border-noir-outline/70 px-3 py-2 text-xs font-bold uppercase tracking-[0.1em] text-noir-muted"
                  >
                    {genre}
                  </span>
                ))}
              </div>
              {movie.watchProviders?.length ? (
  <div className="mt-8">
    <p className="mb-3 text-xs font-bold uppercase tracking-[0.1em] text-noir-gold">
      Available On
    </p>

    <div className="flex flex-wrap gap-4">
      {movie.watchProviders.map((provider) => (
        <a
          key={provider.name}
          href={provider.url}
          target="_blank"
          rel="noreferrer"
          className="transition hover:scale-110"
        >
          <img
            src={provider.logo}
            alt={provider.name}
            className="h-12 w-12 rounded-xl object-cover shadow-lg"
          />
        </a>
      ))}
    </div>
  </div>
) : null}
            </>
          )}
        </div>

        <div className="animate-fadeLift self-end lg:pt-24">
          <SearchConsole
            titles={titles}
            isLoading={isLoading}
            error={error}
            onRecommend={onRecommend}
          />
        </div>
      </div>
    </section>
  );
}