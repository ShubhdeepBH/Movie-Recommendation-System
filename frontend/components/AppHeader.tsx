import { Clapperboard } from "lucide-react";

export function AppHeader() {
  return (
    <header className="sticky top-0 z-40 border-b border-white/5 bg-noir-black/82 backdrop-blur-xl">
      <div className="mx-auto flex h-20 max-w-screenNoir items-center justify-between px-4 sm:px-8 lg:px-16">
        <a className="flex items-center gap-3" href="#">
          <span className="grid h-10 w-10 place-items-center rounded-noir bg-noir-gold text-noir-black shadow-glow">
            <Clapperboard className="h-5 w-5" />
          </span>
          <span className="font-display text-3xl uppercase tracking-[0.05em] text-white">
            CineMatch
          </span>
        </a>

        <nav className="hidden items-center gap-8 text-sm font-bold uppercase tracking-[0.1em] text-noir-muted md:flex">
          <a className="text-white" href="#recommendations">
            Recommendations
          </a>
        </nav>

        
      </div>
    </header>
  );
}
