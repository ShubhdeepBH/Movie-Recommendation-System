import type { Movie } from "@/lib/types";

export const featuredMovie: Movie = {
  id: 19995,
  title: "Avatar",
  year: "2009",
  match: "98%",
  rating: "7.6",
  runtime: "2h 42m",
  genres: ["Action", "Adventure", "Fantasy"],
  posterUrl: "https://image.tmdb.org/t/p/w500/kyeqWdyUXW608qlYkRqosgbbJyK.jpg",
  backdropUrl: "https://image.tmdb.org/t/p/original/s8nH4yGbrDFJtqJjKzE4aH9OeXJ.jpg",
  synopsis:
    "A paraplegic Marine dispatched to Pandora becomes torn between duty and the luminous world he is learning to protect.",
};

export const searchableTitles = [
  "Avatar",
  "The Dark Knight",
  "Interstellar",
  "Spectre",
  "John Carter",
  "Spider-Man 3",
  "Pirates of the Caribbean: At World's End",
  "Aliens",
];
