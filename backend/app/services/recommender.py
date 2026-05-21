import pickle
from pathlib import Path

import pandas as pd

from app.schemas import RecommendedMovie
from app.services.tmdb import TMDBClient


class MovieRecommender:
    def __init__(
        self,
        movies_pickle_path: Path,
        similarity_pickle_path: Path,
        tmdb_client: TMDBClient,
    ) -> None:
        self.movies = self._load_movies(movies_pickle_path)
        self.similarity = self._load_pickle(similarity_pickle_path)
        self.tmdb_client = tmdb_client

    def recommend(self, title: str, limit: int = 5) -> list[RecommendedMovie]:
        matching_movies = self.movies[self.movies["title"] == title]
        if matching_movies.empty:
            available_title = self._find_case_insensitive_title(title)
            if available_title is None:
                return []
            matching_movies = self.movies[self.movies["title"] == available_title]

        movie_index = matching_movies.index[0]
        selected_movie_row = matching_movies.iloc[0]

        selected_details = self.tmdb_client.fetch_movie_details(
            selected_movie_row.movie_id,
            selected_movie_row.title,
        )

        selected_movie = RecommendedMovie(
            title=selected_movie_row.title,
            poster_url=selected_details["poster_url"],
            backdrop_url=selected_details.get("backdrop_url", ""),
            rating=selected_details["rating"],
            overview=selected_details.get("overview", ""),
            genres=selected_details.get("genres", []),
            release_year=selected_details.get("release_year", ""),
            runtime=selected_details.get("runtime", ""),
        )
        distances = self.similarity[movie_index]
        movies_list = sorted(
            list(enumerate(distances)),
            reverse=True,
            key=lambda item: item[1],
        )[1 : limit + 1]

        recommendations: list[RecommendedMovie] = []
        for index, _score in movies_list:
            movie = self.movies.iloc[index]
            movie_title = movie.title
            details = self.tmdb_client.fetch_movie_details(movie.movie_id, movie_title)
            recommendations.append(
                RecommendedMovie(
                title=movie_title,
                poster_url=details["poster_url"],
                backdrop_url=details.get("backdrop_url", ""),
                rating=details["rating"],
                overview=details.get("overview", ""),
                genres=details.get("genres", []),
                release_year=details.get("release_year", ""),
                runtime=details.get("runtime", ""),
                )
            )

        return recommendations

    def _find_case_insensitive_title(self, title: str) -> str | None:
        normalized_title = title.strip().casefold()
        matches = self.movies[
            self.movies["title"].str.casefold() == normalized_title
        ]
        if matches.empty:
            return None
        return matches.iloc[0].title
    

    def get_movie_details(self, title: str) -> RecommendedMovie | None:
        matching_movies = self.movies[self.movies["title"] == title]

        if matching_movies.empty:
            available_title = self._find_case_insensitive_title(title)

            if available_title is None:
                return None

            matching_movies = self.movies[
                self.movies["title"] == available_title
            ]

        movie = matching_movies.iloc[0]

        details = self.tmdb_client.fetch_movie_details(
            movie.movie_id,
            movie.title,
        )

        return RecommendedMovie(
            title=movie.title,
            poster_url=details["poster_url"],
            rating=details["rating"],
            backdrop_url=details.get("backdrop_url", ""),
            overview=details.get("overview", ""),
            genres=details.get("genres", []),
            release_year=details.get("release_year", ""),
            runtime=details.get("runtime", ""),
            watch_providers=details.get("watch_providers", []),
        )

    @staticmethod
    def _load_movies(path: Path) -> pd.DataFrame:
        movies_dict = MovieRecommender._load_pickle(path)
        return pd.DataFrame(movies_dict)

    @staticmethod
    def _load_pickle(path: Path):
        with path.open("rb") as file:
            return pickle.load(file)


    