# CineMatch Frontend

Next.js + Tailwind CSS frontend based on the Stitch `CineMatch AI Recommender` design direction.

This frontend calls the FastAPI backend for recommendations.

## Run

```bash
cd frontend
npm install
npm run dev
```

Open `http://localhost:3000`.

## Backend URL

By default the frontend calls:

```env
NEXT_PUBLIC_API_URL=http://127.0.0.1:8000
```

Create `frontend/.env.local` if your backend runs elsewhere.
