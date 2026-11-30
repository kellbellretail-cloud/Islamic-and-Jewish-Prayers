/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect, useMemo } from 'react';
import { jewishPrayersData } from './data/jewishPrayers';
import { christianHoursData } from './data/christianHours';
import { islamicPrayersData } from './data/islamicPrayers';
import {
  buildUnifiedAbrahamicDataset,
  worshipModes,
} from './data/abrahamicOverview';
import {
  AbrahamicTraditionId,
  PrayerDataset,
  PrayerItem,
  WorshipModeId,
} from './types';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import {
  TraditionSelector,
  SelectedTraditionFilter,
} from './components/TraditionSelector';
import { WorshipModesSection } from './components/WorshipModesSection';
import { TimelineBar } from './components/TimelineBar';
import { PrayerCard } from './components/PrayerCard';
import { SharedRootsTable } from './components/SharedRootsTable';
import { JsonModal } from './components/JsonModal';
import { PrayerDetailsModal } from './components/PrayerDetailsModal';
import { Search, X, Code2 } from 'lucide-react';

export default function App() {
  const unifiedDataset = useMemo(() => buildUnifiedAbrahamicDataset(), []);

  const [selectedTradition, setSelectedTradition] =
    useState<SelectedTraditionFilter>('all');
  const [customDataset, setCustomDataset] = useState<PrayerDataset | null>(
    null
  );
  const [selectedWorshipMode, setSelectedWorshipMode] = useState<
    WorshipModeId | 'all'
  >('all');
  const [activeView, setActiveView] = useState<
    'all' | 'obligatory' | 'voluntary' | 'compare'
  >('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedPeriod, setSelectedPeriod] = useState<string>('all');
  const [isJsonModalOpen, setIsJsonModalOpen] = useState(false);
  const [selectedPrayerForDetails, setSelectedPrayerForDetails] = useState<{
    prayer: PrayerItem;
    category: 'obligatory' | 'voluntary';
  } | null>(null);

  const [completedPrayers, setCompletedPrayers] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem('completed_prayers_v1');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(
        'completed_prayers_v1',
        JSON.stringify(completedPrayers)
      );
    } catch {
      // Ignore storage errors
    }
  }, [completedPrayers]);

  const toggleCompletedPrayer = (id: string) => {
    setCompletedPrayers((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const activeDataset: PrayerDataset = useMemo(() => {
    if (selectedTradition === 'custom' && customDataset) return customDataset;
    if (selectedTradition === 'judaism') return jewishPrayersData;
    if (selectedTradition === 'christianity') return christianHoursData;
    if (selectedTradition === 'islam') return islamicPrayersData;
    return unifiedDataset;
  }, [selectedTradition, customDataset, unifiedDataset]);

  const handleSelectTradition = (tradition: 'all' | AbrahamicTraditionId) => {
    setSelectedTradition(tradition);
  };

  const handleUpdateDataset = (newDataset: PrayerDataset) => {
    setCustomDataset(newDataset);
    setSelectedTradition('custom');
    setIsJsonModalOpen(false);
  };

  const handleResetDefault = () => {
    setCustomDataset(null);
    setSelectedTradition('all');
    setSelectedWorshipMode('all');
    setSelectedPeriod('all');
    setSearchQuery('');
    setIsJsonModalOpen(false);
  };

  const filterPrayers = (prayers: PrayerItem[]) => {
    const q = searchQuery.trim().toLowerCase();
    return prayers.filter((prayer) => {
      const matchesSearch =
        !q ||
        prayer.name.toLowerCase().includes(q) ||
        prayer.meaning.toLowerCase().includes(q) ||
        prayer.generalTiming.toLowerCase().includes(q) ||
        prayer.significance.toLowerCase().includes(q) ||
        (prayer.nativeName && prayer.nativeName.toLowerCase().includes(q)) ||
        (prayer.etymology && prayer.etymology.toLowerCase().includes(q)) ||
        (prayer.postureAndPractice &&
          prayer.postureAndPractice.toLowerCase().includes(q)) ||
        (prayer.sharedAbrahamicEcho &&
          prayer.sharedAbrahamicEcho.toLowerCase().includes(q));

      const matchesPeriod =
        selectedPeriod === 'all' || prayer.timingPeriod === selectedPeriod;

      const matchesMode =
        selectedWorshipMode === 'all' ||
        prayer.worshipMode === selectedWorshipMode;

      return matchesSearch && matchesPeriod && matchesMode;
    });
  };

  const filteredObligatory = useMemo(
    () => filterPrayers(activeDataset.lists.obligatory.prayers),
    [
      activeDataset.lists.obligatory.prayers,
      searchQuery,
      selectedPeriod,
      selectedWorshipMode,
    ]
  );

  const filteredVoluntary = useMemo(
    () => filterPrayers(activeDataset.lists.voluntary.prayers),
    [
      activeDataset.lists.voluntary.prayers,
      searchQuery,
      selectedPeriod,
      selectedWorshipMode,
    ]
  );

  const allActivePrayers = useMemo(
    () => [
      ...activeDataset.lists.obligatory.prayers,
      ...activeDataset.lists.voluntary.prayers,
    ],
    [activeDataset]
  );

  const totalPrayersCount = allActivePrayers.length;
  const completedCount = completedPrayers.filter((id) =>
    allActivePrayers.some((p) => p.id === id)
  ).length;

  const periods = [
    { id: 'all', label: 'All Hours' },
    { id: 'dawn', label: 'Dawn' },
    { id: 'morning', label: 'Morning' },
    { id: 'noon', label: 'Midday' },
    { id: 'afternoon', label: 'Afternoon' },
    { id: 'sunset', label: 'Sunset' },
    { id: 'night', label: 'Night' },
    { id: 'anytime', label: 'Any Hour' },
  ];

  const activeModeLabel =
    selectedWorshipMode === 'all'
      ? null
      : worshipModes.find((m) => m.id === selectedWorshipMode)?.title;

  return (
    <div className="min-h-screen bg-[#F8F5EF] text-stone-900 flex flex-col font-sans selection:bg-amber-200 selection:text-stone-900">
      <Header onOpenJsonModal={() => setIsJsonModalOpen(true)} />

      <HeroSection
        completedCount={completedCount}
        totalPrayersCount={totalPrayersCount}
      />

      <TraditionSelector
        selectedTradition={selectedTradition}
        onSelectTradition={handleSelectTradition}
      />

      <WorshipModesSection
        selectedWorshipMode={selectedWorshipMode}
        onSelectWorshipMode={(mode) => {
          setSelectedWorshipMode(mode);
        }}
      />

      {/* Section 03: Daily Directory & Celestial Sequence */}
      <main
        id="prayer-directory"
        className="flex-1 max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-12 lg:py-16"
      >
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8 pb-5 border-b border-[#E4DDD0]">
          <div>
            <p className="text-xs uppercase tracking-[0.16em] text-stone-500 font-medium mb-1.5">
              03 / Liturgical &amp; Devotional Directory
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-stone-900 tracking-tight text-balance">
              {activeDataset.title}
            </h2>
            <p className="mt-2 text-sm text-stone-600 max-w-2xl leading-relaxed">
              {activeDataset.description}
            </p>
          </div>

          <div className="flex items-center gap-1 p-1 bg-[#EFECE4] rounded-lg self-start md:self-auto">
            <button
              type="button"
              id="tab-all-prayers"
              onClick={() => setActiveView('all')}
              className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 ${
                activeView === 'all'
                  ? 'bg-white text-stone-900 shadow-xs'
                  : 'text-stone-600 hover:text-stone-900'
              }`}
            >
              All ({filteredObligatory.length + filteredVoluntary.length})
            </button>
            <button
              type="button"
              id="tab-obligatory"
              onClick={() => setActiveView('obligatory')}
              className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 ${
                activeView === 'obligatory'
                  ? 'bg-white text-stone-900 shadow-xs'
                  : 'text-stone-600 hover:text-stone-900'
              }`}
            >
              Prescribed ({filteredObligatory.length})
            </button>
            <button
              type="button"
              id="tab-voluntary"
              onClick={() => setActiveView('voluntary')}
              className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 ${
                activeView === 'voluntary'
                  ? 'bg-white text-stone-900 shadow-xs'
                  : 'text-stone-600 hover:text-stone-900'
              }`}
            >
              Praise &amp; Devotion ({filteredVoluntary.length})
            </button>
            <button
              type="button"
              id="tab-compare"
              onClick={() => setActiveView('compare')}
              className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 ${
                activeView === 'compare'
                  ? 'bg-white text-stone-900 shadow-xs'
                  : 'text-stone-600 hover:text-stone-900'
              }`}
            >
              Side-by-Side
            </button>
          </div>
        </div>

        {/* Chronological Solar Sequence */}
        <TimelineBar
          obligatoryPrayers={filteredObligatory}
          voluntaryPrayers={filteredVoluntary}
          onSelectPrayer={(prayer) => {
            const isObligatory = activeDataset.lists.obligatory.prayers.some(
              (p) => p.id === prayer.id
            );
            setSelectedPrayerForDetails({
              prayer,
              category: isObligatory ? 'obligatory' : 'voluntary',
            });
          }}
        />

        {/* Search & Solar Hour Filter Toolbar */}
        <div className="mb-8 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div className="relative flex-1 max-w-md">
            <Search className="w-4 h-4 text-stone-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              id="prayer-search-input"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search prayer name, meaning, posture, or scripture..."
              className="w-full pl-9 pr-9 py-2 rounded-lg bg-white border border-[#E4DDD0] text-sm text-stone-900 placeholder:text-stone-400 focus:outline-none focus:ring-2 focus:ring-amber-800/40 focus:border-amber-800 transition-colors"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                className="absolute right-2.5 top-1/2 -translate-y-1/2 text-stone-400 hover:text-stone-700 p-1"
                aria-label="Clear search"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            )}
          </div>

          <div className="flex items-center gap-1 p-1 bg-[#EFECE4] rounded-lg overflow-x-auto">
            {periods.map((p) => (
              <button
                key={p.id}
                type="button"
                id={`filter-period-${p.id}`}
                onClick={() => setSelectedPeriod(p.id)}
                className={`px-2.5 py-1.5 text-xs font-medium rounded-md whitespace-nowrap shrink-0 transition-colors ${
                  selectedPeriod === p.id
                    ? 'bg-white text-stone-900 shadow-xs'
                    : 'text-stone-600 hover:text-stone-900'
                }`}
              >
                {p.label}
              </button>
            ))}
          </div>
        </div>

        {/* Active Cross-Filter Notice */}
        {(activeModeLabel || selectedTradition !== 'all' || selectedPeriod !== 'all' || searchQuery) && (
          <div className="mb-8 pb-4 border-b border-[#E4DDD0] flex flex-wrap items-center justify-between gap-3 text-xs text-stone-600">
            <div className="flex flex-wrap items-center gap-2">
              <span className="font-semibold text-stone-800">Active View:</span>
              <span>
                {selectedTradition === 'all'
                  ? 'All Three Traditions'
                  : selectedTradition === 'custom'
                  ? 'Custom JSON'
                  : activeDataset.tradition}
              </span>
              {activeModeLabel && (
                <>
                  <span aria-hidden="true">·</span>
                  <span className="font-medium text-amber-900">{activeModeLabel}</span>
                </>
              )}
              {selectedPeriod !== 'all' && (
                <>
                  <span aria-hidden="true">·</span>
                  <span className="capitalize">{selectedPeriod} hours</span>
                </>
              )}
              {searchQuery && (
                <>
                  <span aria-hidden="true">·</span>
                  <span>Matching “{searchQuery}”</span>
                </>
              )}
            </div>

            <button
              type="button"
              onClick={handleResetDefault}
              className="text-xs font-medium text-amber-900 hover:underline underline-offset-4"
            >
              Reset all filters
            </button>
          </div>
        )}

        {/* Directory Listing */}
        {activeView === 'compare' ? (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <section className="space-y-4">
              <div className="pb-3 border-b border-[#E4DDD0]">
                <h3 className="font-serif text-2xl font-semibold text-stone-900">
                  {activeDataset.lists.obligatory.title}
                </h3>
                <p className="text-xs text-stone-500 mt-1">
                  {activeDataset.lists.obligatory.subtitle} · {filteredObligatory.length} entries
                </p>
              </div>
              <div className="space-y-4">
                {filteredObligatory.map((prayer) => (
                  <PrayerCard
                    key={prayer.id}
                    prayer={prayer}
                    categoryType="obligatory"
                    isCompleted={completedPrayers.includes(prayer.id)}
                    onToggleCompleted={toggleCompletedPrayer}
                    onOpenDetails={(p) =>
                      setSelectedPrayerForDetails({
                        prayer: p,
                        category: 'obligatory',
                      })
                    }
                  />
                ))}
                {filteredObligatory.length === 0 && (
                  <p className="py-10 text-center text-sm text-stone-500 border border-dashed border-stone-300 rounded-xl bg-white/50">
                    No prescribed prayers match your active filters.
                  </p>
                )}
              </div>
            </section>

            <section className="space-y-4">
              <div className="pb-3 border-b border-[#E4DDD0]">
                <h3 className="font-serif text-2xl font-semibold text-stone-900">
                  {activeDataset.lists.voluntary.title}
                </h3>
                <p className="text-xs text-stone-500 mt-1">
                  {activeDataset.lists.voluntary.subtitle} · {filteredVoluntary.length} entries
                </p>
              </div>
              <div className="space-y-4">
                {filteredVoluntary.map((prayer) => (
                  <PrayerCard
                    key={prayer.id}
                    prayer={prayer}
                    categoryType="voluntary"
                    isCompleted={completedPrayers.includes(prayer.id)}
                    onToggleCompleted={toggleCompletedPrayer}
                    onOpenDetails={(p) =>
                      setSelectedPrayerForDetails({
                        prayer: p,
                        category: 'voluntary',
                      })
                    }
                  />
                ))}
                {filteredVoluntary.length === 0 && (
                  <p className="py-10 text-center text-sm text-stone-500 border border-dashed border-stone-300 rounded-xl bg-white/50">
                    No praise or devotional entries match your active filters.
                  </p>
                )}
              </div>
            </section>
          </div>
        ) : (
          <div className="space-y-12">
            {(activeView === 'all' || activeView === 'obligatory') && (
              <section>
                <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-2 mb-6 pb-3 border-b border-[#E4DDD0]">
                  <div className="flex items-baseline gap-3 flex-wrap">
                    <h3 className="font-serif text-2xl sm:text-3xl font-semibold text-stone-900">
                      {activeDataset.lists.obligatory.title}
                    </h3>
                    <span className="text-xs font-mono text-stone-500">
                      ({filteredObligatory.length})
                    </span>
                  </div>
                  <p className="text-xs text-stone-500">
                    {activeDataset.lists.obligatory.subtitle}
                  </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {filteredObligatory.map((prayer) => (
                    <PrayerCard
                      key={prayer.id}
                      prayer={prayer}
                      categoryType="obligatory"
                      isCompleted={completedPrayers.includes(prayer.id)}
                      onToggleCompleted={toggleCompletedPrayer}
                      onOpenDetails={(p) =>
                        setSelectedPrayerForDetails({
                          prayer: p,
                          category: 'obligatory',
                        })
                      }
                    />
                  ))}
                </div>

                {filteredObligatory.length === 0 && (
                  <div className="py-10 rounded-xl bg-white/60 border border-[#E4DDD0] text-center text-sm text-stone-500">
                    No prescribed prayers found matching your active filters.
                  </div>
                )}
              </section>
            )}

            {(activeView === 'all' || activeView === 'voluntary') && (
              <section>
                <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-2 mb-6 pb-3 border-b border-[#E4DDD0]">
                  <div className="flex items-baseline gap-3 flex-wrap">
                    <h3 className="font-serif text-2xl sm:text-3xl font-semibold text-stone-900">
                      {activeDataset.lists.voluntary.title}
                    </h3>
                    <span className="text-xs font-mono text-stone-500">
                      ({filteredVoluntary.length})
                    </span>
                  </div>
                  <p className="text-xs text-stone-500">
                    {activeDataset.lists.voluntary.subtitle}
                  </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {filteredVoluntary.map((prayer) => (
                    <PrayerCard
                      key={prayer.id}
                      prayer={prayer}
                      categoryType="voluntary"
                      isCompleted={completedPrayers.includes(prayer.id)}
                      onToggleCompleted={toggleCompletedPrayer}
                      onOpenDetails={(p) =>
                        setSelectedPrayerForDetails({
                          prayer: p,
                          category: 'voluntary',
                        })
                      }
                    />
                  ))}
                </div>

                {filteredVoluntary.length === 0 && (
                  <div className="py-10 rounded-xl bg-white/60 border border-[#E4DDD0] text-center text-sm text-stone-500">
                    No praise or devotional practices found matching your active filters.
                  </div>
                )}
              </section>
            )}
          </div>
        )}
      </main>

      <SharedRootsTable />

      {/* Quiet Editorial Footer */}
      <footer className="border-t border-[#E4DDD0] bg-[#F8F5EF] py-8 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-stone-500">
          <div>
            <span className="font-serif text-sm font-semibold text-stone-800">
              Abrahamic Prayer Guide
            </span>
            <span className="mx-2" aria-hidden="true">·</span>
            <span>Judaism, Christianity &amp; Islam</span>
          </div>

          <div className="flex items-center gap-5">
            <a href="#traditions" className="hover:text-stone-900 transition-colors">
              Traditions
            </a>
            <a href="#ways-of-worship" className="hover:text-stone-900 transition-colors">
              Ways of Worship
            </a>
            <button
              type="button"
              onClick={() => setIsJsonModalOpen(true)}
              className="inline-flex items-center gap-1.5 hover:text-stone-900 font-medium transition-colors"
            >
              <Code2 className="w-3.5 h-3.5" />
              <span>Export / Import JSON</span>
            </button>
          </div>
        </div>
      </footer>

      <JsonModal
        isOpen={isJsonModalOpen}
        onClose={() => setIsJsonModalOpen(false)}
        dataset={activeDataset}
        onUpdateDataset={handleUpdateDataset}
        onResetDefault={handleResetDefault}
      />

      <PrayerDetailsModal
        prayer={selectedPrayerForDetails?.prayer || null}
        categoryType={selectedPrayerForDetails?.category || 'obligatory'}
        onClose={() => setSelectedPrayerForDetails(null)}
      />
    </div>
  );
}
