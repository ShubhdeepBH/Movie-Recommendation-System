import { AppHeader } from "@/components/AppHeader";
import { RecommendationExperience } from "@/components/RecommendationExperience";
import { featuredMovie, searchableTitles } from "@/data/movies";

export default function Home() {
  return (
    <main className="min-h-screen bg-noir-black text-noir-text">
      <AppHeader />
      <RecommendationExperience
        featuredMovie={featuredMovie}
        searchableTitles={searchableTitles}
      />
    </main>
  );
}
