import { PrayerItem } from '../types';
import { Sun, Moon, Sunrise, Sunset, Clock, Compass } from 'lucide-react';

interface TimelineBarProps {
  obligatoryPrayers: PrayerItem[];
  voluntaryPrayers: PrayerItem[];
  onSelectPrayer: (prayer: PrayerItem) => void;
}

export function TimelineBar({
  obligatoryPrayers,
  voluntaryPrayers,
  onSelectPrayer
}: TimelineBarProps) {
  const allPrayers = [...obligatoryPrayers, ...voluntaryPrayers];

  // Helper to get time icon
  const getPeriodIcon = (period: string) => {
    switch (period) {
      case 'dawn':
        return <Sunrise className="w-3.5 h-3.5 text-amber-500" />;
      case 'morning':
        return <Sun className="w-3.5 h-3.5 text-amber-500" />;
      case 'noon':
        return <Sun className="w-3.5 h-3.5 text-amber-600" />;
      case 'afternoon':
        return <Sun className="w-3.5 h-3.5 text-orange-500" />;
      case 'sunset':
        return <Sunset className="w-3.5 h-3.5 text-rose-500" />;
      case 'night':
      default:
        return <Moon className="w-3.5 h-3.5 text-indigo-400" />;
    }
  };

  const getPeriodColor = (period: string) => {
    switch (period) {
      case 'dawn':
        return 'bg-amber-100 text-amber-900 border-amber-300';
      case 'morning':
        return 'bg-amber-50 text-amber-800 border-amber-200';
      case 'noon':
        return 'bg-orange-100 text-orange-900 border-orange-300';
      case 'afternoon':
        return 'bg-amber-100 text-amber-950 border-amber-300';
      case 'sunset':
        return 'bg-rose-100 text-rose-900 border-rose-300';
      case 'night':
      default:
        return 'bg-indigo-50 text-indigo-900 border-indigo-200';
    }
  };

  return (
    <section className="bg-white border-b border-stone-200 py-3 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-2.5">
          <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-stone-700">
            <Compass className="w-4 h-4 text-stone-500" />
            <span>24-Hour Celestial Sequence</span>
            <span className="text-stone-300">•</span>
            <span className="text-stone-600 font-normal normal-case">
              Solar alignment & general daily cycle
            </span>
          </div>
          
          <div className="flex items-center gap-3 text-xs text-stone-600">
            <span className="inline-flex items-center gap-1">
              <span className="w-2.5 h-2.5 rounded-full bg-amber-500"></span>
              <span>Obligatory</span>
            </span>
            <span className="inline-flex items-center gap-1">
              <span className="w-2.5 h-2.5 rounded-full bg-teal-500"></span>
              <span>Voluntary/Sunnah</span>
            </span>
          </div>
        </div>

        {/* Horizontal scrollable timeline chips */}
        <div className="flex items-center gap-2 overflow-x-auto pb-1.5 pt-0.5 scrollbar-thin">
          {allPrayers.map((prayer) => {
            const isObligatory = obligatoryPrayers.some(p => p.id === prayer.id);
            return (
              <button
                key={prayer.id}
                id={`timeline-chip-${prayer.id}`}
                onClick={() => onSelectPrayer(prayer)}
                className={`flex-shrink-0 group flex items-center gap-2 px-3 py-1.5 rounded-lg border text-left transition-all hover:shadow-xs hover:border-stone-400 ${
                  isObligatory
                    ? 'bg-amber-50/70 border-amber-200 text-stone-800'
                    : 'bg-teal-50/60 border-teal-200 text-stone-800'
                }`}
              >
                <div className={`p-1 rounded-md border ${getPeriodColor(prayer.timingPeriod)}`}>
                  {getPeriodIcon(prayer.timingPeriod)}
                </div>
                <div>
                  <div className="flex items-center gap-1.5">
                    <span className="text-xs font-semibold text-stone-900 group-hover:text-amber-800">
                      {prayer.name}
                    </span>
                    {prayer.nativeName && (
                      <span className="text-[11px] text-stone-600 font-serif" dir="rtl">
                        {prayer.nativeName.split(' ').slice(-1)[0]}
                      </span>
                    )}
                  </div>
                  <div className="flex items-center gap-1 text-[11px] text-stone-600">
                    <Clock className="w-2.5 h-2.5 text-stone-600" />
                    <span className="truncate max-w-[120px]">{prayer.approxWindow}</span>
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
