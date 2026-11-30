import { useState } from 'react';
import { WorshipModeId } from '../types';
import { worshipModes } from '../data/abrahamicOverview';
import manuscriptImg from '../assets/images/manuscript_prayer_still_life_1795949245978.jpg';
import celestialImg from '../assets/images/celestial_devotion_still_life_1795949247214.jpg';
import { BookOpen, Compass } from 'lucide-react';

interface WorshipModesSectionProps {
  selectedWorshipMode: WorshipModeId | 'all';
  onSelectWorshipMode: (mode: WorshipModeId | 'all') => void;
}

export function WorshipModesSection({
  selectedWorshipMode,
  onSelectWorshipMode,
}: WorshipModesSectionProps) {
  const [manuscriptFailed, setManuscriptFailed] = useState(false);
  const [celestialFailed, setCelestialFailed] = useState(false);

  return (
    <section
      id="ways-of-worship"
      className="border-b border-[#E4DDD0] bg-[#F8F5EF]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10 pb-5 border-b border-[#E4DDD0]">
          <div>
            <p className="text-xs uppercase tracking-[0.16em] text-stone-500 font-medium mb-1.5">
              02 / Patterns of Devotion
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-stone-900 tracking-tight text-balance">
              Five Ways to Praise &amp; Worship
            </h2>
          </div>

          {selectedWorshipMode !== 'all' && (
            <button
              type="button"
              id="reset-worship-mode-btn"
              onClick={() => onSelectWorshipMode('all')}
              className="px-3.5 py-1.5 rounded-lg border border-stone-300 bg-white hover:bg-stone-50 text-xs font-medium text-stone-800 transition-colors self-start md:self-auto whitespace-nowrap shrink-0"
            >
              Show All Modes of Worship
            </button>
          )}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          {/* Left 7 Columns: 5 Interactive Modes of Worship */}
          <div className="lg:col-span-7 space-y-4">
            {worshipModes.map((mode) => {
              const isActive = selectedWorshipMode === mode.id;
              return (
                <button
                  key={mode.id}
                  type="button"
                  id={`worship-mode-${mode.id}`}
                  onClick={() =>
                    onSelectWorshipMode(isActive ? 'all' : mode.id)
                  }
                  className={`w-full text-left rounded-xl border p-5 transition-colors ${
                    isActive
                      ? 'bg-white border-amber-900'
                      : 'bg-white/80 border-[#E4DDD0] hover:border-stone-400 hover:bg-white'
                  }`}
                >
                  <div className="flex flex-wrap items-baseline justify-between gap-2 mb-1.5">
                    <h3 className="font-serif text-xl font-semibold text-stone-900">
                      {mode.title}
                    </h3>
                    <span className="text-xs text-stone-500 font-medium">
                      {isActive ? 'Active filter · Click to clear' : mode.subtitle}
                    </span>
                  </div>

                  <p className="text-sm text-stone-600 leading-relaxed mb-3">
                    {mode.description}
                  </p>

                  <div className="pt-3 border-t border-[#E4DDD0] grid grid-cols-1 sm:grid-cols-3 gap-2 text-xs text-stone-700">
                    <div>
                      <span className="text-blue-900 font-semibold">Judaism: </span>
                      <span>{mode.judaismExample}</span>
                    </div>
                    <div>
                      <span className="text-amber-900 font-semibold">Christianity: </span>
                      <span>{mode.christianityExample}</span>
                    </div>
                    <div>
                      <span className="text-emerald-900 font-semibold">Islam: </span>
                      <span>{mode.islamExample}</span>
                    </div>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Right 5 Columns: Two Museum Archival Plates */}
          <div className="lg:col-span-5 space-y-8">
            <figure>
              <div className="aspect-[4/3] rounded-xl overflow-hidden border border-[#E4DDD0] bg-[#EBE6DF]">
                {!manuscriptFailed ? (
                  <img
                    src={manuscriptImg}
                    alt="Aged parchment scrolls, bound prayer book, and antique brass oil lamp on limestone table"
                    referrerPolicy="no-referrer"
                    onError={() => setManuscriptFailed(true)}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <div className="w-full h-full flex flex-col items-center justify-center p-6 text-center bg-[#EFECE4]">
                    <BookOpen className="w-8 h-8 text-amber-800 mb-2" />
                    <span className="font-serif text-lg text-stone-800">
                      Scrolls, Codex &amp; Evening Lamp
                    </span>
                  </div>
                )}
              </div>
              <figcaption className="mt-2 text-xs font-serif italic text-stone-500 leading-relaxed">
                Fig. 2 — Sacred scrolls, bound liturgy, and the evening lamp: tangible emblems of recited scripture and dusk worship across Abrahamic households.
              </figcaption>
            </figure>

            <figure>
              <div className="aspect-[4/3] rounded-xl overflow-hidden border border-[#E4DDD0] bg-[#EBE6DF]">
                {!celestialFailed ? (
                  <img
                    src={celestialImg}
                    alt="Traditional brass astrolabe and smooth olive wood prayer beads resting on pale travertine in dawn sunlight"
                    referrerPolicy="no-referrer"
                    onError={() => setCelestialFailed(true)}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <div className="w-full h-full flex flex-col items-center justify-center p-6 text-center bg-[#EFECE4]">
                    <Compass className="w-8 h-8 text-amber-800 mb-2" />
                    <span className="font-serif text-lg text-stone-800">
                      Astrolabe &amp; Olive Wood Beads
                    </span>
                  </div>
                )}
              </div>
              <figcaption className="mt-2 text-xs font-serif italic text-stone-500 leading-relaxed">
                Fig. 3 — Brass astrolabe and olive-wood beads under slanted dawn light, uniting astronomical timekeeping with rhythmic breath and finger-counted praise.
              </figcaption>
            </figure>
          </div>
        </div>
      </div>
    </section>
  );
}
