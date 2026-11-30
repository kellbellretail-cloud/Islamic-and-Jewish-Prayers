import { PrayerDataset } from '../types';

export const islamicPrayersData: PrayerDataset = {
  title: "Islamic Salah, Dhikr & Du'a",
  tradition: "Islam",
  description: "The five prescribed daily prayers (Fard Salah) anchored to solar motion, paired with nocturnal vigils, rhythmic remembrance (Dhikr), and personal supplication (Du'a).",
  version: "1.0.0",
  lists: {
    obligatory: {
      id: "obligatory",
      title: "Obligatory Daily Prayers (Fard Salah)",
      nativeTitle: "الصلوات الخمس المفروضة",
      subtitle: "Five Celestial Anchors Binding the Day to Divine Remembrance",
      badge: "Mandatory (Fard)",
      description: "Five daily prescribed prayers involving standing recitation, bowing (Ruku), and full prostration (Sujud) facing the sanctuary built by Abraham in Mecca.",
      prayers: [
        {
          id: "fajr",
          name: "Fajr",
          nativeName: "صَلَاة الفَجْر",
          tradition: "islam",
          worshipMode: "posture-submission",
          meaning: "The Dawn / Cleaving of Light",
          etymology: "From the Arabic root f-j-r (ف-ج-ر), signifying cleaving open, bursting forth of light through darkness.",
          timingPeriod: "dawn",
          generalTiming: "From true dawn (subh sadiq) spreading horizontally across the eastern horizon until just before sunrise.",
          approxWindow: "05:00 AM – 06:15 AM",
          solarPosition: "Horizontal dawn light prior to sunrise",
          rakatsDescription: "2 Sunnah Mu'akkadah + 2 Fard (Recited aloud)",
          postureAndPractice: "Standing in serene quiet, bowing (Ruku), and placing forehead to the earth (Sujud) facing the Qibla after ritual ablution (Wudu).",
          significance: "Awakens the soul before the rush of worldly work; angels of night and day witness this dawn recitation.",
          sharedAbrahamicEcho: "Parallels Jewish Shacharit (rising with Abraham at dawn) and Christian Lauds at first light.",
          samplePrayerLine: {
            text: "سُبْحَانَ رَبِّيَ الْأَعْلَى وَبِحَمْدِهِ",
            transliteration: "Subhana Rabbiyal-A'la",
            translation: "Glory be to my Lord, the Most High."
          },
          virtues: [
            "Places the believer under divine protection for the entire day",
            "Two Sunnah cycles before Fajr are described as better than the world and all it holds",
            "Witnessed by angels of both night and day"
          ],
          keyReference: {
            text: "Establish prayer at the decline of the sun until the darkness of the night and recite the Qur'an at dawn. Indeed, the recitation of dawn is witnessed.",
            source: "Surah Al-Isra 17:78"
          }
        },
        {
          id: "dhuhr",
          name: "Dhuhr",
          nativeName: "صَلَاة الظُّهْر",
          tradition: "islam",
          worshipMode: "liturgical-hours",
          meaning: "The Midday / Noon Zenith",
          etymology: "From dh-h-r (ظ-ه-ر), meaning manifest, high in the heavens, or solar midpoint.",
          timingPeriod: "noon",
          generalTiming: "Begins immediately after the sun passes its meridian (Zawal) and lasts until an object's shadow equals its height.",
          approxWindow: "12:30 PM – 03:30 PM",
          solarPosition: "Sun declining slightly west of midday zenith",
          rakatsDescription: "4 Sunnah + 4 Fard (Recited silently) + 2 Sunnah",
          postureAndPractice: "Quiet, unhurried midday pause away from commerce; four cycles of standing, bowing, and prostrating.",
          significance: "Interrupts the peak momentum of daytime ambition to recenter heart and mind upon eternity.",
          sharedAbrahamicEcho: "Aligns with Christian Sext (sixth hour at noon) and Psalm 55:17 ('Evening and morning and at noon I pray').",
          samplePrayerLine: {
            text: "الْحَمْدُ لِلَّهِ رَبِّ الْعَالَمِينَ",
            transliteration: "Al-hamdu lillahi Rabbil-'alamin",
            translation: "All praise belongs to God, Lord of all the worlds."
          },
          virtues: [
            "Tradition teaches the gates of heaven open at solar zenith",
            "Brings calm composure amidst peak workday demands",
            "Cleanses minor slips of the morning hours"
          ],
          keyReference: {
            text: "This is an hour when the gates of heaven are opened, and I love for good deeds of mine to ascend then.",
            source: "Jami' at-Tirmidhi 478"
          }
        },
        {
          id: "asr",
          name: "Asr",
          nativeName: "صَلَاة العَصْر",
          tradition: "islam",
          worshipMode: "liturgical-hours",
          meaning: "The Late Afternoon / Essence of Time",
          etymology: "From ‘-s-r (ع-ص-ر), meaning to press or the closing span of afternoon toward twilight.",
          timingPeriod: "afternoon",
          generalTiming: "Begins when an object's shadow exceeds its length and continues until sunset.",
          approxWindow: "03:45 PM – 06:10 PM",
          solarPosition: "Low afternoon sun casting lengthened shadows",
          rakatsDescription: "4 Fard (Recited silently)",
          postureAndPractice: "Silent standing, bowing, and prostration as afternoon wears down.",
          significance: "Widely identified as 'The Middle Prayer' (Salat al-Wusta), testing constancy when energy fades.",
          sharedAbrahamicEcho: "Shares the exact afternoon window of Jewish Mincha (Isaac's field meditation) and Christian None.",
          samplePrayerLine: {
            text: "إِيَّاكَ نَعْبُدُ وَإِيَّاكَ نَسْتَعِينُ",
            transliteration: "Iyyaka na'budu wa iyyaka nasta'in",
            translation: "You alone we worship, and You alone we ask for help."
          },
          virtues: [
            "Specifically singled out for watchful care in Quran 2:238",
            "Angels assemble at the shift between day and night",
            "Steadies gratitude as the working day finishes"
          ],
          keyReference: {
            text: "Guard strictly your habit of prayers, especially the Middle Prayer; and stand before God in a devout frame of mind.",
            source: "Surah Al-Baqarah 2:238"
          }
        },
        {
          id: "maghrib",
          name: "Maghrib",
          nativeName: "صَلَاة المَغْرِب",
          tradition: "islam",
          worshipMode: "liturgical-hours",
          meaning: "The Sunset / Western Horizon",
          etymology: "From gh-r-b (غ-ر-ب), meaning setting or descending beneath the western rim.",
          timingPeriod: "sunset",
          generalTiming: "Begins the moment the sun's disc vanishes below the western horizon until red twilight fades.",
          approxWindow: "06:30 PM – 07:45 PM",
          solarPosition: "Immediate post-sunset twilight",
          rakatsDescription: "3 Fard (First 2 recited aloud) + 2 Sunnah Mu'akkadah",
          postureAndPractice: "Offered promptly as dusk settles; marks the joyous breaking of fasts with dates and water.",
          significance: "Celebrates the close of daylight with gratitude for sustenance and passage through the day.",
          sharedAbrahamicEcho: "Coincides with Christian Vespers at sunset and Jewish evening transition.",
          samplePrayerLine: {
            text: "سَمِعَ اللَّهُ لِمَنْ حَمِدَهُ · رَبَّنَا وَلَكَ الْحَمْدُ",
            transliteration: "Sami'Allahu liman hamidah · Rabbana wa lakal-hamd",
            translation: "God hears the one who praises Him; our Lord, to You belongs all praise."
          },
          virtues: [
            "Time of accepted supplication immediately after sunset",
            "Commences each new lunar evening in gratitude"
          ],
          keyReference: {
            text: "So glorify God when you reach the evening and when you rise in the morning.",
            source: "Surah Ar-Rum 30:17"
          }
        },
        {
          id: "isha",
          name: "Isha",
          nativeName: "صَلَاة العِشَاء",
          tradition: "islam",
          worshipMode: "posture-submission",
          meaning: "The Nightfall / Deep Dusk",
          etymology: "From ‘-sh-w (ع-ش-و), referring to the settled darkness after evening twilight disappears.",
          timingPeriod: "night",
          generalTiming: "Begins once twilight afterglow vanishes completely, ideally prayed before midnight.",
          approxWindow: "08:00 PM – Midnight",
          solarPosition: "Complete nightfall under dark sky",
          rakatsDescription: "4 Fard (First 2 aloud) + 2 Sunnah Mu'akkadah + 3 Witr",
          postureAndPractice: "Unlocks peaceful repose; concludes communal nightly gathering before retiring.",
          significance: "Seals the earthly day in peaceful surrender before sleep.",
          sharedAbrahamicEcho: "Parallels Jewish Maariv and Christian Compline in concluding the waking day in trust.",
          samplePrayerLine: {
            text: "اللَّهُمَّ أَنْتَ السَّلَامُ وَمِنْكَ السَّلَامُ تَبَارَكْتَ يَا ذَا الْجَلَالِ وَالْإِكْرَامِ",
            transliteration: "Allahumma Antas-Salam wa minkas-salam",
            translation: "O God, You are Peace, and from You comes peace; blessed are You, O Possessor of Majesty and Honor."
          },
          virtues: [
            "Praying Isha in community carries the spiritual reward of half the night in vigil",
            "Brings inner tranquility prior to sleep"
          ],
          keyReference: {
            text: "Whoever prays Isha in congregation, it is as if he stood in prayer half the night.",
            source: "Sahih Muslim 656"
          }
        }
      ]
    },
    voluntary: {
      id: "voluntary",
      title: "Voluntary Vigils, Dhikr & Personal Du'a",
      nativeTitle: "صلاة التطوع، الذكر والدعاء",
      subtitle: "Night Vigils, Rhythmic Glorification & Intimate Conversation",
      badge: "Sunnah, Dhikr & Du'a",
      description: "Voluntary prayers, bead-counted remembrance of God's names, and heartfelt personal supplications including the Abrahamic blessing.",
      prayers: [
        {
          id: "tahajjud",
          name: "Tahajjud (Qiyam al-Layl)",
          nativeName: "صَلَاة التَهَجُّد",
          tradition: "islam",
          worshipMode: "contemplation-vigil",
          meaning: "The Night Vigil / Rising from Sleep",
          etymology: "From h-j-d (ه-ج-د), meaning shaking off slumber to stand in quiet vigil.",
          timingPeriod: "night",
          generalTiming: "During the final third of the night before true dawn, after resting briefly.",
          approxWindow: "02:30 AM – 04:30 AM",
          solarPosition: "Final third of night before dawn",
          rakatsDescription: "2 to 8+ Rakats in pairs, concluding with odd-numbered Witr",
          postureAndPractice: "Quiet, unhurried prostration and lingering Qur'anic recitation in dark stillness.",
          significance: "Cherished as the deepest sanctuary of intimacy between the worshipper and the Creator when the world sleeps.",
          sharedAbrahamicEcho: "Parallels Christian Matins/Vigils and Jewish midnight Hitbodedut/Tikkun Chatzot.",
          samplePrayerLine: {
            text: "لَا إِلَٰهَ إِلَّا أَنْتَ سُبْحَانَكَ إِنِّي كُنْتُ مِنَ الظَّالِمِينَ",
            transliteration: "La ilaha illa Anta subhanaka inni kuntu minaz-zalimin",
            translation: "There is no deity except You; exalted are You! Indeed, I have been among the wrongdoers."
          },
          virtues: [
            "Described as the highest voluntary prayer after the five obligatory ones",
            "Cultivates sincerity free from any public display"
          ],
          keyReference: {
            text: "And during a part of the night, keep vigil with it as an additional offering for you; perhaps your Lord will raise you to a praised station.",
            source: "Surah Al-Isra 17:79"
          }
        },
        {
          id: "duha",
          name: "Duha (Forenoon Prayer)",
          nativeName: "صَلَاة الضُّحَى",
          tradition: "islam",
          worshipMode: "praise-thanksgiving",
          meaning: "The Forenoon / Morning Brightness",
          etymology: "From d-h-w (ض-ح-و), meaning the full cheerful brightness of mid-morning sun.",
          timingPeriod: "morning",
          generalTiming: "Mid-morning from 20 minutes after sunrise until just before solar zenith.",
          approxWindow: "09:00 AM – 11:30 AM",
          solarPosition: "Ascending morning sunlight",
          rakatsDescription: "2, 4, or 8 Rakats",
          postureAndPractice: "Calm standing and bowing as gratitude for physical health and life.",
          significance: "Fulfills the daily charity of thanksgiving owed for every single joint in the human body.",
          sharedAbrahamicEcho: "Shares the mid-morning gratitude timing of Christian Terce.",
          samplePrayerLine: {
            text: "وَلَسَوْفَ يُعْطِيكَ رَبُّكَ فَتَرْضَىٰ",
            transliteration: "Wa lasawfa yu'tika Rabbuka fatarda",
            translation: "And your Lord is going to give you, and you will be satisfied."
          },
          virtues: [
            "Honored as the prayer of the 'Awwabin' (those who continually turn back to God)",
            "Expresses gratitude for bodily health and daily provision"
          ],
          keyReference: {
            text: "Every joint of a person owes a charity each morning... and two rakats prayed at Duha suffices for all of that.",
            source: "Sahih Muslim 720"
          }
        },
        {
          id: "dhikr-tasbih",
          name: "Dhikr & Tasbih",
          nativeName: "ذِكْر اللّٰه وَالتَّسْبِيح",
          tradition: "islam",
          worshipMode: "praise-thanksgiving",
          meaning: "Rhythmic Remembrance & Glorification",
          etymology: "From dh-k-r (ذ-ك-ر — remembering, keeping alive in consciousness) and s-b-h (س-ب-ح — declaring transcendent perfection).",
          timingPeriod: "anytime",
          generalTiming: "Spoken softly after every Salah, while walking, working, or quietly counting on fingers or a 33-bead Misbaha.",
          approxWindow: "Continuous / Post-Salah & Anytime",
          solarPosition: "Continuous remembrance in all states",
          rakatsDescription: "33× SubhanAllah (Glory to God), 33× Alhamdulillah (Praise to God), 34× Allahu Akbar (God is Greatest)",
          postureAndPractice: "Whispered on fingers or olive-wood prayer beads (Tasbih/Misbaha) in stillness, sitting, or walking.",
          significance: "Anchors awareness in God's presence throughout ordinary work—transforming breath and movement into worship.",
          sharedAbrahamicEcho: "Shares the tactile bead-counted rhythm of the Christian Jesus Prayer / Rosary and Jewish repetitive Berakhot & Kavanah.",
          samplePrayerLine: {
            text: "سُبْحَانَ اللَّهِ · وَالْحَمْدُ لِلَّهِ · وَلَا إِلَهَ إِلَّا اللَّهُ · وَاللَّهُ أَكْبَرُ",
            transliteration: "SubhanAllah · Alhamdulillah · La ilaha illallah · Allahu Akbar",
            translation: "Glory be to God · Praise be to God · There is no god but God · God is Greater than all."
          },
          virtues: [
            "Calms anxious hearts ('Verily, in the remembrance of God do hearts find rest')",
            "Accessible anywhere—walking, working, lying down, or sitting quietly"
          ],
          keyReference: {
            text: "Those who believe, and whose hearts find tranquility in the remembrance of God: surely in the remembrance of God do hearts find rest.",
            source: "Surah Ar-Ra'd 13:28"
          }
        },
        {
          id: "dua-salawat",
          name: "Du'a & Salawat Ibrahimiyyah",
          nativeName: "الدُّعَاء وَالصَّلَوَاتُ الإِبْرَاهِيمِيَّة",
          tradition: "islam",
          worshipMode: "contemplation-vigil",
          meaning: "Heartfelt Supplication & The Abrahamic Blessing",
          etymology: "From d-‘-w (د-ع-و — calling out intimately to God) and Salawat (invoking peace and blessing).",
          timingPeriod: "anytime",
          generalTiming: "Spoken in one's native tongue or Arabic during prostration, after Salah, before dawn, or in any moment of need or gratitude.",
          approxWindow: "Anytime · Especially in Prostration & Dawn",
          solarPosition: "Intimate personal conversation at any hour",
          rakatsDescription: "Unscripted personal prayers with palms raised; plus the canonical Abrahamic Blessing recited in every Salah",
          postureAndPractice: "Open palms cupped upward toward heaven, or whispered silently while forehead rests on the ground.",
          significance: "In every single daily prayer, Muslims invoke peace and blessing upon Abraham and his family, binding Islamic worship forever to Abraham's lineage.",
          sharedAbrahamicEcho: "Directly honors Abraham by name in every daily prayer, mirroring Jewish Amidah ('God of Abraham') and Christian Magnificat ('as He spoke to Abraham').",
          samplePrayerLine: {
            text: "اللَّهُمَّ صَلِّ عَلَى مُحَمَّدٍ وَعَلَى آلِ مُحَمَّدٍ كَمَا صَلَّيْتَ عَلَى إِبْرَاهِيمَ وَعَلَى آلِ إِبْرَاهِيمَ",
            transliteration: "Allahumma salli 'ala Muhammadin... kama sallayta 'ala Ibrahima wa 'ala ali Ibrahim",
            translation: "O God, send peace and blessings upon Muhammad and his family, just as You sent peace and blessings upon Abraham and the family of Abraham."
          },
          virtues: [
            "Celebrates direct, unmediated conversation with God in any language",
            "Reaffirms reverence for Abraham in every ritual prayer worldwide"
          ],
          keyReference: {
            text: "And your Lord says: Call upon Me; I will respond to you.",
            source: "Surah Ghafir 40:60 · Sahih al-Bukhari 3370"
          }
        },
        {
          id: "witr",
          name: "Witr",
          nativeName: "صَلَاة الوِتْر",
          tradition: "islam",
          worshipMode: "posture-submission",
          meaning: "The Odd-Numbered Seal of Night",
          etymology: "From w-t-r (و-ت-ر), signifying single, singular, indivisible—mirroring Divine Oneness.",
          timingPeriod: "night",
          generalTiming: "Offered after Isha until dawn, either before sleeping or as the final capstone after Tahajjud.",
          approxWindow: "08:30 PM – 04:45 AM",
          solarPosition: "Night sky concluding daily devotions",
          rakatsDescription: "1 or 3 Rakats (odd count, including the standing Qunut supplication)",
          postureAndPractice: "Hands lifted in humble Qunut petition during the final standing before bowing.",
          significance: "Closes the daily prayer cycle on an odd number in symbolic tribute to the Oneness of God.",
          sharedAbrahamicEcho: "Celebrates Divine Singularity just as the Jewish Shema proclaims 'The Lord is One'.",
          samplePrayerLine: {
            text: "اللَّهُمَّ اهْدِنِي فِيمَنْ هَدَيْتَ وَعَافِنِي فِيمَنْ عَافَيْتَ",
            transliteration: "Allahummah-dini fiman hadayt, wa 'afini fiman 'afayt",
            translation: "O God, guide me among those You have guided, and grant me well-being among those You have favored."
          },
          virtues: [
            "Seals the day's prayers with a reminder of God's singular Unity",
            "Combines physical prayer with intimate standing supplication"
          ],
          keyReference: {
            text: "Make Witr your last prayer at night.",
            source: "Sahih al-Bukhari 998"
          }
        },
        {
          id: "taraweeh",
          name: "Taraweeh & Tartil",
          nativeName: "صَلَاة التَرَاوِيح وَالتَّرْتِيل",
          tradition: "islam",
          worshipMode: "psalms-recitation",
          meaning: "Rest Intervals & Melodic Scripture Recitation",
          etymology: "From r-w-h (ر-و-ح — rest/ease) and r-t-l (ر-ت-ل — measured melodic chanting of scripture).",
          timingPeriod: "night",
          generalTiming: "Performed communally across the thirty nights of Ramadan following Isha.",
          approxWindow: "Ramadan Evenings (08:30 PM – 10:30 PM)",
          solarPosition: "Early night during the fasting month",
          rakatsDescription: "8 or 20 Rakats in pairs, reciting the entire Qur'an over the month",
          postureAndPractice: "Standing shoulder-to-shoulder listening to melodic scripture recitation with brief restful pauses.",
          significance: "Immerses the entire community in the cadence of sacred scripture night after night.",
          sharedAbrahamicEcho: "Parallels Jewish liturgical Torah chanting and Christian chanted Psalters in turning revelation into communal song.",
          samplePrayerLine: {
            text: "وَرَتِّلِ الْقُرْآنَ تَرْتِيلًا",
            transliteration: "Wa rattilil-Qur'ana tartila",
            translation: "And recite the Qur'an with measured, rhythmic recitation."
          },
          virtues: [
            "Unites community in quiet listening to sacred scripture",
            "Turns nights of fasting into a season of spiritual renewal"
          ],
          keyReference: {
            text: "Whoever stands in prayer during Ramadan with faith and hope for reward, their past errors are forgiven.",
            source: "Sahih al-Bukhari 2009"
          }
        }
      ]
    }
  }
};
