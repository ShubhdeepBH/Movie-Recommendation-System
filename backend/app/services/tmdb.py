import requests


PLACEHOLDER_POSTER_URL = "https://via.placeholder.com/500x750?text=No+Image"
ERROR_POSTER_URL = "https://via.placeholder.com/500x750?text=Error"

TMDB_BASE_URL = "https://api.themoviedb.org/3"
TMDB_IMAGE_BASE_URL = "https://image.tmdb.org/t/p/w500"


class TMDBClient:
    def __init__(self, api_key: str, timeout: float = 5.0) -> None:
        self.api_key = api_key
        self.timeout = timeout
        self.session = requests.Session()

    def fetch_poster(self, movie_id: int, movie_title: str) -> str:
        details = self.fetch_movie_details(movie_id, movie_title)
        return details["poster_url"]

    def fetch_movie_details(self, movie_id: int, movie_title: str) -> dict:
        if not self.api_key:
            return {
                "poster_url": PLACEHOLDER_POSTER_URL,
                "rating": "N/A",
                "watch_providers": [],
            }

        try:
            data = self._get_details_by_id(movie_id)

            poster_path = data.get("poster_path")
            rating = self._format_rating(data.get("vote_average"))

            if poster_path:
                return {
                    "poster_url": f"{TMDB_IMAGE_BASE_URL}/{poster_path}",
                    "backdrop_url": (
                        f"{TMDB_IMAGE_BASE_URL}/{data.get('backdrop_path')}"
                        if data.get("backdrop_path")
                        else ""
                    ),
                    "rating": rating,
                    "overview": data.get("overview", ""),
                    "genres": [
                        genre["name"]
                        for genre in data.get("genres", [])
                    ],
                    "release_year": data.get("release_date", "")[:4],
                    "runtime": (
                        f"{data.get('runtime', 0)//60}h "
                        f"{data.get('runtime', 0)%60}m"
                        if data.get("runtime")
                        else ""
                    ),
                    "watch_providers": self.get_watch_providers(movie_id),
                }

            poster_path, rating = self._search_details_by_title(movie_title)

            if poster_path:
                return {
                    "poster_url": f"{TMDB_IMAGE_BASE_URL}/{poster_path}",
                    "backdrop_url": (
                        f"{TMDB_IMAGE_BASE_URL}/{data.get('backdrop_path')}"
                        if data.get("backdrop_path")
                        else ""
                    ),
                    "rating": rating,
                    "overview": data.get("overview", ""),
                    "genres": [
                        genre["name"]
                        for genre in data.get("genres", [])
                    ],
                    "release_year": data.get("release_date", "")[:4],
                    "runtime": (
                        f"{data.get('runtime', 0)//60}h "
                        f"{data.get('runtime', 0)%60}m"
                        if data.get("runtime")
                        else ""
                    ),
                    "watch_providers": self.get_watch_providers(movie_id),
                }

            return {
                "poster_url": PLACEHOLDER_POSTER_URL,
                "rating": "N/A",
                "watch_providers": [],
            }

        except requests.RequestException:
            return {
                "poster_url": ERROR_POSTER_URL,
                "rating": "N/A",
                "watch_providers": [],
            }

    def _get_poster_by_id(self, movie_id: int) -> str | None:
        data = self._get_details_by_id(movie_id)
        return data.get("poster_path")

    def _get_details_by_id(self, movie_id: int) -> dict:
        url = f"{TMDB_BASE_URL}/movie/{movie_id}"

        response = self.session.get(
            url,
            params={
                "api_key": self.api_key,
                "language": "en-US",
            },
            timeout=self.timeout,
        )

        if not response.ok:
            return {}

        return response.json()

    def _search_poster_by_title(self, movie_title: str) -> str | None:
        poster_path, _rating = self._search_details_by_title(movie_title)
        return poster_path

    def _search_details_by_title(
        self,
        movie_title: str,
    ) -> tuple[str | None, str]:
        clean_title = movie_title.replace(".", "").replace(",", "")

        url = f"{TMDB_BASE_URL}/search/movie"

        response = self.session.get(
            url,
            params={
                "api_key": self.api_key,
                "query": clean_title,
            },
            timeout=self.timeout,
        )

        if not response.ok:
            return None, "N/A"

        for movie in response.json().get("results", []):
            poster_path = movie.get("poster_path")

            if poster_path:
                return (
                    poster_path,
                    self._format_rating(movie.get("vote_average")),
                )

        return None, "N/A"

    def get_watch_providers(self, movie_id: int) -> list[dict]:
        if not self.api_key:
            return []

        try:
            url = f"{TMDB_BASE_URL}/movie/{movie_id}/watch/providers"

            response = self.session.get(
                url,
                params={"api_key": self.api_key},
                timeout=self.timeout,
            )

            if not response.ok:
                return []

            data = response.json()

            india_data = data.get("results", {}).get("IN")

            if not india_data:
                return []

            providers = india_data.get("flatrate", [])

            return [
                {
                    "name": provider["provider_name"],
                    "logo": (
                        f"{TMDB_IMAGE_BASE_URL}"
                        f"{provider['logo_path']}"
                    ),
                    "url": self._provider_link(
                        provider["provider_name"]
                    ),
                }
                for provider in providers
            ]

        except requests.RequestException:
            return []

    @staticmethod
    def _provider_link(provider_name: str) -> str:
        links = {
            "Netflix": "https://www.netflix.com",
            "Amazon Prime Video": "https://www.primevideo.com",
            "Disney Plus Hotstar": "https://www.hotstar.com",
            "Apple TV Plus": "https://tv.apple.com",
            "JioCinema": "https://www.jiocinema.com",
            "Zee5": "https://www.zee5.com",
            "Sony Liv": "https://www.sonyliv.com",
        }

        return links.get(provider_name, "#")

    @staticmethod
    def _format_rating(value: object) -> str:
        if not isinstance(value, (int, float)):
            return "N/A"

        return f"{value:.1f}"