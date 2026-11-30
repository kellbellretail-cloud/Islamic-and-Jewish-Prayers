import { PrayerItem } from '../types';
import { Sun, Moon, Sunrise, Sunset, Clock } from 'lucide-react';

interface TimelineBarProps {
  obligatoryPrayers: PrayerItem[];
  voluntaryPrayers: PrayerItem[];
  onSelectPrayer: (prayer: PrayerItem) => void;
}

const PERIOD_ORDER: Record<string, number> = {
  dawn: 1,
  morning: 2,
  noon: 3,
  afternoon: 4,
  sunset: 5,
  night: 6,
  anytime: 7,
};

export function TimelineBar({
  obligatoryPrayers,
  voluntaryPrayers,
  onSelectPrayer,
}: TimelineBarProps) {
  const allPrayers = [...obligatoryPrayers, ...voluntaryPrayers].sort(
    (a, b) =>
      (PERIOD_ORDER[a.timingPeriod] ?? 9) - (PERIOD_ORDER[b.timingPeriod] ?? 9)
  );

  const getPeriodIcon = (period: string) => {
    switch (period) {
      case 'dawn':
        return <Sunrise className="w-3.5 h-3.5 text-amber-700" />;
      case 'morning':
      case 'noon':
      case 'afternoon':
        return <Sun className="w-3.5 h-3.5 text-amber-700" />;
      case 'sunset':
        return <Sunset className="w-3.5 h-3.5 text-amber-800" />;
      case 'night':
        return <Moon className="w-3.5 h-3.5 text-stone-600" />;
      default:
        return <Clock className="w-3.5 h-3.5 text-stone-500" />;
    }
  };

  const getTraditionLabel = (tradition?: string) => {
    if (tradition === 'judaism') return 'Judaism';
    if (tradition === 'christianity') return 'Christianity';
    if (tradition === 'islam') return 'Islam';
    return 'Custom';
  };

  return (
    <div className="mb-8 pb-6 border-b border-[#E4DDD0]">
      <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-2 mb-3">
        <h3 className="font-serif text-lg font-semibold text-stone-900">
          Solar Sequence Across the Day
        </h3>
        <p className="text-xs text-stone-500">
          Ordered chronologically from Dawn through Night Watch · Select any entry to inspect
        </p>
      </div>

      <div className="flex items-stretch gap-2.5 overflow-x-auto pb-2">
        {allPrayers.map((prayer) => (
          <button
            key={prayer.id}
            type="button"
            id={`timeline-chip-${prayer.id}`}
            onClick={() => onSelectPrayer(prayer)}
            className="flex-shrink-0 w-52 rounded-lg border border-[#E4DDD0] bg-white hover:border-amber-800/70 px-3.5 py-2.5 text-left transition-colors group"
          >
            <div className="flex items-center justify-between gap-2 text-[11px] text-stone-500 mb-1">
              <span className="font-medium text-stone-700">
                {getTraditionLabel(prayer.tradition)}
              </span>
              {getPeriodIcon(prayer.timingPeriod)}
            </div>
            <div className="text-sm font-serif font-semibold text-stone-900 group-hover:text-amber-900 truncate">
              {prayer.name}
            </div>
            <div className="mt-1 text-[11px] font-mono text-stone-500 truncate">
              {prayer.approxWindow}
            </div>
          </button>
        ))}
      </div>
    </div>
  );
}
