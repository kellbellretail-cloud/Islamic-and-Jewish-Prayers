export type TimingPeriod = 'dawn' | 'morning' | 'noon' | 'afternoon' | 'sunset' | 'night';

export interface PrayerItem {
  id: string;
  name: string;
  nativeName?: string;
  meaning: string;
  etymology?: string;
  timingPeriod: TimingPeriod;
  generalTiming: string;
  approxWindow: string;
  solarPosition: string;
  rakatsDescription?: string;
  significance: string;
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
