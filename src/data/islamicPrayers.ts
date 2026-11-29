import { PrayerDataset } from '../types';

export const islamicPrayersData: PrayerDataset = {
  title: "Islamic Daily & Sunnah Prayers",
  tradition: "Islamic Tradition",
  description: "The two foundational prayer lists of Islam: the five mandatory (Fard) daily prayers that anchor the believer's day to celestial cycles, and the recommended voluntary (Sunnah & Nafl) prayers for extra devotion and spiritual elevation.",
  version: "1.0.0",
  lists: {
    obligatory: {
      id: "obligatory",
      title: "Obligatory Daily Prayers",
      nativeTitle: "الصلوات الخمس المفروضة",
      subtitle: "The Five Pillars of Daily Salah (Fard)",
      badge: "Mandatory (Fard)",
      description: "Five prescribed times of prayer ordained across each 24-hour solar cycle, binding every practicing adult believer.",
      prayers: [
        {
          id: "fajr",
          name: "Fajr",
          nativeName: "صَلَاة الفَجْر",
          meaning: "The Dawn / Daybreak",
          etymology: "From the Arabic root f-j-r (ف-ج-ر), signifying cleaving open, bursting forth of light through darkness.",
          timingPeriod: "dawn",
          generalTiming: "From the arrival of true dawn (subh sadiq) across the eastern horizon until just before the sun's upper disc rises.",
          approxWindow: "05:00 AM – 06:15 AM",
          solarPosition: "Horizontal white light line appearing at dawn until sunrise",
          rakatsDescription: "2 Sunnah Mu'akkadah + 2 Fard (Recited aloud)",
          significance: "Awakens the soul before the worldly rush; angels of night and day assemble during this prayer.",
          virtues: [
            "Protection under God's covenant for the entire day",
            "The 2 Sunnah rakats of Fajr are 'better than the world and all it contains'",
            "Witnessed directly by guardian angels of the night and day"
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
          meaning: "The Midday / Noon Zenith",
          etymology: "From dh-h-r (ظ-ه-ر), meaning that which is manifest, prominent, high in the heavens, or midpoint.",
          timingPeriod: "noon",
          generalTiming: "Begins immediately after the sun passes its zenith (meridian) and continues until the shadow of an object equals its actual height.",
          approxWindow: "12:30 PM – 03:30 PM",
          solarPosition: "Sun declining from the highest point (Zawal) toward the west",
          rakatsDescription: "4 Sunnah + 4 Fard (Recited silently) + 2 Sunnah",
          significance: "Breaks the momentum of daytime worldly occupation, recentering human devotion back onto the eternal.",
          virtues: [
            "Gates of heaven are opened when the sun passes the meridian",
            "A restorative pause that cleanses the heart amidst workday pressures",
            "Expiation for minor faults committed during the morning hours"
          ],
          keyReference: {
            text: "This is an hour when the gates of heaven are opened, and I love for good deeds of mine to ascend then.",
            source: "Hadith Jami` at-Tirmidhi 478"
          }
        },
        {
          id: "asr",
          name: "Asr",
          nativeName: "صَلَاة العَصْر",
          meaning: "The Late Afternoon / Time's Essence",
          etymology: "From ‘-s-r (ع-ص-ر), meaning to press, squeeze, or an era/time fading quickly toward twilight.",
          timingPeriod: "afternoon",
          generalTiming: "Begins when an object's shadow exceeds its length until the sun begins to turn golden/red before the horizon.",
          approxWindow: "03:45 PM – 06:10 PM",
          solarPosition: "Sun descending toward the horizon with lengthened shadows",
          rakatsDescription: "4 Sunnah Ghayr Mu'akkadah (optional) + 4 Fard (Silently recited)",
          significance: "Identified by scholars as 'Salat al-Wusta' (The Middle Prayer); guarding it tests dedication when fatigue peaks.",
          virtues: [
            "Whoever prays the two cool prayers (Fajr and Asr) will enter Paradise",
            "Guarding this prayer is specifically commanded in the Quran (2:238)",
            "Angels shift shifts during this period, reporting the worshiper in prayer"
          ],
          keyReference: {
            text: "Guard strictly your habit of prayers, especially the Middle Prayer (Asr); and stand before Allah in a devout frame of mind.",
            source: "Surah Al-Baqarah 2:238"
          }
        },
        {
          id: "maghrib",
          name: "Maghrib",
          nativeName: "صَلَاة المَغْرِب",
          meaning: "The Sunset / The West",
          etymology: "From gh-r-b (غ-ر-ب), indicating setting, departing, vanishing below the western rim.",
          timingPeriod: "sunset",
          generalTiming: "Commences the moment the sun's disc completely sinks below the horizon until red twilight (shafaq ahmar) disappears.",
          approxWindow: "06:30 PM – 07:45 PM",
          solarPosition: "Immediately post-sunset through the brief window of evening twilight",
          rakatsDescription: "3 Fard (First 2 aloud) + 2 Sunnah Mu'akkadah",
          significance: "Marks the close of daytime and transition into night; traditional moment of breaking fasts with gratitude.",
          virtues: [
            "Time of accepted supplication immediately after sunset",
            "Urged to be prayed promptly without delaying into late twilight",
            "Acknowledges the completion of the solar day and divine providence"
          ],
          keyReference: {
            text: "My Ummah will continue to be upon goodness so long as they do not delay Maghrib until the stars intertwine.",
            source: "Sunan Abi Dawud 418"
          }
        },
        {
          id: "isha",
          name: "Isha",
          nativeName: "صَلَاة العِشَاء",
          meaning: "The Nightfall / Deep Darkness",
          etymology: "From ‘-sh-w (ع-ش-و), referring to the darkness of early night once evening twilight vanishes.",
          timingPeriod: "night",
          generalTiming: "Begins after complete disappearance of twilight afterglow until midnight (or up to true dawn in necessity).",
          approxWindow: "08:00 PM – Midnight (up to Fajr)",
          solarPosition: "Total disappearance of sunlight; dark star-filled sky",
          rakatsDescription: "4 Fard (First 2 aloud) + 2 Sunnah Mu'akkadah + 3 Witr",
          significance: "Seals the day in devotion, shielding the unconscious mind with spiritual fortification during sleep.",
          virtues: [
            "Praying Isha in congregation is rewarded as if praying half the entire night",
            "Brings tranquility and spiritual serenity to conclude one's daily record",
            "Acts as a protective perimeter for the nocturnal repose"
          ],
          keyReference: {
            text: "Whoever prays the night prayer (Isha) in congregation, it is as if he prayed half the night.",
            source: "Sahih Muslim 656"
          }
        }
      ]
    },
    voluntary: {
      id: "voluntary",
      title: "Voluntary & Sunnah Prayers",
      nativeTitle: "صلوات التطوع والنوافل",
      subtitle: "Supererogatory, Nocturnal & Special Occasion Prayers (Nafl)",
      badge: "Voluntary (Sunnah & Nafl)",
      description: "Non-obligatory prayers practiced and encouraged by Prophet Muhammad for divine closeness, repentance, and life milestones.",
      prayers: [
        {
          id: "tahajjud",
          name: "Tahajjud (Qiyam al-Layl)",
          nativeName: "صَلَاة التَهَجُّد",
          meaning: "The Night Vigil / Rising from Slumber",
          etymology: "From h-j-d (ه-ج-د), which carries the paradoxical meaning of sleeping or shaking off sleep to vigil.",
          timingPeriod: "night",
          generalTiming: "The final third of the night before the onset of Fajr, following at least a brief period of sleep.",
          approxWindow: "02:30 AM – 04:30 AM",
          solarPosition: "Deep midnight into pre-dawn silence",
          rakatsDescription: "2 to 8+ Rakats (prayed in pairs of 2) ending with Witr",
          significance: "The most spiritually potent voluntary prayer, renowned for intimacy between worshiper and the Divine.",
          virtues: [
            "The best prayer after the obligatory prayers",
            "Divine descent in majesty during the final third asking: 'Who is calling upon Me that I may answer?'",
            "A hallmark of the righteous, purifying the soul from hidden pride"
          ],
          keyReference: {
            text: "And during a part of the night, keep vigil with it as an additional offering for you; perhaps your Lord will raise you to a praised station.",
            source: "Surah Al-Isra 17:79"
          }
        },
        {
          id: "ishraq",
          name: "Ishraq",
          nativeName: "صَلَاة الإِشْرَاق",
          meaning: "The Sunrise Radiance / Illumination",
          etymology: "From sh-r-q (ش-ر-ق), indicating rising, glittering, and spreading morning brilliance.",
          timingPeriod: "morning",
          generalTiming: "Approximately 15 to 20 minutes after sunrise, once the sun has ascended a spear's height above the horizon.",
          approxWindow: "06:30 AM – 07:15 AM",
          solarPosition: "Sun cleared above the horizon, ending the disliked sunrise window",
          rakatsDescription: "2 Rakats",
          significance: "Consecrates the threshold of active morning work after spending dawn in remembrance.",
          virtues: [
            "Whoever sits remembering God after Fajr until sunrise then prays 2 rakats receives the reward of a complete Hajj and Umrah",
            "Infuses morning pursuits with barakah (divine blessing)"
          ],
          keyReference: {
            text: "Whoever prays Fajr in congregation then sits remembering Allah until the sun rises, then prays two rakats, has a reward like that of Hajj and Umrah.",
            source: "Jami` at-Tirmidhi 586"
          }
        },
        {
          id: "duha",
          name: "Duha (Chasht)",
          nativeName: "صَلَاة الضُّحَى",
          meaning: "The Forenoon / Mid-Morning Brightness",
          etymology: "From d-h-w (ض-ح-و), representing the cheerful spreading of full warm sunlight before midday.",
          timingPeriod: "morning",
          generalTiming: "Mid-morning when the sun is warm and bright, up until approximately 20 minutes before zenith (Dhuhr).",
          approxWindow: "09:00 AM – 11:45 AM",
          solarPosition: "Sun climbing high in the eastern sky before zenith",
          rakatsDescription: "2, 4, 6, or 8 Rakats (commonly 2 or 4)",
          significance: "Fulfills the daily charity (sadaqah) due on all 360 joints of the human physical body.",
          virtues: [
            "Referred to as 'Salat al-Awwabin' (the prayer of the oft-returning to God)",
            "Brings peace of mind, health gratitude, and sustained provision",
            "A cherished continuous practice of the Prophet's companions"
          ],
          keyReference: {
            text: "In the morning every single joint of each one of you owes charity... and two rakats prayed at Duha suffices for all of that.",
            source: "Sahih Muslim 720"
          }
        },
        {
          id: "tahiyyat-al-masjid",
          name: "Tahiyyat al-Masjid",
          nativeName: "تَحِيَّة المَسْجِد",
          meaning: "Greeting the Sanctuary / Mosque",
          etymology: "From h-y-y (ح-ي-ي), greeting with respect, honoring the sanctuary dedicated to divine worship.",
          timingPeriod: "noon",
          generalTiming: "Immediately upon entering a mosque or prayer hall before sitting down (outside forbidden hours).",
          approxWindow: "Anytime entering a sanctuary",
          solarPosition: "Non-specific (any permissible prayer window)",
          rakatsDescription: "2 Rakats",
          significance: "Expresses humility and reverence when crossing into sacred communal space.",
          virtues: [
            "Affirms proper etiquette when stepping into God's house",
            "Prepares the mind to transition from worldly bustle into reverent contemplation"
          ],
          keyReference: {
            text: "When one of you enters the mosque, let him not sit down until he has prayed two rakats.",
            source: "Sahih al-Bukhari 444"
          }
        },
        {
          id: "awwabin",
          name: "Awwabin",
          nativeName: "صَلَاة الأَوَّابِين",
          meaning: "The Oft-Repentant / Returning Souls",
          etymology: "From '-w-b (أ-و-ب), meaning returning back repeatedly to a place of refuge and forgiveness.",
          timingPeriod: "sunset",
          generalTiming: "Offered immediately after the Sunnah of Maghrib and before the entry of Isha prayer.",
          approxWindow: "06:50 PM – 07:45 PM",
          solarPosition: "During post-sunset dusk and deepening twilight",
          rakatsDescription: "6 Rakats (offered in 3 pairs of 2)",
          significance: "An evening refuge for those seeking to wipe away daytime errors before the night sets in.",
          virtues: [
            "Regarded as the devotion of those who constantly turn back to their Lord",
            "Fills the twilight window between sunset and night with remembrance"
          ],
          keyReference: {
            text: "None preserves the Awwabin prayer except the one who repeatedly turns to Allah in repentance.",
            source: "Sahih Ibn Khuzaymah 1224"
          }
        },
        {
          id: "witr",
          name: "Witr",
          nativeName: "صَلَاة الوِتْر",
          meaning: "The Odd-Numbered Prayer / Singular",
          etymology: "From w-t-r (و-ت-ر), meaning single, singular, indivisible, unmatched.",
          timingPeriod: "night",
          generalTiming: "After the completion of Isha prayer until the dawn of Fajr; best delayed to the end of the night if waking.",
          approxWindow: "08:30 PM – 04:45 AM",
          solarPosition: "Night sky; ideally concluding all night prayers before dawn",
          rakatsDescription: "1, 3, or 5 Rakats (odd count, concluding with Qunut supplication)",
          significance: "An intensely emphasized Sunnah (considered obligatory in the Hanafi school); seals the day's prayers with Divine Singularity.",
          virtues: [
            "Allah is One and loves the odd number (Witr)",
            "Seals the book of daily deeds with earnest standing supplication (Qunut)"
          ],
          keyReference: {
            text: "Make Witr your last prayer at night.",
            source: "Sahih al-Bukhari 998"
          }
        },
        {
          id: "istikhara",
          name: "Salat al-Istikhara",
          nativeName: "صَلَاة الاِسْتِخَارَة",
          meaning: "The Prayer of Divine Guidance & Consultation",
          etymology: "From kh-y-r (خ-ي-ر), seeking goodness, choosing what is best through divine wisdom.",
          timingPeriod: "noon",
          generalTiming: "Any permissible prayer time when facing an important crossroads (marriage, career, moving, business).",
          approxWindow: "At decision crossroads (any permissible hour)",
          solarPosition: "Any non-prohibited daylight or nighttime hour",
          rakatsDescription: "2 Rakats followed by the canonical Istikhara supplication",
          significance: "Surrenders human blindness to Divine All-Knowledge, seeking peace and clarity in subsequent developments.",
          virtues: [
            "Removes anxiety and regret regarding life outcomes",
            "The Prophet taught it to his companions with the care of teaching a Quranic chapter"
          ],
          keyReference: {
            text: "O Allah, I consult You through Your knowledge, and I seek strength through Your power, and I ask of Your great bounty...",
            source: "Sahih al-Bukhari 1162"
          }
        },
        {
          id: "taraweeh",
          name: "Taraweeh",
          nativeName: "صَلَاة التَرَاوِيح",
          meaning: "The Relaxation / Rest Intervals",
          etymology: "From r-w-h (ر-و-ح), meaning rest, easing, because worshipers rested between each four rakats.",
          timingPeriod: "night",
          generalTiming: "Performed exclusively during the nights of Ramadan, immediately following the Isha prayer.",
          approxWindow: "Ramadan nights (approx. 08:30 PM – 10:30 PM)",
          solarPosition: "Early nightfall during the fasting month",
          rakatsDescription: "8 or 20 Rakats (in sets of 2) concluding with Witr",
          significance: "Communal spiritual celebration featuring complete recitation of the Holy Quran over the thirty nights.",
          virtues: [
            "Whoever stands in prayer during Ramadan with faith and seeking reward has past sins forgiven",
            "Deep community bonding and Qur'anic immersion"
          ],
          keyReference: {
            text: "Whoever stands in prayer throughout Ramadan with faith and in hope of divine reward, all his past sins are forgiven.",
            source: "Sahih al-Bukhari 2009"
          }
        }
      ]
    }
  }
};
