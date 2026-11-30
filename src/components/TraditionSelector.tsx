import { AbrahamicTraditionId } from '../types';
import { traditionOverviews } from '../data/abrahamicOverview';
import { ArrowRight } from 'lucide-react';

export type SelectedTraditionFilter = 'all' | AbrahamicTraditionId | 'custom';

interface TraditionSelectorProps {
  selectedTradition: SelectedTraditionFilter;
  onSelectTradition: (tradition: 'all' | AbrahamicTraditionId) => void;
}

export function TraditionSelector({
  selectedTradition,
  onSelectTradition,
}: TraditionSelectorProps) {
  return (
    <section
      id="traditions"
      className="border-b border-[#E4DDD0] bg-[#FCFBF8]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8 pb-5 border-b border-[#E4DDD0]">
          <div>
            <p className="text-xs uppercase tracking-[0.16em] text-stone-500 font-medium mb-1.5">
              01 / Three Branches of One Covenant
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-stone-900 tracking-tight text-balance">
              Select an Abrahamic Tradition
            </h2>
          </div>

          <div className="flex items-center gap-1 p-1 bg-[#EFECE4] rounded-lg self-start md:self-auto">
            <button
              type="button"
              id="tradition-tab-all"
              onClick={() => onSelectTradition('all')}
              className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 ${
                selectedTradition === 'all'
                  ? 'bg-white text-stone-900 shadow-xs'
                  : 'text-stone-600 hover:text-stone-900'
              }`}
            >
              All Three Faiths
            </button>
            <button
              type="button"
              id="tradition-tab-judaism"
              onClick={() => onSelectTradition('judaism')}
              className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 ${
                selectedTradition === 'judaism'
                  ? 'bg-white text-stone-900 shadow-xs'
                  : 'text-stone-600 hover:text-stone-900'
              }`}
            >
              Judaism
            </button>
            <button
              type="button"
              id="tradition-tab-christianity"
              onClick={() => onSelectTradition('christianity')}
              className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 ${
                selectedTradition === 'christianity'
                  ? 'bg-white text-stone-900 shadow-xs'
                  : 'text-stone-600 hover:text-stone-900'
              }`}
            >
              Christianity
            </button>
            <button
              type="button"
              id="tradition-tab-islam"
              onClick={() => onSelectTradition('islam')}
              className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 ${
                selectedTradition === 'islam'
                  ? 'bg-white text-stone-900 shadow-xs'
                  : 'text-stone-600 hover:text-stone-900'
              }`}
            >
              Islam
            </button>
          </div>
        </div>

        {/* 3 Tradition Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {traditionOverviews.map((item) => {
            const isSelected = selectedTradition === item.id;
            return (
              <div
                key={item.id}
                className={`rounded-xl border p-6 flex flex-col justify-between transition-colors ${
                  isSelected
                    ? 'bg-white border-amber-800/70'
                    : 'bg-white/75 border-[#E4DDD0] hover:border-stone-400'
                }`}
              >
                <div>
                  <div className="flex items-baseline justify-between gap-2 mb-1">
                    <h3 className={`font-serif text-2xl font-semibold ${item.accentColorClass}`}>
                      {item.name}
                    </h3>
                    <span className="text-xs text-stone-500">
                      {item.sacredDirection}
                    </span>
                  </div>

                  <p className="text-xs text-stone-500 font-serif italic mb-4">
                    {item.nativeLabel}
                  </p>

                  <p className="text-sm text-stone-700 leading-relaxed mb-4">
                    {item.summary}
                  </p>
                </div>

                <div className="pt-4 border-t border-[#E4DDD0] space-y-3">
                  <div className="text-xs text-stone-600 leading-relaxed">
                    <span className="font-semibold text-stone-800">Vocabulary: </span>
                    {item.coreTerms}
                  </div>
                  <p className="text-xs text-stone-600 italic leading-relaxed">
                    {item.patriarchalLink}
                  </p>

                  <div className="pt-1">
                    <button
                      type="button"
                      id={`focus-tradition-${item.id}`}
                      onClick={() =>
                        onSelectTradition(isSelected ? 'all' : item.id)
                      }
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-amber-900 hover:text-amber-700 transition-colors"
                    >
                      <span>
                        {isSelected
                          ? 'Showing this tradition · Show all three'
                          : `Focus on ${item.name} prayers`}
                      </span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
