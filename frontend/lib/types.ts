export type WatchProvider = {
  name: string;
  logo: string;
  url: string;
};

export type Movie = {
  id: number;
  title: string;
  rating: string;

  posterUrl: string;
  backdropUrl: string;

  synopsis: string;

  genres: string[];

  runtime: string;
  year: string;

  match: string;

  watchProviders?: WatchProvider[];
};