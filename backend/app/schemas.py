from pydantic import BaseModel, Field


class RecommendationRequest(BaseModel):
    title: str = Field(..., min_length=1, examples=["Avatar"])


class RecommendedMovie(BaseModel):
    title: str
    poster_url: str
    rating: str = "N/A"

    backdrop_url: str = ""
    overview: str = ""
    genres: list[str] = []
    release_year: str = ""
    runtime: str = ""

    watch_providers: list[dict] = []


class RecommendationResponse(BaseModel):
    title: str

    selected_movie: RecommendedMovie

    recommendations: list[RecommendedMovie]