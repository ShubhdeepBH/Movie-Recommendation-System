"use client";

import { useMemo, useState } from "react";
import { Search, Sparkles } from "lucide-react";

type SearchConsoleProps = {
  titles: string[];
  isLoading?: boolean;
  error?: string | null;
  onRecommend: (title: string) => void;
};

export function SearchConsole({
  titles,
  isLoading = false,
  error,
  onRecommend,
}: SearchConsoleProps) {
  const [query, setQuery] = useState("");

const matches = useMemo(() => {
  const normalized = query.trim().toLowerCase();

  if (normalized.length < 1) {
    return [];
  }

  return [...titles]
    .filter((title) =>
      title.toLowerCase().includes(normalized)
    )
    .sort((a, b) => {
      const aLower = a.toLowerCase();
      const bLower = b.toLowerCase();

      const aStarts = aLower.startsWith(normalized);
      const bStarts = bLower.startsWith(normalized);

      if (aStarts && !bStarts) return -1;
      if (!aStarts && bStarts) return 1;

      const aIndex = aLower.indexOf(normalized);
      const bIndex = bLower.indexOf(normalized);

      return aIndex - bIndex;
    })
    .slice(0, 8);
}, [query, titles]);

  function submitRecommendation() {
    onRecommend(query);
  }

  return (
    <section className="rounded-noir-lg border border-white/10 bg-noir-surfaceLow/88 p-4 backdrop-blur-xl md:p-6">
      <div className="mb-5 flex items-center justify-between gap-4">
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.1em] text-noir-gold">
            Recommendation Console
          </p>
          <h2 className="mt-2 font-display text-3xl uppercase tracking-[0.05em] text-white">
            Select a Film
          </h2>
        </div>
        
      </div>

      <label className="relative block">
        <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-noir-muted" />
        <input
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          onKeyDown={(event) => {
            if (event.key === "Enter") {
              submitRecommendation();
            }
          }}
          className="h-14 w-full rounded-noir border border-noir-outline bg-noir-surface px-11 text-base text-white outline-none transition placeholder:text-noir-muted/60 focus:border-noir-gold focus:shadow-glow"
          placeholder="Search movie title"
        />
      </label>

      <div className="mt-3 overflow-hidden rounded-noir-lg border border-white/10 bg-noir-black/72 backdrop-blur-xl">
        {matches.map((title) => (
          <button
            key={title}
            className="flex w-full items-center justify-between border-b border-white/5 px-4 py-3 text-left text-sm text-noir-text transition last:border-b-0 hover:bg-noir-surfaceHigh"
            onClick={() => setQuery(title)}
          >
            <span>{title}</span>
            <span className="text-xs font-bold uppercase tracking-[0.1em] text-noir-gold">
              Pick
            </span>
          </button>
        ))}
      </div>

      {error ? (
        <p className="mt-4 rounded-noir border border-red-300/20 bg-red-950/20 px-4 py-3 text-sm leading-5 text-red-200">
          {error}
        </p>
      ) : null}

      <button
        className="mt-5 inline-flex h-12 w-full items-center justify-center gap-2 rounded-noir bg-noir-gold px-5 font-display text-2xl uppercase tracking-[0.05em] text-noir-black transition hover:shadow-glow disabled:cursor-not-allowed disabled:opacity-60"
        onClick={submitRecommendation}
        disabled={isLoading}
      >
        <Sparkles className="h-4 w-4" />
        {isLoading ? "Finding" : "Recommend"}
      </button>
    </section>
  );
}
