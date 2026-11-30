export type TimingPeriod = 'dawn' | 'morning' | 'noon' | 'afternoon' | 'sunset' | 'night' | 'anytime';

export type AbrahamicTraditionId = 'judaism' | 'christianity' | 'islam';

export type WorshipModeId =
  | 'liturgical-hours'
  | 'praise-thanksgiving'
  | 'psalms-recitation'
  | 'contemplation-vigil'
  | 'posture-submission';

export interface PrayerSampleLine {
  text: string;
  transliteration?: string;
  translation: string;
}

export interface PrayerItem {
  id: string;
  name: string;
  nativeName?: string;
  tradition?: AbrahamicTraditionId;
  worshipMode?: WorshipModeId;
  meaning: string;
  etymology?: string;
  timingPeriod: TimingPeriod;
  generalTiming: string;
  approxWindow: string;
  solarPosition: string;
  rakatsDescription?: string;
  postureAndPractice?: string;
  significance: string;
  sharedAbrahamicEcho?: string;
  samplePrayerLine?: PrayerSampleLine;
  virtues: string[];
  keyReference?: {
    text: string;
    source: string;
  };
}

export interface PrayerGroup {
  id: 'obligatory' | 'voluntary';
  title: string;
  nativeTitle?: string;
  subtitle: string;
  description: string;
  badge: string;
  prayers: PrayerItem[];
}

export interface PrayerDataset {
  title: string;
  tradition: string;
  description: string;
  version: string;
  lists: {
    obligatory: PrayerGroup;
    voluntary: PrayerGroup;
  };
}

export interface TraditionOverview {
  id: AbrahamicTraditionId;
  name: string;
  nativeLabel: string;
  sacredDirection: string;
  coreTerms: string;
  summary: string;
  patriarchalLink: string;
  accentColorClass: string;
}

export interface WorshipModeInfo {
  id: WorshipModeId;
  title: string;
  subtitle: string;
  description: string;
  judaismExample: string;
  christianityExample: string;
  islamExample: string;
}

export interface ComparativeRow {
  theme: string;
  judaism: string;
  christianity: string;
  islam: string;
}
