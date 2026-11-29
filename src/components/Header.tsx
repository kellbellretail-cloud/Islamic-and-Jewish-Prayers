import { useState, useEffect } from 'react';
import { Clock, Sun, Moon, Code2, Sparkles, BookOpen, Layers } from 'lucide-react';
import { PrayerDataset } from '../types';

interface HeaderProps {
  currentDataset: PrayerDataset;
  activeView: 'all' | 'obligatory' | 'voluntary' | 'compare';
  setActiveView: (view: 'all' | 'obligatory' | 'voluntary' | 'compare') => void;
  selectedTradition: 'islamic' | 'christian' | 'custom';
  onSelectTradition: (tradition: 'islamic' | 'christian') => void;
  onOpenJsonModal: () => void;
  completedCount: number;
  totalPrayersCount: number;
}

export function Header({
  currentDataset,
  activeView,
  setActiveView,
  selectedTradition,
  onSelectTradition,
  onOpenJsonModal,
  completedCount,
  totalPrayersCount
}: HeaderProps) {
  const [time, setTime] = useState<Date>(new Date());

  useEffect(() => {
    const timer = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  const formattedTime = time.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' });
  const formattedDate = time.toLocaleDateString([], { weekday: 'short', month: 'short', day: 'numeric', year: 'numeric' });
  const currentHour = time.getHours();
  const isDaytime = currentHour >= 6 && currentHour < 19;

  return (
    <header className="border-b border-stone-200 bg-stone-50/90 backdrop-blur-md sticky top-0 z-30 transition-all">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3.5">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          
          {/* Brand & Tradition info */}
          <div className="flex items-center gap-3.5">
            <div className="w-11 h-11 rounded-xl bg-amber-700/10 border border-amber-700/20 flex items-center justify-center text-amber-800 shadow-xs">
              <Sparkles className="w-5 h-5 text-amber-700" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h1 className="text-xl font-bold tracking-tight text-stone-900 font-sans">
                  {currentDataset.title}
                </h1>
                <span className="inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium bg-amber-100 text-amber-900 border border-amber-200/60">
                  {currentDataset.tradition}
                </span>
              </div>
              <p className="text-xs text-stone-600 mt-0.5">
                Two structured prayer lists with names, meanings & celestial timings
              </p>
            </div>
          </div>

          {/* Right Action Bar: Clock, Tradition Switcher, JSON Export */}
          <div className="flex flex-wrap items-center gap-2.5">
            
            {/* Live Time Clock */}
            <div className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-white border border-stone-200 shadow-xs text-xs font-mono text-stone-800">
              {isDaytime ? (
                <Sun className="w-3.5 h-3.5 text-amber-500 animate-pulse" />
              ) : (
                <Moon className="w-3.5 h-3.5 text-indigo-400" />
              )}
              <span>{formattedTime}</span>
              <span className="text-stone-300">|</span>
              <span className="text-stone-500 font-sans hidden sm:inline">{formattedDate}</span>
            </div>

            {/* Daily completion badge */}
            <div className="hidden lg:flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-medium">
              <Clock className="w-3.5 h-3.5 text-emerald-600" />
              <span>{completedCount}/{totalPrayersCount} Completed Today</span>
            </div>

            {/* Tradition Switcher */}
            <div className="inline-flex rounded-lg border border-stone-200 bg-stone-100/80 p-0.5">
              <button
                type="button"
                id="select-islamic-btn"
                onClick={() => onSelectTradition('islamic')}
                className={`px-2.5 py-1 text-xs font-medium rounded-md transition-colors ${
                  selectedTradition === 'islamic'
                    ? 'bg-white text-stone-900 shadow-xs'
                    : 'text-stone-600 hover:text-stone-900'
                }`}
                title="Islamic 5 Fard Daily Prayers & Sunnah/Voluntary list"
              >
                Islamic Salah
              </button>
              <button
                type="button"
                id="select-christian-btn"
                onClick={() => onSelectTradition('christian')}
                className={`px-2.5 py-1 text-xs font-medium rounded-md transition-colors ${
                  selectedTradition === 'christian'
                    ? 'bg-white text-stone-900 shadow-xs'
                    : 'text-stone-600 hover:text-stone-900'
                }`}
                title="Liturgy of the Hours (Major & Minor Divine Office)"
              >
                Divine Office
              </button>
            </div>

            {/* JSON Modal Trigger */}
            <button
              type="button"
              id="open-json-builder-btn"
              onClick={onOpenJsonModal}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-stone-900 hover:bg-stone-800 text-white text-xs font-medium transition-all shadow-xs"
            >
              <Code2 className="w-3.5 h-3.5 text-amber-400" />
              <span>JSON Data & Drop</span>
            </button>
          </div>
        </div>

        {/* View Mode Switcher Subbar */}
        <div className="mt-3 pt-2.5 border-t border-stone-200/70 flex flex-wrap items-center justify-between gap-3">
          <nav className="flex space-x-1.5" aria-label="Prayer categories">
            <button
              id="tab-all-prayers"
              onClick={() => setActiveView('all')}
              className={`px-3 py-1 text-xs font-medium rounded-md transition-colors inline-flex items-center gap-1.5 ${
                activeView === 'all'
                  ? 'bg-stone-900 text-white'
                  : 'bg-white text-stone-600 hover:text-stone-900 border border-stone-200'
              }`}
            >
              <BookOpen className="w-3.5 h-3.5" />
              All Prayers ({currentDataset.lists.obligatory.prayers.length + currentDataset.lists.voluntary.prayers.length})
            </button>
            <button
              id="tab-obligatory"
              onClick={() => setActiveView('obligatory')}
              className={`px-3 py-1 text-xs font-medium rounded-md transition-colors inline-flex items-center gap-1.5 ${
                activeView === 'obligatory'
                  ? 'bg-amber-800 text-white'
                  : 'bg-white text-stone-600 hover:text-stone-900 border border-stone-200'
              }`}
            >
              <span className="w-2 h-2 rounded-full bg-amber-500 inline-block"></span>
              {currentDataset.lists.obligatory.title} ({currentDataset.lists.obligatory.prayers.length})
            </button>
            <button
              id="tab-voluntary"
              onClick={() => setActiveView('voluntary')}
              className={`px-3 py-1 text-xs font-medium rounded-md transition-colors inline-flex items-center gap-1.5 ${
                activeView === 'voluntary'
                  ? 'bg-teal-800 text-white'
                  : 'bg-white text-stone-600 hover:text-stone-900 border border-stone-200'
              }`}
            >
              <span className="w-2 h-2 rounded-full bg-teal-500 inline-block"></span>
              {currentDataset.lists.voluntary.title} ({currentDataset.lists.voluntary.prayers.length})
            </button>
            <button
              id="tab-compare"
              onClick={() => setActiveView('compare')}
              className={`px-3 py-1 text-xs font-medium rounded-md transition-colors inline-flex items-center gap-1.5 ${
                activeView === 'compare'
                  ? 'bg-stone-800 text-white'
                  : 'bg-white text-stone-600 hover:text-stone-900 border border-stone-200'
              }`}
            >
              <Layers className="w-3.5 h-3.5" />
              Side-by-Side Comparison
            </button>
          </nav>

          <p className="text-xs text-stone-600 hidden sm:block">
            Structured for app builders • Click any card for details & JSON snippet
          </p>
        </div>
      </div>
    </header>
  );
}
