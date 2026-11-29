import { PrayerItem } from '../types';
import { 
  X, 
  Clock, 
  Sun, 
  BookOpen, 
  Sparkles, 
  Copy, 
  Check, 
  Compass,
  Layers
} from 'lucide-react';
import { useState } from 'react';

interface PrayerDetailsModalProps {
  prayer: PrayerItem | null;
  categoryType: 'obligatory' | 'voluntary';
  onClose: () => void;
}

export function PrayerDetailsModal({
  prayer,
  categoryType,
  onClose
}: PrayerDetailsModalProps) {
  const [copied, setCopied] = useState(false);

  if (!prayer) return null;

  const isObligatory = categoryType === 'obligatory';

  const copyJson = () => {
    navigator.clipboard.writeText(JSON.stringify(prayer, null, 2));
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-stone-900/60 backdrop-blur-xs">
      <div 
        className="bg-white w-full max-w-2xl rounded-2xl shadow-2xl border border-stone-200 overflow-hidden flex flex-col max-h-[90vh]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header with gradient banner */}
        <div className={`p-6 border-b border-stone-200 relative ${
          isObligatory ? 'bg-amber-50/60' : 'bg-teal-50/60'
        }`}>
          <button
            type="button"
            id="close-prayer-details-btn"
            onClick={onClose}
            className="absolute top-4 right-4 p-1.5 rounded-lg text-stone-500 hover:text-stone-800 hover:bg-stone-200/60 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>

          <div className="flex items-center gap-2 mb-2">
            <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold ${
              isObligatory 
                ? 'bg-amber-100 text-amber-900 border border-amber-200' 
                : 'bg-teal-100 text-teal-900 border border-teal-200'
            }`}>
              {isObligatory ? 'Obligatory Daily Prayer' : 'Voluntary / Recommended Sunnah'}
            </span>
            <span className="text-xs text-stone-500">•</span>
            <span className="text-xs capitalize font-medium text-stone-600 flex items-center gap-1">
              <Sun className="w-3.5 h-3.5 text-amber-600" />
              {prayer.timingPeriod} period
            </span>
          </div>

          <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-2">
            <h2 className="text-2xl font-bold text-stone-900 font-sans tracking-tight">
              {prayer.name}
            </h2>
            {prayer.nativeName && (
              <span className="text-xl font-serif text-stone-700 font-semibold" dir="rtl">
                {prayer.nativeName}
              </span>
            )}
          </div>

          {/* Meaning highlight */}
          <div className="mt-2 text-sm text-stone-800 font-medium">
            <span className="font-semibold text-amber-900">Meaning: </span>
            <span>"{prayer.meaning}"</span>
          </div>
          {prayer.etymology && (
            <p className="mt-1 text-xs text-stone-600 italic">
              {prayer.etymology}
            </p>
          )}
        </div>

        {/* Modal Body */}
        <div className="p-6 overflow-y-auto space-y-5 text-stone-700">
          
          {/* General Timing card */}
          <div className="p-4 rounded-xl bg-stone-50 border border-stone-200 space-y-2.5">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2 text-xs font-bold text-stone-800 uppercase tracking-wider">
                <Clock className="w-4 h-4 text-amber-700" />
                <span>General Canonical Timing</span>
              </div>
              <span className="px-2 py-0.5 rounded-md bg-white border border-stone-200 text-xs font-mono font-medium text-stone-800">
                {prayer.approxWindow}
              </span>
            </div>
            
            <p className="text-sm text-stone-800 leading-relaxed">
              {prayer.generalTiming}
            </p>

            <div className="pt-2 border-t border-stone-200/70 flex items-center gap-2 text-xs text-stone-600">
              <Compass className="w-3.5 h-3.5 text-stone-400" />
              <span className="font-semibold">Solar Position:</span>
              <span>{prayer.solarPosition}</span>
            </div>
          </div>

          {/* Rakats / Liturgical units */}
          {prayer.rakatsDescription && (
            <div className="p-4 rounded-xl bg-stone-50 border border-stone-200">
              <div className="flex items-center gap-2 text-xs font-bold text-stone-800 uppercase tracking-wider mb-1.5">
                <Layers className="w-4 h-4 text-stone-600" />
                <span>Prayer Structure & Recitation</span>
              </div>
              <p className="text-sm font-medium text-stone-900">
                {prayer.rakatsDescription}
              </p>
            </div>
          )}

          {/* Significance */}
          <div>
            <h3 className="text-xs font-bold text-stone-800 uppercase tracking-wider mb-1.5 flex items-center gap-1.5">
              <BookOpen className="w-3.5 h-3.5 text-stone-600" />
              <span>Spiritual Purpose & Significance</span>
            </h3>
            <p className="text-sm leading-relaxed text-stone-700">
              {prayer.significance}
            </p>
          </div>

          {/* Virtues */}
          {prayer.virtues && prayer.virtues.length > 0 && (
            <div>
              <h3 className="text-xs font-bold text-stone-800 uppercase tracking-wider mb-2 flex items-center gap-1.5">
                <Sparkles className="w-3.5 h-3.5 text-amber-700" />
                <span>Virtues & Classical Tradition</span>
              </h3>
              <ul className="space-y-2 text-sm text-stone-700">
                {prayer.virtues.map((item, idx) => (
                  <li key={idx} className="flex items-start gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-amber-600 mt-2 flex-shrink-0" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* Key Reference */}
          {prayer.keyReference && (
            <blockquote className="p-4 rounded-xl bg-amber-50/50 border-l-4 border-amber-600 text-sm text-stone-800 italic">
              <p>"{prayer.keyReference.text}"</p>
              <cite className="block mt-2 text-xs text-stone-600 not-italic font-bold">
                — {prayer.keyReference.source}
              </cite>
            </blockquote>
          )}
        </div>

        {/* Modal Footer */}
        <div className="px-6 py-4 border-t border-stone-200 bg-stone-50 flex items-center justify-between">
          <button
            type="button"
            onClick={copyJson}
            className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg text-xs font-medium bg-white hover:bg-stone-100 text-stone-700 border border-stone-300 transition-colors"
          >
            {copied ? (
              <>
                <Check className="w-3.5 h-3.5 text-emerald-600" />
                <span className="text-emerald-700">Copied to Clipboard</span>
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
            className="px-4 py-1.5 rounded-lg text-xs font-semibold bg-stone-900 text-white hover:bg-stone-800 transition-colors"
          >
            Done
          </button>
        </div>
      </div>
    </div>
  );
}
