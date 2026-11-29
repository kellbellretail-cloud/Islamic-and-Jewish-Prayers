import { useState, MouseEvent } from 'react';
import { PrayerItem } from '../types';
import { 
  Sun, 
  Moon, 
  Sunrise, 
  Sunset, 
  Clock, 
  CheckCircle2, 
  Copy, 
  Check, 
  Info, 
  Sparkles,
  ChevronDown,
  ChevronUp
} from 'lucide-react';

interface PrayerCardProps {
  key?: string;
  prayer: PrayerItem;
  categoryType: 'obligatory' | 'voluntary';
  isCompleted: boolean;
  onToggleCompleted: (prayerId: string) => void;
  onOpenDetails: (prayer: PrayerItem) => void;
}

export function PrayerCard({
  prayer,
  categoryType,
  isCompleted,
  onToggleCompleted,
  onOpenDetails
}: PrayerCardProps) {
  const [isCopied, setIsCopied] = useState(false);
  const [isExpanded, setIsExpanded] = useState(false);

  const copyJsonSnippet = (e: MouseEvent) => {
    e.stopPropagation();
    const snippet = JSON.stringify(prayer, null, 2);
    navigator.clipboard.writeText(snippet);
    setIsCopied(true);
    setTimeout(() => setIsCopied(false), 2000);
  };

  // Helper for period badges
  const getPeriodIcon = (period: string) => {
    switch (period) {
      case 'dawn':
        return <Sunrise className="w-3.5 h-3.5 text-amber-600" />;
      case 'morning':
        return <Sun className="w-3.5 h-3.5 text-amber-500" />;
      case 'noon':
        return <Sun className="w-3.5 h-3.5 text-amber-600" />;
      case 'afternoon':
        return <Sun className="w-3.5 h-3.5 text-orange-600" />;
      case 'sunset':
        return <Sunset className="w-3.5 h-3.5 text-rose-600" />;
      case 'night':
      default:
        return <Moon className="w-3.5 h-3.5 text-indigo-500" />;
    }
  };

  const isObligatory = categoryType === 'obligatory';

  return (
    <article
      id={`prayer-card-${prayer.id}`}
      className={`relative rounded-xl border transition-all duration-200 bg-white shadow-xs hover:shadow-md flex flex-col ${
        isCompleted
          ? 'border-emerald-300 bg-emerald-50/20'
          : isObligatory
          ? 'border-stone-200 hover:border-amber-400/80'
          : 'border-stone-200 hover:border-teal-400/80'
      }`}
    >
      {/* Top Banner Accent */}
      <div
        className={`h-1.5 w-full rounded-t-xl ${
          isCompleted
            ? 'bg-emerald-500'
            : isObligatory
            ? 'bg-amber-600'
            : 'bg-teal-600'
        }`}
      />

      <div className="p-5 flex-1 flex flex-col">
        {/* Header Row: Names & Completion Toggle */}
        <div className="flex items-start justify-between gap-3 mb-2.5">
          <div>
            <div className="flex items-center gap-2 flex-wrap">
              <h3 className="text-lg font-bold text-stone-900 tracking-tight">
                {prayer.name}
              </h3>
              {prayer.nativeName && (
                <span
                  className="text-sm font-semibold text-stone-600 font-serif px-2 py-0.5 rounded-md bg-stone-100 border border-stone-200"
                  dir="rtl"
                >
                  {prayer.nativeName}
                </span>
              )}
            </div>

            {/* Meaning callout - High priority in prompt */}
            <div className="mt-1 flex items-baseline gap-1.5">
              <span className="text-xs font-semibold uppercase tracking-wider text-amber-800">
                Meaning:
              </span>
              <span className="text-sm font-medium text-stone-800">
                "{prayer.meaning}"
              </span>
            </div>
          </div>

          {/* Action: Checkbox for daily habit */}
          <button
            type="button"
            id={`toggle-complete-${prayer.id}`}
            onClick={(e) => {
              e.stopPropagation();
              onToggleCompleted(prayer.id);
            }}
            className={`p-1.5 rounded-lg border transition-colors flex items-center gap-1.5 text-xs font-medium ${
              isCompleted
                ? 'bg-emerald-600 text-white border-emerald-600 shadow-xs'
                : 'bg-stone-50 hover:bg-stone-100 text-stone-500 border-stone-200'
            }`}
            title={isCompleted ? 'Mark as not completed' : 'Mark as prayed today'}
          >
            <CheckCircle2 className="w-4 h-4" />
            <span className="hidden sm:inline">{isCompleted ? 'Done' : 'Mark'}</span>
          </button>
        </div>

        {/* Root Etymology if present */}
        {prayer.etymology && (
          <p className="text-xs text-stone-500 italic mb-3">
            {prayer.etymology}
          </p>
        )}

        {/* General Timing Block - Core prompt requirement */}
        <div className="mb-3.5 p-3 rounded-lg bg-stone-50 border border-stone-200/80">
          <div className="flex items-center justify-between gap-2 mb-1.5">
            <div className="flex items-center gap-1.5 text-xs font-semibold text-stone-700">
              <Clock className="w-3.5 h-3.5 text-stone-500" />
              <span>General Timing</span>
            </div>
            <div className="flex items-center gap-1 px-2 py-0.5 rounded-md bg-white border border-stone-200 text-xs font-mono font-medium text-stone-800">
              {getPeriodIcon(prayer.timingPeriod)}
              <span>{prayer.approxWindow}</span>
            </div>
          </div>
          <p className="text-xs text-stone-700 leading-relaxed font-normal">
            {prayer.generalTiming}
          </p>
          <div className="mt-2 pt-2 border-t border-stone-200/60 flex items-center gap-1.5 text-[11px] text-stone-500">
            <span className="font-semibold text-stone-600">Solar marker:</span>
            <span>{prayer.solarPosition}</span>
          </div>
        </div>

        {/* Structure / Rakats */}
        {prayer.rakatsDescription && (
          <div className="mb-3 flex items-center gap-2">
            <span className="text-[11px] font-semibold text-stone-600 uppercase tracking-wider">
              Structure:
            </span>
            <span className="text-xs font-medium text-stone-800 px-2 py-0.5 rounded-md bg-stone-100 border border-stone-200/60">
              {prayer.rakatsDescription}
            </span>
          </div>
        )}

        {/* Significance summary */}
        <p className="text-xs text-stone-600 leading-relaxed line-clamp-2 mb-4 flex-1">
          {prayer.significance}
        </p>

        {/* Collapsible Virtues & References */}
        {isExpanded && (
          <div className="mt-2 pt-3 border-t border-stone-100 space-y-3">
            {prayer.virtues && prayer.virtues.length > 0 && (
              <div>
                <h4 className="text-[11px] font-bold text-stone-700 uppercase tracking-wider mb-1.5 flex items-center gap-1">
                  <Sparkles className="w-3 h-3 text-amber-600" />
                  <span>Virtues & Spiritual Fruits</span>
                </h4>
                <ul className="text-xs text-stone-600 space-y-1 pl-4 list-disc marker:text-amber-600">
                  {prayer.virtues.map((v, idx) => (
                    <li key={idx}>{v}</li>
                  ))}
                </ul>
              </div>
            )}

            {prayer.keyReference && (
              <blockquote className="p-2.5 rounded-md bg-amber-50/60 border-l-2 border-amber-500 text-xs text-stone-700 italic">
                <p>"{prayer.keyReference.text}"</p>
                <cite className="block mt-1 text-[11px] text-stone-500 not-italic font-semibold">
                  — {prayer.keyReference.source}
                </cite>
              </blockquote>
            )}
          </div>
        )}

        {/* Card Footer Actions */}
        <div className="mt-auto pt-3 border-t border-stone-100 flex items-center justify-between gap-2">
          <button
            type="button"
            id={`expand-details-${prayer.id}`}
            onClick={() => setIsExpanded(!isExpanded)}
            className="text-xs text-stone-600 hover:text-stone-900 inline-flex items-center gap-1 font-medium transition-colors"
          >
            {isExpanded ? (
              <>
                <ChevronUp className="w-3.5 h-3.5" />
                <span>Show less</span>
              </>
            ) : (
              <>
                <ChevronDown className="w-3.5 h-3.5" />
                <span>Read virtues ({prayer.virtues.length})</span>
              </>
            )}
          </button>

          <div className="flex items-center gap-1.5">
            {/* Detailed view modal button */}
            <button
              type="button"
              id={`view-details-${prayer.id}`}
              onClick={() => onOpenDetails(prayer)}
              className="p-1.5 rounded-md text-stone-500 hover:text-stone-900 hover:bg-stone-100 border border-transparent hover:border-stone-200 transition-colors"
              title="Open full theological details & prayers"
            >
              <Info className="w-3.5 h-3.5" />
            </button>

            {/* Copy JSON snippet button for app builders */}
            <button
              type="button"
              id={`copy-json-${prayer.id}`}
              onClick={copyJsonSnippet}
              className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md text-xs font-medium bg-stone-100 hover:bg-stone-200 text-stone-700 border border-stone-200/80 transition-colors"
              title="Copy this prayer's JSON snippet"
            >
              {isCopied ? (
                <>
                  <Check className="w-3 h-3 text-emerald-600" />
                  <span className="text-emerald-700">Copied!</span>
                </>
              ) : (
                <>
                  <Copy className="w-3 h-3 text-stone-500" />
                  <span>Copy JSON</span>
                </>
              )}
            </button>
          </div>
        </div>
      </div>
    </article>
  );
}
