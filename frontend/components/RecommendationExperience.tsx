"use client";

import { useState } from "react";
import { HeroStage } from "@/components/HeroStage";
import { RecommendationGrid } from "@/components/RecommendationGrid";
import { fetchRecommendations } from "@/lib/api";
import type { Movie } from "@/lib/types";

type RecommendationExperienceProps = {
  featuredMovie: Movie;
  searchableTitles: string[];
};

export function RecommendationExperience({
  featuredMovie,
  searchableTitles,
}: RecommendationExperienceProps) {
  const [selectedTitle, setSelectedTitle] = useState("");
  const [movies, setMovies] = useState<Movie[]>([]);
  const [heroMovie, setHeroMovie] = useState<Movie | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleRecommend(title: string) {
    const trimmedTitle = title.trim();
    if (!trimmedTitle) {
      setError("Enter a movie title to get recommendations.");
      return;
    }

    setSelectedTitle(trimmedTitle);
    setIsLoading(true);
    setError(null);

    try {
    const result = await fetchRecommendations(trimmedTitle);

    setMovies(result.recommendations);
    setHeroMovie(result.selectedMovie);
    }
      catch (caughtError) {
      setMovies([]);
      setError(
        caughtError instanceof Error
          ? caughtError.message
          : "Unable to fetch recommendations right now.",
      );
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <>
      <HeroStage
        movie={heroMovie}
        titles={searchableTitles}
        isLoading={isLoading}
        error={error}
        onRecommend={handleRecommend}
      />

      <div
        id="recommendations"
        className="mx-auto -mt-1 max-w-screenNoir px-4 pb-24 sm:px-8 lg:px-16"
      >
        <RecommendationGrid
          movies={movies}
          isLoading={isLoading}
          error={error}
          selectedTitle={selectedTitle}
          onMovieSelect={async (movie) => {
  try {
    setIsLoading(true);

    const result = await fetchRecommendations(movie.title);

    setHeroMovie(result.selectedMovie);
    setMovies(result.recommendations);
    setSelectedTitle(movie.title);
  } catch (error) {
    console.error(error);
  } finally {
    setIsLoading(false);
  }
}}
        />
      </div>
    </>
  );
}
