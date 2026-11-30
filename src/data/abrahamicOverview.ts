import {
  ComparativeRow,
  PrayerDataset,
  TraditionOverview,
  WorshipModeInfo,
} from '../types';
import { jewishPrayersData } from './jewishPrayers';
import { christianHoursData } from './christianHours';
import { islamicPrayersData } from './islamicPrayers';

export const traditionOverviews: TraditionOverview[] = [
  {
    id: 'judaism',
    name: 'Judaism',
    nativeLabel: 'תְּפִלָּה וַעֲבוֹדָה · Tefillah & Avodah',
    sacredDirection: 'Toward Jerusalem (Mizrach)',
    coreTerms: 'Tefillah (Self-Reflection), Berakhah (Blessing), Kavanah (Intention)',
    summary:
      'Rooted in the three daily services linked to Abraham, Isaac, and Jacob, Jewish prayer pairs structured communal liturgy (Shema and Amidah) with everyday blessings of wonder and the ancient songbook of Psalms.',
    patriarchalLink:
      'Every Amidah opens with "Blessed are You, Lord our God and God of our ancestors, God of Abraham, God of Isaac, and God of Jacob."',
    accentColorClass: 'text-blue-900',
  },
  {
    id: 'christianity',
    name: 'Christianity',
    nativeLabel: 'Oratio · Λειτουργία · Liturgy & Contemplation',
    sacredDirection: 'Traditionally Eastward (Ad Orientem)',
    coreTerms: 'Oratio (Prayer), Doxologia (Glory), Lectio Divina (Sacred Reading)',
    summary:
      'Inheriting the Jerusalem Temple prayer hours and the Book of Psalms, Christian worship spans the monastic Liturgy of the Hours, the Lord’s Prayer, choral hymnody, and silent breath prayer of the heart.',
    patriarchalLink:
      'The daily evening Magnificat rejoices in the mercy promised "to our ancestors, to Abraham and to his descendants forever."',
    accentColorClass: 'text-amber-900',
  },
  {
    id: 'islam',
    name: 'Islam',
    nativeLabel: 'الصَّلَاة وَالذِّكْر · Salah & Dhikr',
    sacredDirection: 'Toward Mecca (Qibla)',
    coreTerms: 'Salah (Connection), Ibadah (Worship), Dhikr (Remembrance), Du’a (Call)',
    summary:
      'Anchoring each day to five solar prayers combining standing, bowing, and full prostration, Islamic devotion complements ritual Salah with rhythmic bead-counted glorification (Tasbih) and intimate spoken Du’a.',
    patriarchalLink:
      'Every obligatory prayer concludes by asking God to bless Muhammad "as You blessed Abraham and the family of Abraham."',
    accentColorClass: 'text-emerald-900',
  },
];

export const worshipModes: WorshipModeInfo[] = [
  {
    id: 'liturgical-hours',
    title: '01. Sanctifying the Solar Hours',
    subtitle: 'Fixed Daily Anchors',
    description:
      'Pausing work and commerce at dawn, midday, afternoon, sunset, and nightfall so time itself becomes a sanctuary rather than an endless rush.',
    judaismExample: 'Shacharit, Mincha & Maariv',
    christianityExample: 'Lauds, Terce, Sext, None & Vespers',
    islamExample: 'Fajr, Dhuhr, Asr, Maghrib & Isha',
  },
  {
    id: 'praise-thanksgiving',
    title: '02. Praise, Blessing & Thanksgiving',
    subtitle: 'Glorifying the Creator',
    description:
      'Turning ordinary sustenance, awakening breath, and awe at creation into spoken or sung gratitude before making any personal petition.',
    judaismExample: 'Modeh Ani, Berakhot & Hallel',
    christianityExample: 'Gloria, Sanctus & The Lord’s Prayer',
    islamExample: 'Al-Fatihah, Tasbih & Alhamdulillah',
  },
  {
    id: 'psalms-recitation',
    title: '03. Singing & Reciting Scripture',
    subtitle: 'Sacred Cadence & Song',
    description:
      'Letting ancient inspired poetry and revelation carry human sorrow, wonder, repentance, and joy through rhythmic chanting.',
    judaismExample: 'Tehillim (150 Psalms) & Pesukei d’Zimra',
    christianityExample: 'Chanted Psalter & Lectio Divina',
    islamExample: 'Tartil (Melodic Qur’an Recitation) & Taraweeh',
  },
  {
    id: 'contemplation-vigil',
    title: '04. Night Watch & Heart Intimacy',
    subtitle: 'Silence, Breath & Candid Dialogue',
    description:
      'Rising in the quiet stillness of night or whispering a brief, rhythmic invocation synced with breath to converse directly with God.',
    judaismExample: 'Hitbodedut & Tikkun Chatzot',
    christianityExample: 'Matins Vigils, Compline & Jesus Prayer',
    islamExample: 'Tahajjud Night Vigil, Dhikr & Du’a',
  },
  {
    id: 'posture-submission',
    title: '05. Embodied Posture & Reverence',
    subtitle: 'Standing, Bowing & Prostrating',
    description:
      'Honoring the Creator with the whole physical body—standing erect in royal audience, bowing at the waist, lifting open palms, or touching brow to ground.',
    judaismExample: 'Standing Amidah, Four Bows & Swaying',
    christianityExample: 'Orans Uplifted Palms, Kneeling & Genuflection',
    islamExample: 'Qiyam (Standing), Ruku (Bowing) & Sujud (Prostration)',
  },
];

