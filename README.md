<div align="center">

# 🎬 CineMatch AI — Movie Recommendation System

**An AI-powered cinematic movie recommendation platform built using Machine Learning, FastAPI, and Next.js.**

[![Live Demo](https://img.shields.io/badge/Live%20Demo-Visit%20Site-blue?style=for-the-badge)](https://movie-recommendation-system-flax-eta.vercel.app)
[![Backend API](https://img.shields.io/badge/Backend%20API-Render-green?style=for-the-badge)](https://movie-recommender-api-iwvl.onrender.com)
[![API Docs](https://img.shields.io/badge/API%20Docs-Swagger-orange?style=for-the-badge)](https://movie-recommender-api-iwvl.onrender.com/docs)

</div>

---

## 📌 Overview

**CineMatch AI** is a modern OTT-inspired Movie Recommendation System that intelligently recommends movies using **content-based filtering** and **cosine similarity**.

The platform dynamically fetches via the **TMDB API**:

| Data | Description |
|------|-------------|
| 🎥 Movie Posters | High-quality cover images |
| ⭐ Ratings | TMDB community ratings |
| ⏱ Runtime | Movie duration |
| 🎭 Genres | Genre tags |
| 📖 Overview | Plot summary |
| 📺 OTT Platforms | Streaming availability |

---

## ✨ Features

- 🔍 **Intelligent Movie Recommendations** — Content-based ML engine
- 🎬 **Dynamic Hero Section** — Updates on every movie click
- ⚡ **Real-Time TMDB Integration** — Live posters, ratings & details
- 📺 **OTT Platform Availability** — Direct links to streaming services
- 🎭 **Interactive Movie Cards** — Smooth browsing experience
- 🌌 **Cinematic Netflix-Style UI** — Dark, immersive design
- 🧠 **Content-Based Filtering** — Smart similarity matching
- 📱 **Fully Responsive Design** — Works on all screen sizes
- 🚀 **FastAPI Backend** — High-performance Python API
- 🎨 **Modern Next.js Frontend** — Fast, server-side rendered UI

---

## 🧠 Machine Learning Model

The recommendation engine uses:

- **Content-Based Filtering**
- **CountVectorizer**
- **Cosine Similarity**

Movies are recommended by analyzing:

> `Genres` · `Keywords` · `Cast` · `Crew` · `Overview`

---

## 🛠 Tech Stack

| Layer | Technologies |
|-------|-------------|
| **Frontend** | Next.js · Tailwind CSS · TypeScript |
| **Backend** | FastAPI · Python |
| **Machine Learning** | Scikit-learn · Pandas · NumPy |
| **API** | TMDB API |
| **Deployment** | Vercel (Frontend) · Render (Backend) |
| **Version Control** | GitHub |

---

## 🌐 Live Project Links

| Service | Link |
|---------|------|
| 🎨 Frontend (Website) | [movie-recommendation-system-flax-eta.vercel.app](https://movie-recommendation-system-flax-eta.vercel.app) |
| ⚙️ Backend API | [movie-recommender-api-iwvl.onrender.com](https://movie-recommender-api-iwvl.onrender.com) |
| 📄 API Documentation | [/docs](https://movie-recommender-api-iwvl.onrender.com/docs) |

---

## 📂 Project Structure

```
Movie-Recommendation-System/
│
├── backend/
│   ├── app/
│   │   ├── services/
│   │   ├── main.py
│   │   ├── config.py
│   │   └── schemas.py
│   │
│   ├── similarity.pkl
│   ├── movies_dict.pkl
│   └── requirements.txt
│
├── frontend/
│   ├── app/
│   ├── components/
│   ├── lib/
│   ├── package.json
│   └── tailwind.config.ts
│
└── README.md
```

---

## ⚙️ Installation & Setup

### 1️⃣ Clone Repository

```bash
git clone https://github.com/ShubhdeepBH/Movie-Recommendation-System.git
cd Movie-Recommendation-System
```

### 2️⃣ Backend Setup

```bash
# Navigate to backend
cd backend

# Create virtual environment (Windows)
python -m venv .venv

# Activate virtual environment (Windows)
.venv\Scripts\activate

# Install dependencies
pip install -r requirements.txt
```

### 3️⃣ Add Backend Environment Variables

Create a `.env` file inside the `backend/` folder:

```env
TMDB_API_KEY=your_tmdb_api_key
```

### 4️⃣ Run Backend Server

```bash
uvicorn app.main:app --reload
```

> Backend will run on: **http://127.0.0.1:8000**

### 5️⃣ Frontend Setup

Open a **new terminal**, then:

```bash
cd frontend
npm install
```

### 6️⃣ Add Frontend Environment Variable

Create a `.env.local` file inside the `frontend/` folder:

```env
NEXT_PUBLIC_API_URL=http://127.0.0.1:8000
```

### 7️⃣ Run Frontend

```bash
npm run dev
```

> Frontend will run on: **http://localhost:3000**

---

## 📊 Dataset Used

- [TMDB 5000 Movies Dataset](https://www.kaggle.com/datasets/tmdb/tmdb-movie-metadata)
- [TMDB 5000 Credits Dataset](https://www.kaggle.com/datasets/tmdb/tmdb-movie-metadata)

---

## 🔄 Workflow

```
User Search
     ↓
Backend API Request
     ↓
Movie Matching
     ↓
Cosine Similarity Calculation
     ↓
TMDB API Fetching
     ↓
Recommendation Generation
     ↓
Dynamic Frontend Display
```

---

## 🚀 Deployment

| Layer | Platform |
|-------|----------|
| Frontend | Vercel |
| Backend | Render |
| Version Control | GitHub |


---

## 🔮 Future Scope

- 🤖 AI Chatbot Integration
- 😊 Mood-Based Recommendations
- 🎙️ Voice Search
- 👤 User Authentication
- ❤️ Personalized Watchlists
- 📱 Mobile Application
- 🧠 Collaborative Filtering

---

## 👨‍💻 Author

**Shubhdeep**
*AI & Full Stack Development Enthusiast 🚀*

---

## 📜 License

This project is developed for **educational and academic purposes**.

---

<div align="center">

⭐ **If you liked this project, consider giving it a star on GitHub!**

</div>
