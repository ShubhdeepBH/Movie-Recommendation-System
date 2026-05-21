# Movie Recommender FastAPI Backend

Minimal FastAPI wrapper around the existing pickle-based recommendation system.

## Run

```bash
cd backend
python -m venv .venv
.venv\Scripts\activate
pip install -r requirements.txt
uvicorn app.main:app --reload
```

## Environment

Create a `.env` file in the project root to override defaults:

```env
TMDB_API_KEY=your_tmdb_key
CORS_ORIGINS=["http://localhost:3000"]
```

## Endpoint

```http
POST /recommend
Content-Type: application/json

{
  "title": "Avatar"
}
```

Response:

```json
{
  "title": "Avatar",
  "recommendations": [
    {
      "title": "Aliens",
      "poster_url": "https://image.tmdb.org/t/p/w500/example.jpg"
    }
  ]
}
```
