import { useState } from 'react';
import { PrayerItem } from '../types';
import { X, Copy, Check } from 'lucide-react';

interface PrayerDetailsModalProps {
  prayer: PrayerItem | null;
  categoryType: 'obligatory' | 'voluntary';
  onClose: () => void;
}

const TRADITION_LABEL: Record<string, string> = {
  judaism: 'Judaism',
  christianity: 'Christianity',
  islam: 'Islam',
};

export function PrayerDetailsModal({
  prayer,
  categoryType,
  onClose,
}: PrayerDetailsModalProps) {
  const [copied, setCopied] = useState(false);

  if (!prayer) return null;

  const copyJson = () => {
    navigator.clipboard.writeText(JSON.stringify(prayer, null, 2));
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const traditionLabel = prayer.tradition
    ? TRADITION_LABEL[prayer.tradition]
    : 'Custom Tradition';

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-stone-900/55 backdrop-blur-xs"
      onClick={onClose}
    >
      <div
        className="bg-[#FCFBF8] w-full max-w-2xl rounded-xl border border-[#E4DDD0] shadow-xl overflow-hidden flex flex-col max-h-[90vh]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Modal Header */}
        <div className="px-6 py-5 border-b border-[#E4DDD0] bg-[#F8F5EF] relative">
          <button
            type="button"
            id="close-prayer-details-btn"
            onClick={onClose}
            className="absolute top-4 right-4 p-2 rounded-lg text-stone-500 hover:text-stone-900 hover:bg-stone-200/60 transition-colors"
            aria-label="Close modal"
          >
            <X className="w-5 h-5" />
          </button>

          <p className="text-xs uppercase tracking-[0.14em] text-stone-500 font-medium mb-2 pr-8">
            {traditionLabel} <span aria-hidden="true">·</span>{' '}
            {categoryType === 'obligatory' ? 'Prescribed Hour' : 'Devotional & Praise'}{' '}
            <span aria-hidden="true">·</span> {prayer.timingPeriod}
          </p>

          <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-2 pr-8">
            <h2 className="font-serif text-3xl font-semibold text-stone-900 tracking-tight">
              {prayer.name}
            </h2>
            {prayer.nativeName && (
              <span
                className="font-serif text-xl text-stone-700"
                dir={prayer.tradition === 'christianity' ? 'ltr' : 'rtl'}
              >
                {prayer.nativeName}
              </span>
            )}
          </div>

          <p className="mt-1.5 text-sm font-medium text-amber-900">
            “{prayer.meaning}”
          </p>
          {prayer.etymology && (
            <p className="mt-1 text-xs text-stone-600 italic">
              {prayer.etymology}
            </p>
          )}
        </div>

        {/* Modal Body */}
        <div className="p-6 overflow-y-auto space-y-6 text-stone-700">
          {prayer.samplePrayerLine && (
            <div className="py-4 border-y border-[#E4DDD0] text-center space-y-1.5">
              <p
                className="font-serif text-xl text-stone-900"
                dir={prayer.tradition === 'christianity' ? 'ltr' : 'rtl'}
              >
                {prayer.samplePrayerLine.text}
              </p>
              {prayer.samplePrayerLine.transliteration && (
                <p className="text-xs text-stone-500">
                  {prayer.samplePrayerLine.transliteration}
                </p>
              )}
              <p className="font-serif italic text-base text-stone-700">
                “{prayer.samplePrayerLine.translation}”
              </p>
            </div>
          )}

          {/* Timing & Structure Definition List */}
          <dl className="divide-y divide-[#E4DDD0] border-b border-[#E4DDD0] text-sm">
            <div className="py-3 grid grid-cols-1 sm:grid-cols-3 gap-2">
              <dt className="text-xs font-semibold uppercase tracking-wider text-stone-500">
                Timing Window
              </dt>
              <dd className="sm:col-span-2">
                <div className="font-mono text-xs text-stone-900 font-medium mb-1">
                  {prayer.approxWindow}
                </div>
                <p className="text-sm text-stone-700 leading-relaxed">
                  {prayer.generalTiming}
                </p>
              </dd>
            </div>

            <div className="py-3 grid grid-cols-1 sm:grid-cols-3 gap-2">
              <dt className="text-xs font-semibold uppercase tracking-wider text-stone-500">
                Solar Alignment
              </dt>
              <dd className="sm:col-span-2 text-sm text-stone-700">
                {prayer.solarPosition}
              </dd>
            </div>

            {prayer.rakatsDescription && (
              <div className="py-3 grid grid-cols-1 sm:grid-cols-3 gap-2">
                <dt className="text-xs font-semibold uppercase tracking-wider text-stone-500">
                  Liturgical Shape
                </dt>
                <dd className="sm:col-span-2 text-sm text-stone-800 font-medium">
                  {prayer.rakatsDescription}
                </dd>
              </div>
            )}

            {prayer.postureAndPractice && (
              <div className="py-3 grid grid-cols-1 sm:grid-cols-3 gap-2">
                <dt className="text-xs font-semibold uppercase tracking-wider text-stone-500">
                  Posture &amp; Practice
                </dt>
                <dd className="sm:col-span-2 text-sm text-stone-700 leading-relaxed">
                  {prayer.postureAndPractice}
                </dd>
              </div>
            )}
          </dl>

          {/* Significance */}
          <div>
            <h3 className="text-xs font-semibold uppercase tracking-wider text-stone-500 mb-1.5">
              Spiritual Meaning
            </h3>
            <p className="text-sm leading-relaxed text-stone-700">
              {prayer.significance}
            </p>
          </div>

          {/* Shared Abrahamic Echo */}
          {prayer.sharedAbrahamicEcho && (
            <div>
              <h3 className="text-xs font-semibold uppercase tracking-wider text-stone-500 mb-1.5">
                Shared Abrahamic Resonance
              </h3>
              <p className="text-sm leading-relaxed text-stone-700">
                {prayer.sharedAbrahamicEcho}
              </p>
            </div>
          )}

          {/* Virtues */}
          {prayer.virtues && prayer.virtues.length > 0 && (
            <div>
              <h3 className="text-xs font-semibold uppercase tracking-wider text-stone-500 mb-2">
                Traditional Fruits &amp; Insights
              </h3>
              <ul className="space-y-1.5 text-sm text-stone-700 list-disc pl-5 marker:text-amber-800">
                {prayer.virtues.map((item, idx) => (
                  <li key={idx}>{item}</li>
                ))}
              </ul>
            </div>
          )}

          {/* Key Reference */}
          {prayer.keyReference && (
            <blockquote className="py-4 border-y border-[#E4DDD0] font-serif italic text-lg text-stone-800">
              “{prayer.keyReference.text}”
              <cite className="block mt-2 font-sans text-xs text-stone-500 not-italic font-semibold">
                — {prayer.keyReference.source}
              </cite>
            </blockquote>
          )}
        </div>

        {/* Modal Footer */}
        <div className="px-6 py-4 border-t border-[#E4DDD0] bg-[#F8F5EF] flex items-center justify-between">
          <button
            type="button"
            onClick={copyJson}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-medium bg-white hover:bg-stone-100 text-stone-700 border border-[#E4DDD0] transition-colors"
          >
            {copied ? (
              <>
                <Check className="w-3.5 h-3.5 text-emerald-700" />
                <span className="text-emerald-800">Copied JSON</span>
              </>
            ) : (
              <>
                <Copy className="w-3.5 h-3.5 text-stone-500" />
                <span>Copy JSON Node</span>
              </>
            )}
          </button>

          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 rounded-lg text-xs font-semibold bg-stone-900 text-stone-50 hover:bg-stone-800 transition-colors"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
}
