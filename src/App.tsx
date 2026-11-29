/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect, useMemo } from 'react';
import { islamicPrayersData } from './data/islamicPrayers';
import { christianHoursData } from './data/christianHours';
import { PrayerDataset, PrayerItem } from './types';
import { Header } from './components/Header';
import { TimelineBar } from './components/TimelineBar';
import { PrayerCard } from './components/PrayerCard';
import { JsonModal } from './components/JsonModal';
import { PrayerDetailsModal } from './components/PrayerDetailsModal';
import { 
  Search, 
  Sparkles, 
  Code2, 
  Download, 
  SlidersHorizontal, 
  X, 
  CheckCircle2, 
  Sun,
  BookOpen
} from 'lucide-react';

export default function App() {
  const [selectedTradition, setSelectedTradition] = useState<'islamic' | 'christian' | 'custom'>('islamic');
  const [dataset, setDataset] = useState<PrayerDataset>(islamicPrayersData);
  const [activeView, setActiveView] = useState<'all' | 'obligatory' | 'voluntary' | 'compare'>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedPeriod, setSelectedPeriod] = useState<string>('all');
  const [isJsonModalOpen, setIsJsonModalOpen] = useState(false);
  const [selectedPrayerForDetails, setSelectedPrayerForDetails] = useState<{
    prayer: PrayerItem;
    category: 'obligatory' | 'voluntary';
  } | null>(null);

  // Daily completed tracker persisted in localStorage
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
      localStorage.setItem('completed_prayers_v1', JSON.stringify(completedPrayers));
    } catch {
      // Ignore localStorage errors
    }
  }, [completedPrayers]);

  const toggleCompletedPrayer = (id: string) => {
    setCompletedPrayers(prev => 
      prev.includes(id) ? prev.filter(item => item !== id) : [...prev, id]
    );
  };

  const handleSelectTradition = (tradition: 'islamic' | 'christian') => {
    setSelectedTradition(tradition);
    if (tradition === 'islamic') {
      setDataset(islamicPrayersData);
    } else {
      setDataset(christianHoursData);
    }
  };

  const handleUpdateDataset = (newDataset: PrayerDataset) => {
    setDataset(newDataset);
    setSelectedTradition('custom');
    setIsJsonModalOpen(false);
  };

  const handleResetDefault = () => {
    setDataset(islamicPrayersData);
    setSelectedTradition('islamic');
    setIsJsonModalOpen(false);
  };

  // Filter prayers according to search and time period
  const filterPrayers = (prayers: PrayerItem[]) => {
    return prayers.filter(prayer => {
      const matchesSearch = 
        prayer.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        prayer.meaning.toLowerCase().includes(searchQuery.toLowerCase()) ||
        prayer.generalTiming.toLowerCase().includes(searchQuery.toLowerCase()) ||
        (prayer.nativeName && prayer.nativeName.toLowerCase().includes(searchQuery.toLowerCase())) ||
        (prayer.etymology && prayer.etymology.toLowerCase().includes(searchQuery.toLowerCase())) ||
        prayer.significance.toLowerCase().includes(searchQuery.toLowerCase());

      const matchesPeriod = 
        selectedPeriod === 'all' || prayer.timingPeriod === selectedPeriod;

      return matchesSearch && matchesPeriod;
    });
  };

  const filteredObligatory = useMemo(
    () => filterPrayers(dataset.lists.obligatory.prayers),
    [dataset.lists.obligatory.prayers, searchQuery, selectedPeriod]
  );

  const filteredVoluntary = useMemo(
    () => filterPrayers(dataset.lists.voluntary.prayers),
    [dataset.lists.voluntary.prayers, searchQuery, selectedPeriod]
  );

  const totalPrayersCount = dataset.lists.obligatory.prayers.length + dataset.lists.voluntary.prayers.length;
  const completedCount = completedPrayers.filter(id => 
    [...dataset.lists.obligatory.prayers, ...dataset.lists.voluntary.prayers].some(p => p.id === id)
  ).length;

  const periods = [
    { id: 'all', label: 'All Times' },
    { id: 'dawn', label: 'Dawn' },
    { id: 'morning', label: 'Morning' },
    { id: 'noon', label: 'Noon' },
    { id: 'afternoon', label: 'Afternoon' },
    { id: 'sunset', label: 'Sunset' },
    { id: 'night', label: 'Night' },
  ];

  return (
    <div className="min-h-screen bg-stone-100/70 text-stone-900 flex flex-col font-sans selection:bg-amber-200 selection:text-amber-900">
      
      {/* Top Application Header */}
      <Header
        currentDataset={dataset}
        activeView={activeView}
        setActiveView={setActiveView}
        selectedTradition={selectedTradition}
        onSelectTradition={handleSelectTradition}
        onOpenJsonModal={() => setIsJsonModalOpen(true)}
        completedCount={completedCount}
        totalPrayersCount={totalPrayersCount}
      />

      {/* 24-Hour Timeline Bar */}
      <TimelineBar
        obligatoryPrayers={dataset.lists.obligatory.prayers}
        voluntaryPrayers={dataset.lists.voluntary.prayers}
        onSelectPrayer={(prayer) => {
          const isObligatory = dataset.lists.obligatory.prayers.some(p => p.id === prayer.id);
          setSelectedPrayerForDetails({
            prayer,
            category: isObligatory ? 'obligatory' : 'voluntary'
          });
        }}
      />

      {/* Main Content Area */}
      <main className="flex-1 max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-6">
        
        {/* Search & Filter Bar */}
        <div className="mb-6 bg-white p-4 rounded-xl border border-stone-200/80 shadow-xs flex flex-col md:flex-row md:items-center justify-between gap-4">
          
          {/* Search Box */}
          <div className="relative flex-1">
            <Search className="w-4 h-4 text-stone-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              id="prayer-search-input"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search by prayer name, meaning, or timing window..."
              className="w-full pl-9 pr-8 py-2 rounded-lg bg-stone-50 border border-stone-200 text-xs text-stone-900 placeholder:text-stone-400 focus:outline-none focus:ring-2 focus:ring-amber-500 focus:bg-white transition-all"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                className="absolute right-2.5 top-1/2 -translate-y-1/2 text-stone-400 hover:text-stone-700 p-0.5"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            )}
          </div>

          {/* Time of Day Filter Pills */}
          <div className="flex items-center gap-1.5 overflow-x-auto pb-1 md:pb-0 scrollbar-none">
            <SlidersHorizontal className="w-3.5 h-3.5 text-stone-400 hidden sm:block mr-1 flex-shrink-0" />
            {periods.map(p => (
              <button
                key={p.id}
                id={`filter-period-${p.id}`}
                onClick={() => setSelectedPeriod(p.id)}
                className={`px-2.5 py-1 text-xs font-medium rounded-md whitespace-nowrap transition-colors ${
                  selectedPeriod === p.id
                    ? 'bg-stone-900 text-white'
                    : 'bg-stone-100 text-stone-600 hover:text-stone-900 hover:bg-stone-200/60'
                }`}
              >
                {p.label}
              </button>
            ))}
          </div>
        </div>

        {/* Dataset Intro Banner */}
        <div className="mb-6 p-4 rounded-xl bg-amber-50/70 border border-amber-200/70 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <span className="font-semibold text-xs text-amber-900 uppercase tracking-wider">
                App Builder Dataset
              </span>
              <span className="text-stone-300">•</span>
              <span className="text-xs text-stone-600">
                {dataset.description}
              </span>
            </div>
            <p className="text-xs text-stone-700">
              Each prayer entry contains standardized properties: <span className="font-mono text-amber-950 font-semibold">name</span>, <span className="font-mono text-amber-950 font-semibold">meaning</span>, and <span className="font-mono text-amber-950 font-semibold">generalTiming</span>.
            </p>
          </div>

          <div className="flex items-center gap-2 flex-shrink-0">
            <button
              type="button"
              id="export-raw-json-btn"
              onClick={() => setIsJsonModalOpen(true)}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white border border-amber-300 hover:border-amber-400 text-amber-950 text-xs font-medium shadow-xs transition-colors"
            >
              <Code2 className="w-3.5 h-3.5 text-amber-700" />
              <span>Inspect Raw JSON</span>
            </button>
          </div>
        </div>

        {/* SIDE-BY-SIDE COMPARISON VIEW */}
        {activeView === 'compare' ? (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            
            {/* Column 1: Obligatory Prayers */}
            <section className="space-y-4">
              <div className="p-4 rounded-xl bg-amber-800 text-white flex items-center justify-between shadow-xs">
                <div>
                  <div className="flex items-center gap-2">
                    <h2 className="text-base font-bold tracking-tight">
                      {dataset.lists.obligatory.title}
                    </h2>
                    {dataset.lists.obligatory.nativeTitle && (
                      <span className="text-xs font-serif text-amber-200" dir="rtl">
                        {dataset.lists.obligatory.nativeTitle}
                      </span>
                    )}
                  </div>
                  <p className="text-xs text-amber-100 mt-0.5">
                    {dataset.lists.obligatory.subtitle} ({filteredObligatory.length} prayers)
                  </p>
                </div>
                <span className="px-2.5 py-0.5 rounded-full text-xs font-semibold bg-amber-900/60 text-amber-100 border border-amber-700">
                  {dataset.lists.obligatory.badge}
                </span>
              </div>

              <div className="space-y-4">
                {filteredObligatory.map(prayer => (
                  <PrayerCard
                    key={prayer.id}
                    prayer={prayer}
                    categoryType="obligatory"
                    isCompleted={completedPrayers.includes(prayer.id)}
                    onToggleCompleted={toggleCompletedPrayer}
                    onOpenDetails={(p) => setSelectedPrayerForDetails({ prayer: p, category: 'obligatory' })}
                  />
                ))}
                {filteredObligatory.length === 0 && (
                  <div className="p-8 rounded-xl bg-white border border-dashed border-stone-300 text-center text-xs text-stone-500">
                    No obligatory prayers match the active filters.
                  </div>
                )}
              </div>
            </section>

            {/* Column 2: Voluntary Prayers */}
            <section className="space-y-4">
              <div className="p-4 rounded-xl bg-teal-800 text-white flex items-center justify-between shadow-xs">
                <div>
                  <div className="flex items-center gap-2">
                    <h2 className="text-base font-bold tracking-tight">
                      {dataset.lists.voluntary.title}
                    </h2>
                    {dataset.lists.voluntary.nativeTitle && (
                      <span className="text-xs font-serif text-teal-200" dir="rtl">
                        {dataset.lists.voluntary.nativeTitle}
                      </span>
                    )}
                  </div>
                  <p className="text-xs text-teal-100 mt-0.5">
                    {dataset.lists.voluntary.subtitle} ({filteredVoluntary.length} prayers)
                  </p>
                </div>
                <span className="px-2.5 py-0.5 rounded-full text-xs font-semibold bg-teal-900/60 text-teal-100 border border-teal-700">
                  {dataset.lists.voluntary.badge}
                </span>
              </div>

              <div className="space-y-4">
                {filteredVoluntary.map(prayer => (
                  <PrayerCard
                    key={prayer.id}
                    prayer={prayer}
                    categoryType="voluntary"
                    isCompleted={completedPrayers.includes(prayer.id)}
                    onToggleCompleted={toggleCompletedPrayer}
                    onOpenDetails={(p) => setSelectedPrayerForDetails({ prayer: p, category: 'voluntary' })}
                  />
                ))}
                {filteredVoluntary.length === 0 && (
                  <div className="p-8 rounded-xl bg-white border border-dashed border-stone-300 text-center text-xs text-stone-500">
                    No voluntary prayers match the active filters.
                  </div>
                )}
              </div>
            </section>
          </div>
        ) : (
          /* STANDARD GRID VIEW */
          <div className="space-y-8">
            
            {/* Obligatory Section (if activeView is 'all' or 'obligatory') */}
            {(activeView === 'all' || activeView === 'obligatory') && (
              <section>
                <div className="flex items-center justify-between gap-3 mb-4 pb-2 border-b border-stone-200">
                  <div className="flex items-center gap-2.5">
                    <div className="w-3 h-3 rounded-full bg-amber-600"></div>
                    <h2 className="text-lg font-bold text-stone-900">
                      {dataset.lists.obligatory.title}
                    </h2>
                    {dataset.lists.obligatory.nativeTitle && (
                      <span className="text-sm font-serif text-stone-500" dir="rtl">
                        {dataset.lists.obligatory.nativeTitle}
                      </span>
                    )}
                    <span className="px-2 py-0.5 rounded-full text-xs font-medium bg-amber-100 text-amber-900 border border-amber-200">
                      {filteredObligatory.length}
                    </span>
                  </div>
                  <p className="text-xs text-stone-500 hidden sm:block">
                    {dataset.lists.obligatory.subtitle}
                  </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                  {filteredObligatory.map(prayer => (
                    <PrayerCard
                      key={prayer.id}
                      prayer={prayer}
                      categoryType="obligatory"
                      isCompleted={completedPrayers.includes(prayer.id)}
                      onToggleCompleted={toggleCompletedPrayer}
                      onOpenDetails={(p) => setSelectedPrayerForDetails({ prayer: p, category: 'obligatory' })}
                    />
                  ))}
                </div>

                {filteredObligatory.length === 0 && (
                  <div className="p-8 rounded-xl bg-white border border-stone-200 text-center text-xs text-stone-500">
                    No obligatory prayers found matching your criteria.
                  </div>
                )}
              </section>
            )}

            {/* Voluntary Section (if activeView is 'all' or 'voluntary') */}
            {(activeView === 'all' || activeView === 'voluntary') && (
              <section>
                <div className="flex items-center justify-between gap-3 mb-4 pb-2 border-b border-stone-200">
                  <div className="flex items-center gap-2.5">
                    <div className="w-3 h-3 rounded-full bg-teal-600"></div>
                    <h2 className="text-lg font-bold text-stone-900">
                      {dataset.lists.voluntary.title}
                    </h2>
                    {dataset.lists.voluntary.nativeTitle && (
                      <span className="text-sm font-serif text-stone-500" dir="rtl">
                        {dataset.lists.voluntary.nativeTitle}
                      </span>
                    )}
                    <span className="px-2 py-0.5 rounded-full text-xs font-medium bg-teal-100 text-teal-900 border border-teal-200">
                      {filteredVoluntary.length}
                    </span>
                  </div>
                  <p className="text-xs text-stone-500 hidden sm:block">
                    {dataset.lists.voluntary.subtitle}
                  </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                  {filteredVoluntary.map(prayer => (
                    <PrayerCard
                      key={prayer.id}
                      prayer={prayer}
                      categoryType="voluntary"
                      isCompleted={completedPrayers.includes(prayer.id)}
                      onToggleCompleted={toggleCompletedPrayer}
                      onOpenDetails={(p) => setSelectedPrayerForDetails({ prayer: p, category: 'voluntary' })}
                    />
                  ))}
                </div>

                {filteredVoluntary.length === 0 && (
                  <div className="p-8 rounded-xl bg-white border border-stone-200 text-center text-xs text-stone-500">
                    No voluntary prayers found matching your criteria.
                  </div>
                )}
              </section>
            )}
          </div>
        )}

      </main>

      {/* App Builder Quick Footer */}
      <footer className="border-t border-stone-200 bg-white py-6 px-4 sm:px-6 lg:px-8 mt-12">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-stone-500">
          <div className="flex items-center gap-2">
            <span className="font-semibold text-stone-800">Prayer Lists & Timing Guide</span>
            <span>•</span>
            <span>Structured for modern app builders</span>
          </div>

          <div className="flex items-center gap-4">
            <button
              type="button"
              onClick={() => setIsJsonModalOpen(true)}
              className="hover:text-stone-900 inline-flex items-center gap-1 font-medium"
            >
              <Code2 className="w-3.5 h-3.5" />
              <span>Get JSON Schema & Export</span>
            </button>
            <span>•</span>
            <span>Local persistence enabled</span>
          </div>
        </div>
      </footer>

      {/* JSON Viewer & Drop Modal */}
      <JsonModal
        isOpen={isJsonModalOpen}
        onClose={() => setIsJsonModalOpen(false)}
        dataset={dataset}
        onUpdateDataset={handleUpdateDataset}
        onResetDefault={handleResetDefault}
      />

      {/* Deep Dive Details Modal */}
      <PrayerDetailsModal
        prayer={selectedPrayerForDetails?.prayer || null}
        categoryType={selectedPrayerForDetails?.category || 'obligatory'}
        onClose={() => setSelectedPrayerForDetails(null)}
      />
    </div>
  );
}
