from functools import lru_cache

from fastapi import Depends, FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware

from app.config import Settings, get_settings
from app.schemas import RecommendationRequest, RecommendationResponse
from app.services.recommender import MovieRecommender
from app.services.tmdb import TMDBClient


def create_app() -> FastAPI:
    settings = get_settings()
    app = FastAPI(title=settings.app_name)

    app.add_middleware(
        CORSMiddleware,
        allow_origins=settings.cors_origins,
        allow_credentials=True,
        allow_methods=["*"],
        allow_headers=["*"],
    )

    @app.get("/health")
    def health() -> dict[str, str]:
        return {"status": "ok"}

    @app.post("/recommend", response_model=RecommendationResponse)
    def recommend(
        request: RecommendationRequest,
        recommender: MovieRecommender = Depends(get_recommender),
    ) -> RecommendationResponse:
        
        recommendations = recommender.recommend(request.title)

        if not recommendations:
            raise HTTPException(status_code=404, detail="Movie not found")

        selected_movie = recommender.get_movie_details(request.title)

        return RecommendationResponse(
            title=request.title,
            selected_movie=selected_movie,
            recommendations=recommendations,
        )

    return app


@lru_cache
def get_recommender() -> MovieRecommender:
    settings: Settings = get_settings()
    tmdb_client = TMDBClient(api_key=settings.tmdb_api_key)
    return MovieRecommender(
        movies_pickle_path=settings.movies_pickle_path,
        similarity_pickle_path=settings.similarity_pickle_path,
        tmdb_client=tmdb_client,
    )


app = create_app()
