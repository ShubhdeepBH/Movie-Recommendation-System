import type { Movie } from "@/lib/types";

type WatchProvider = {
  name: string;
  logo: string;
  url: string;
};

type RecommendationApiMovie = {
  title: string;
  poster_url: string;
  rating?: string;
  backdrop_url?: string;
  overview?: string;
  genres?: string[];
  release_year?: string;
  runtime?: string;
  watch_providers?: WatchProvider[];
};

type RecommendationApiResponse = {
  title: string;
  selected_movie: RecommendationApiMovie;
  recommendations: RecommendationApiMovie[];
};

const API_BASE_URL =
  process.env.NEXT_PUBLIC_API_URL?.replace(/\/$/, "") ??
  "http://127.0.0.1:8000";

export async function fetchRecommendations(title: string) {
  const response = await fetch(`${API_BASE_URL}/recommend`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ title }),
  });

  if (!response.ok) {
    const message =
      response.status === 404
        ? "Movie not found."
        : "Unable to fetch recommendations.";

    throw new Error(message);
  }

  const data =
    (await response.json()) as RecommendationApiResponse;

  return {
    selectedMovie: {
      id: 999,
      title: data.selected_movie.title,
      rating: data.selected_movie.rating ?? "N/A",
      posterUrl: data.selected_movie.poster_url,
      year: data.selected_movie.release_year ?? "",
      runtime: data.selected_movie.runtime ?? "",
      genres: data.selected_movie.genres ?? [],
      backdropUrl: data.selected_movie.backdrop_url ?? "",
      synopsis: data.selected_movie.overview ?? "",
      watchProviders:
        data.selected_movie.watch_providers ?? [],
      match: "98%",
      
    },

    recommendations: data.recommendations.map(
      (movie, index) => ({
        id: index,
        title: movie.title,
        rating: movie.rating ?? "N/A",
        posterUrl: movie.poster_url,
        year: movie.release_year ?? "",
        runtime: movie.runtime ?? "",
        genres: movie.genres ?? [],
        backdropUrl: movie.backdrop_url ?? "",
        synopsis: movie.overview ?? "",
        watchProviders:
          movie.watch_providers ?? [],
        match: "95%",
      }),
    ),
  };
}