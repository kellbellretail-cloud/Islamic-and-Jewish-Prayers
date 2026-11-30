import { useState, MouseEvent } from 'react';
import { PrayerItem } from '../types';
import {
  CheckCircle2,
  Copy,
  Check,
  Info,
  ChevronDown,
  ChevronUp,
} from 'lucide-react';

interface PrayerCardProps {
  key?: string;
  prayer: PrayerItem;
  categoryType: 'obligatory' | 'voluntary';
  isCompleted: boolean;
  onToggleCompleted: (prayerId: string) => void;
  onOpenDetails: (prayer: PrayerItem) => void;
}

const TRADITION_META: Record<string, { label: string; colorClass: string }> = {
  judaism: { label: 'Judaism', colorClass: 'text-blue-900' },
  christianity: { label: 'Christianity', colorClass: 'text-amber-900' },
  islam: { label: 'Islam', colorClass: 'text-emerald-900' },
};

const PERIOD_LABEL: Record<string, string> = {
  dawn: 'Dawn',
  morning: 'Morning',
  noon: 'Midday',
  afternoon: 'Afternoon',
  sunset: 'Sunset',
  night: 'Night',
  anytime: 'Any Hour',
};

export function PrayerCard({
  prayer,
  categoryType,
  isCompleted,
  onToggleCompleted,
  onOpenDetails,
}: PrayerCardProps) {
  const [isCopied, setIsCopied] = useState(false);
  const [isExpanded, setIsExpanded] = useState(false);

  const copyJsonSnippet = (e: MouseEvent) => {
    e.stopPropagation();
    navigator.clipboard.writeText(JSON.stringify(prayer, null, 2));
    setIsCopied(true);
    setTimeout(() => setIsCopied(false), 2000);
  };

  const traditionInfo = prayer.tradition
    ? TRADITION_META[prayer.tradition]
    : { label: 'Custom', colorClass: 'text-stone-700' };

  const categoryLabel =
    categoryType === 'obligatory' ? 'Prescribed' : 'Devotional & Praise';
  const periodLabel = PERIOD_LABEL[prayer.timingPeriod] || prayer.timingPeriod;

  return (
    <article
      id={`prayer-card-${prayer.id}`}
      className={`rounded-xl border p-6 flex flex-col transition-colors ${
        isCompleted
          ? 'bg-[#FBFDFB] border-emerald-700/45'
          : 'bg-white border-[#E4DDD0] hover:border-stone-400'
      }`}
    >
      {/* Quiet 1-line unboxed metadata kicker + Practiced toggle */}
      <div className="flex items-center justify-between gap-3 mb-3">
        <div className="flex items-center gap-1.5 text-xs text-stone-500 min-w-0">
          <span className={`font-semibold ${traditionInfo.colorClass}`}>
            {traditionInfo.label}
          </span>
          <span aria-hidden="true">·</span>
          <span>{categoryLabel}</span>
          <span aria-hidden="true">·</span>
          <span>{periodLabel}</span>
        </div>

        <button
          type="button"
          id={`toggle-complete-${prayer.id}`}
          onClick={(e) => {
            e.stopPropagation();
            onToggleCompleted(prayer.id);
          }}
          className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-md text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
            isCompleted
              ? 'bg-emerald-900 text-stone-50'
              : 'text-stone-600 hover:text-stone-900 hover:bg-stone-100'
          }`}
          title={isCompleted ? 'Marked as practiced today' : 'Mark as practiced today'}
        >
          <CheckCircle2 className="w-3.5 h-3.5" />
          <span>{isCompleted ? 'Practiced' : 'Mark'}</span>
        </button>
      </div>

      {/* Title & Native Script */}
      <div className="mb-2">
        <div className="flex items-baseline justify-between gap-3 flex-wrap">
          <h3 className="font-serif text-2xl font-semibold text-stone-900 tracking-tight leading-snug">
            {prayer.name}
          </h3>
          {prayer.nativeName && (
            <span
              className="font-serif text-base text-stone-600"
              dir={prayer.tradition === 'christianity' ? 'ltr' : 'rtl'}
            >
              {prayer.nativeName}
            </span>
          )}
        </div>
        <p className="text-sm font-medium text-amber-900 mt-1">
          “{prayer.meaning}”
        </p>
      </div>

      {/* Significance prose */}
      <p className="text-sm text-stone-600 leading-relaxed mb-4">
        {prayer.significance}
      </p>

      {/* Hairline Timing Section (no nested bordered boxes) */}
      <div className="pt-3.5 border-t border-[#E4DDD0] space-y-2 mb-4">
        <div className="flex items-baseline justify-between gap-3 text-xs">
          <span className="font-semibold text-stone-800">Timing Window</span>
          <span className="font-mono text-stone-700 text-right">
            {prayer.approxWindow}
          </span>
        </div>
        <p className="text-xs text-stone-600 leading-relaxed">
          {prayer.generalTiming}
        </p>
      </div>

      {/* Sample Liturgical Line */}
      {prayer.samplePrayerLine && (
        <div className="pt-3.5 border-t border-[#E4DDD0] mb-4">
          <p className="font-serif italic text-base text-stone-800 leading-snug">
            “{prayer.samplePrayerLine.translation}”
          </p>
          {prayer.samplePrayerLine.transliteration && (
            <p className="text-xs text-stone-500 mt-1">
              {prayer.samplePrayerLine.transliteration}
            </p>
          )}
        </div>
      )}

      {/* Expandable Deeper Notes */}
      {isExpanded && (
        <div className="pt-3.5 border-t border-[#E4DDD0] space-y-3 mb-4 text-xs text-stone-600">
          {prayer.postureAndPractice && (
            <div>
              <span className="font-semibold text-stone-800">
                Posture &amp; Practice:{' '}
              </span>
              <span>{prayer.postureAndPractice}</span>
            </div>
          )}

          {prayer.rakatsDescription && (
            <div>
              <span className="font-semibold text-stone-800">Structure: </span>
              <span>{prayer.rakatsDescription}</span>
            </div>
          )}

          {prayer.sharedAbrahamicEcho && (
            <div>
              <span className="font-semibold text-stone-800">
                Abrahamic Echo:{' '}
              </span>
              <span>{prayer.sharedAbrahamicEcho}</span>
            </div>
          )}

          {prayer.keyReference && (
            <blockquote className="pt-2 border-t border-stone-200/70 italic text-stone-700">
              “{prayer.keyReference.text}”
              <cite className="block not-italic font-semibold text-stone-500 mt-1">
                — {prayer.keyReference.source}
              </cite>
            </blockquote>
          )}
        </div>
      )}

      {/* Card Footer Actions */}
      <div className="mt-auto pt-3.5 border-t border-[#E4DDD0] flex items-center justify-between gap-2">
        <button
          type="button"
          id={`expand-details-${prayer.id}`}
          onClick={() => setIsExpanded(!isExpanded)}
          className="inline-flex items-center gap-1 text-xs font-medium text-stone-600 hover:text-stone-900 py-1 transition-colors"
        >
          {isExpanded ? (
            <>
              <ChevronUp className="w-3.5 h-3.5" />
              <span>Less detail</span>
            </>
          ) : (
            <>
              <ChevronDown className="w-3.5 h-3.5" />
              <span>Posture &amp; scripture</span>
            </>
          )}
        </button>

        <div className="flex items-center gap-2">
          <button
            type="button"
            id={`view-details-${prayer.id}`}
            onClick={() => onOpenDetails(prayer)}
            className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-md text-xs font-medium text-stone-700 hover:text-stone-900 hover:bg-stone-100 transition-colors"
          >
            <Info className="w-3.5 h-3.5" />
            <span>Full Guide</span>
          </button>

          <button
            type="button"
            id={`copy-json-${prayer.id}`}
            onClick={copyJsonSnippet}
            className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-md text-xs font-medium text-stone-600 hover:text-stone-900 hover:bg-stone-100 transition-colors"
            title="Copy structured JSON entry"
          >
            {isCopied ? (
              <>
                <Check className="w-3.5 h-3.5 text-emerald-700" />
                <span className="text-emerald-800">Copied</span>
              </>
            ) : (
              <>
                <Copy className="w-3.5 h-3.5" />
                <span>JSON</span>
              </>
            )}
          </button>
        </div>
      </div>
    </article>
  );
}