export const comparativeRows: ComparativeRow[] = [
  {
    theme: 'Awakening & First Light',
    judaism: 'Modeh Ani upon opening eyes; Shacharit at sunrise, attributed to Abraham rising early.',
    christianity: 'Lauds (Morning Praise) greeting Christ as the Dawn from on high with Psalms 148–150.',
    islam: 'Fajr dawn prayer prior to sunrise, witnessed by angels of night and day.',
  },
  {
    theme: 'Proclaiming Divine Unity',
    judaism: 'Shema Yisrael ("Hear, O Israel: The Lord our God, the Lord is One").',
    christianity: 'Cited by Jesus as the First Commandment (Mark 12:29); Nicene & Baptismal Creeds.',
    islam: 'Shahadah ("There is no god but God") & Surah Al-Ikhlas ("Say: He is God, the One").',
  },
  {
    theme: 'Afternoon Pause',
    judaism: 'Mincha afternoon service in remembrance of Isaac meditating in the field.',
    christianity: 'None (Ninth Hour, ~3:00 PM), remembering the Jerusalem Temple hour of prayer.',
    islam: 'Asr (The Middle Prayer), guarding constancy as afternoon shadows lengthen.',
  },
  {
    theme: 'Shared Book of Praise',
    judaism: 'Tehillim (Book of Psalms) sung daily in Pesukei d’Zimra, Hallel, and personal comfort.',
    christianity: 'The Psalter forms the backbone of all Canonical Hours and choral hymns.',
    islam: 'Zabur (Psalms of David) honored among the revealed scriptures alongside rhythmic Hamd.',
  },
  {
    theme: 'Bodily Humility',
    judaism: 'Standing upright in Amidah, bowing at the knees and waist, full prostration on High Holy Days.',
    christianity: 'Standing in choir, lifting open hands (Orans), kneeling, and Eastern prostrations (Metania).',
    islam: 'Synchronized standing (Qiyam), waist bowing (Ruku), and forehead prostration (Sujud).',
  },
  {
    theme: 'Nocturnal Trust & Vigil',
    judaism: 'Maariv, Bedtime Shema, and quiet solitary Hitbodedut in late-night silence.',
    christianity: 'Compline before sleep (Psalm 91) and Matins Vigils during the night watch.',
    islam: 'Isha nightfall prayer, odd-numbered Witr seal, and final-third Tahajjud vigil.',
  },
];

export function buildUnifiedAbrahamicDataset(): PrayerDataset {
  return {
    title: 'Abrahamic Prayer Compendium',
    tradition: 'Judaism, Christianity & Islam',
    description:
      'A unified liturgical and devotional dataset bringing together the daily prescribed hours, psalms, contemplative practices, and embodied worship of the three Abrahamic faiths.',
    version: '2.0.0',
    lists: {
      obligatory: {
        id: 'obligatory',
        title: 'Prescribed Daily Hours & Core Liturgies',
        nativeTitle: 'תְּפִלָּה · Horae · الصَّلَاة',
        subtitle: 'Foundational Daily Prayers Across Judaism, Christianity & Islam',
        badge: 'Prescribed & Core',
        description:
          'Daily fixed-hour services, creedal declarations, and canonical prayers anchoring the believer to solar rhythm and divine unity.',
        prayers: [
          ...jewishPrayersData.lists.obligatory.prayers,
          ...christianHoursData.lists.obligatory.prayers,
          ...islamicPrayersData.lists.obligatory.prayers,
        ],
      },
      voluntary: {
        id: 'voluntary',
        title: 'Psalms, Praise, Contemplation & Vigils',
        nativeTitle: 'תְּהִלִּים · Contemplatio · الذِّكْر',
        subtitle: 'Voluntary Devotions, Sung Praise, Breath Prayer & Night Vigils',
        badge: 'Praise & Contemplation',
        description:
          'Supererogatory prayers, sacred songs, rhythmic remembrance, and intimate personal supplication.',
        prayers: [
          ...jewishPrayersData.lists.voluntary.prayers,
          ...christianHoursData.lists.voluntary.prayers,
          ...islamicPrayersData.lists.voluntary.prayers,
        ],
      },
    },
  };
}
