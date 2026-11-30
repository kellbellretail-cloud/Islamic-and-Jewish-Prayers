import { Code2 } from 'lucide-react';

interface HeaderProps {
  onOpenJsonModal: () => void;
}

export function Header({ onOpenJsonModal }: HeaderProps) {
  return (
    <header className="sticky top-0 z-30 bg-[#F8F5EF]/95 backdrop-blur-sm border-b border-[#E4DDD0]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-8">
        {/* Zone 1: Single text element Brand Wordmark */}
        <a
          href="#top"
          className="font-serif text-xl sm:text-2xl font-semibold tracking-tight text-stone-900 whitespace-nowrap shrink-0 hover:text-amber-900 transition-colors"
        >
          Abrahamic Prayer Guide
        </a>

        {/* Zone 2: 4 concise single-line navigation links */}
        <nav
          aria-label="Primary sections"
          className="hidden md:flex items-center gap-7 text-sm font-medium text-stone-600"
        >
          <a
            href="#traditions"
            className="hover:text-stone-900 hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
          >
            Traditions
          </a>
          <a
            href="#ways-of-worship"
            className="hover:text-stone-900 hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
          >
            Ways of Worship
          </a>
          <a
            href="#prayer-directory"
            className="hover:text-stone-900 hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
          >
            Daily Directory
          </a>
          <a
            href="#shared-roots"
            className="hover:text-stone-900 hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
          >
            Shared Roots
          </a>
        </nav>

        {/* Zone 3: 1 primary action */}
        <div className="flex items-center shrink-0">
          <button
            type="button"
            id="open-json-builder-btn"
            onClick={onOpenJsonModal}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-stone-900 hover:bg-stone-800 text-stone-50 text-xs font-medium transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-800"
          >
            <Code2 className="w-3.5 h-3.5 text-amber-300" />
            <span>Source JSON</span>
          </button>
        </div>
      </div>
    </header>
  );
}
