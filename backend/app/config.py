from functools import lru_cache
from pathlib import Path
from typing import List

from pydantic_settings import BaseSettings, SettingsConfigDict


PROJECT_ROOT = Path(__file__).resolve().parents[2]


class Settings(BaseSettings):
    app_name: str = "Movie Recommender API"
    tmdb_api_key: str = ""
    cors_origins: List[str] = ["http://localhost:3000", "http://127.0.0.1:3000","https://movie-recommendation-system-flax-eta.vercel.app/"]
    movies_pickle_path: Path = PROJECT_ROOT / "backend" / "movies_dict.pkl"

    similarity_pickle_path: Path = PROJECT_ROOT / "backend" / "similarity.pkl"

    model_config = SettingsConfigDict(
        env_file=PROJECT_ROOT / ".env",
        env_file_encoding="utf-8",
        extra="ignore",
    )


@lru_cache
def get_settings() -> Settings:
    return Settings()
