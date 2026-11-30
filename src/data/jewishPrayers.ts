import { PrayerDataset } from '../types';

export const jewishPrayersData: PrayerDataset = {
  title: "Jewish Tefillah, Berakhot & Kavanah",
  tradition: "Judaism",
  description: "From the three daily services instituted in remembrance of Abraham, Isaac, and Jacob to joyful psalms of praise and quiet contemplative dialogue with the Holy One.",
  version: "1.0.0",
  lists: {
    obligatory: {
      id: "obligatory",
      title: "Prescribed Daily Services & Core Declarations",
      nativeTitle: "תְּפִלָּה בְּצִבּוּר וּקְרִיאַת שְׁמַע",
      subtitle: "Morning, Afternoon & Evening Anchors (Shacharit, Mincha, Maariv)",
      badge: "Prescribed (Chovah)",
      description: "Three daily liturgical pillars corresponding to the morning and afternoon Temple offerings and the Patriarchs' encounters with God.",
      prayers: [
        {
          id: "shacharit",
          name: "Shacharit",
          nativeName: "שַׁחֲרִית",
          tradition: "judaism",
          worshipMode: "liturgical-hours",
          meaning: "The Dawn / Morning Prayer",
          etymology: "From the Hebrew shachar (שַׁחַר), meaning dawn or the first pale light breaking over the eastern hills.",
          timingPeriod: "dawn",
          generalTiming: "From early dawn (alot hashachar) or sunrise (netz hachamah) through the first third of the morning.",
          approxWindow: "06:00 AM – 09:30 AM",
          solarPosition: "Sunrise through mid-morning ascent",
          rakatsDescription: "Morning Blessings, Pesukei d'Zimra (Psalms), Shema & its Blessings, Amidah, Aleinu",
          postureAndPractice: "Standing upright facing Jerusalem (Mizrach); Tallit (prayer shawl) and Tefillin (phylacteries) worn on weekday mornings.",
          significance: "Tradition teaches that Abraham instituted Shacharit, rising early at dawn to stand in the place where he had stood before God (Genesis 19:27).",
          sharedAbrahamicEcho: "Parallels Christian Lauds and Islamic Fajr in consecrating the very first light of morning to the Creator.",
          samplePrayerLine: {
            text: "בָּרוּךְ שֶׁאָמַר וְהָיָה הָעוֹלָם",
            transliteration: "Baruch she'amar v'hayah ha'olam",
            translation: "Blessed is He who spoke, and the world came into being."
          },
          virtues: [
            "Awakens gratitude before beginning worldly labor",
            "Combines song (Psalms), creed (Shema), and whispered petition (Amidah)",
            "Connects the worshipper to Abraham's early-morning devotion"
          ],
          keyReference: {
            text: "And Abraham rose early in the morning to the place where he had stood before the Lord.",
            source: "Genesis 19:27 · Talmud Berakhot 26b"
          }
        },
        {
          id: "mincha",
          name: "Mincha",
          nativeName: "מִנְחָה",
          tradition: "judaism",
          worshipMode: "liturgical-hours",
          meaning: "The Afternoon Offering / Gift",
          etymology: "From Hebrew minchah (מִנְחָה), denoting a tribute, gift, or grain offering presented at midday decline.",
          timingPeriod: "afternoon",
          generalTiming: "From half an hour after solar noon (Mincha Gedolah) until sunset (shkiyah).",
          approxWindow: "01:00 PM – 05:45 PM",
          solarPosition: "Sun descending through afternoon toward the western horizon",
          rakatsDescription: "Ashrei (Psalm 145), Amidah (Silent & Reader's Repetition), Tachanun, Aleinu",
          postureAndPractice: "Pause amidst daily commerce; standing with feet together facing Jerusalem.",
          significance: "Tradition attributes Mincha to Isaac, who went out to meditate and pray in the open field toward evening (Genesis 24:63).",
          sharedAbrahamicEcho: "Mirrors Islamic Asr and Christian None in interrupting late-afternoon fatigue with deliberate remembrance.",
          samplePrayerLine: {
            text: "תְּהִלַּת יְהוָה יְדַבֶּר פִּי וִיבָרֵךְ כָּל בָּשָׂר שֵׁם קָדְשׁוֹ",
            transliteration: "Tehillat Adonai yedabber pi, viyvarech kol basar shem kodsho",
            translation: "My mouth shall speak the praise of the Lord, and let all flesh bless His holy name forever."
          },
          virtues: [
            "Honored by sages as an especially spiritually potent pause in the midst of daily work",
            "Rehearses Psalm 145 ('The Lord is near to all who call upon Him in truth')",
            "Recalls Elijah's answered prayer at the time of the afternoon offering"
          ],
          keyReference: {
            text: "And Isaac went out to meditate in the field toward evening.",
            source: "Genesis 24:63 · Talmud Berakhot 26b"
          }
        },
        {
          id: "maariv",
          name: "Maariv (Arvit)",
          nativeName: "מַעֲרִיב / עַרְבִית",
          tradition: "judaism",
          worshipMode: "liturgical-hours",
          meaning: "Bringing on the Evening",
          etymology: "From the root ‘-r-v (ע-ר-ב), meaning evening, mingling of light and darkness, or twilight.",
          timingPeriod: "night",
          generalTiming: "Begins at nightfall once three medium stars are visible (tzeit hakochavim) and continues through the night.",
          approxWindow: "07:00 PM – Midnight",
          solarPosition: "Dusk complete and night sky settled",
          rakatsDescription: "Barchu (Call to Prayer), Shema with Evening Blessings, Amidah, Hashkiveinu (Prayer for Peaceful Sleep)",
          postureAndPractice: "Standing for the call and Amidah; spoken quietly in communal or private evening stillness.",
          significance: "Attributed to Jacob, who encountered God in a dream of a ladder reaching heaven when the sun had set (Genesis 28:11).",
          sharedAbrahamicEcho: "Shares the nocturnal entrusting of one's soul with Christian Compline and Islamic Isha.",
          samplePrayerLine: {
            text: "הַשְׁכִּיבֵנוּ יְהוָה אֱלֹהֵינוּ לְשָׁלוֹם",
            transliteration: "Hashkiveinu Adonai Eloheinu l'shalom",
            translation: "Cause us to lie down, O Lord our God, in peace, and raise us up again to life."
          },
          virtues: [
            "Acknowledges God's faithfulness even in hiddenness and darkness",
            "Asks divine shelter over home, body, and slumber via Hashkiveinu",
            "Closes the cycle of the solar day in serenity"
          ],
          keyReference: {
            text: "And he lighted upon a certain place, and tarried there all night, because the sun was set.",
            source: "Genesis 28:11 · Talmud Berakhot 26b"
          }
        },
        {
          id: "shema-yisrael",
          name: "Shema Yisrael",
          nativeName: "שְׁמַע יִשְׂרָאֵל",
          tradition: "judaism",
          worshipMode: "praise-thanksgiving",
          meaning: "Hear, O Israel — Creed of Radical Unity",
          etymology: "From Hebrew shama (שָׁמַע), meaning not only to hear, but to listen attentively, understand, and obey.",
          timingPeriod: "dawn",
          generalTiming: "Recited twice daily—each morning upon waking/Shacharit and each evening during Maariv and before sleep.",
          approxWindow: "Morning & Nightfall (twice daily)",
          solarPosition: "When lying down and when rising up (Deuteronomy 6:7)",
          rakatsDescription: "Three Biblical passages (Deut 6:4-9, Deut 11:13-21, Num 15:37-41)",
          postureAndPractice: "Right hand placed gently over the eyes during the opening verse to shut out distractions and concentrate entirely on God's Oneness.",
          significance: "The supreme monotheistic proclamation of Judaism, declaring that the Creator of all existence is utterly One and to be loved with all heart, soul, and might.",
          sharedAbrahamicEcho: "Direct theological sibling to the Islamic Shahadah ('La ilaha illallah') and cited by Jesus as the First and Greatest Commandment (Mark 12:29).",
          samplePrayerLine: {
            text: "שְׁמַע יִשְׂרָאֵל יְהוָה אֱלֹהֵינוּ יְהוָה אֶחָד",
            transliteration: "Shema Yisrael, Adonai Eloheinu, Adonai Echad",
            translation: "Hear, O Israel: The Lord is our God, the Lord is One."
          },
          virtues: [
            "Centers the mind upon pure monotheism twice every day",
            "Teaches wholehearted love of God through inward kavanah (intention)",
            "Forms the final words of devotion across centuries of Jewish life"
          ],
          keyReference: {
            text: "Hear, O Israel: The Lord our God, the Lord is One. And you shall love the Lord your God with all your heart, with all your soul, and with all your might.",
            source: "Deuteronomy 6:4–5"
          }
        },
        {
          id: "amidah",
          name: "The Amidah (Shemoneh Esrei)",
          nativeName: "עֲמִידָה",
          tradition: "judaism",
          worshipMode: "posture-submission",
          meaning: "The Standing Prayer / Eighteen Benedictions",
          etymology: "From Hebrew amad (עָמַד), meaning to stand attentively before a Sovereign.",
          timingPeriod: "noon",
          generalTiming: "The quiet heart of every Shacharit, Mincha, and Maariv service throughout the day.",
          approxWindow: "Morning, Afternoon & Evening",
          solarPosition: "Core of all three daily liturgical hours",
          rakatsDescription: "19 blessings on weekdays (Praise, Petition, Thanksgiving); 7 blessings on Shabbat and Festivals",
          postureAndPractice: "Three steps forward as if entering the royal court; feet together, facing Jerusalem; four formal bows (at Avot and Modim); three steps back bowing left, right, and center for peace.",
          significance: "Modeled after Hannah's silent heartfelt prayer (1 Samuel 1), whispered aloud only to oneself as an intimate audience with the God of Abraham, Isaac, and Jacob.",
          sharedAbrahamicEcho: "Opens with 'God of Abraham, God of Isaac, God of Jacob' and weaves standing and bowing just as Islamic Salah weaves Qiyam and Ruku.",
          samplePrayerLine: {
            text: "אֲדֹנָי שְׂפָתַי תִּפְתָּח וּפִי יַגִּיד תְּהִלָּתֶךָ",
            transliteration: "Adonai sefatai tiftach, u'fi yagid tehilatecha",
            translation: "O Lord, open my lips, and my mouth shall declare Your praise."
          },
          virtues: [
            "Balances three stages of worship: awe-filled praise, humble request, and gratitude",
            "Invokes the covenant of the Patriarchs in its very first blessing",
            "Cultivates silent, unhurried inward concentration"
          ],
          keyReference: {
            text: "Hannah was speaking in her heart; only her lips moved, and her voice was not heard.",
            source: "1 Samuel 1:13 · Psalm 51:15"
          }
        }
      ]
    },
    voluntary: {
      id: "voluntary",
      title: "Psalms, Blessings & Contemplative Worship",
      nativeTitle: "בְּרָכוֹת, תְּהִלִּים וְהִתְבּוֹדְדוּת",
      subtitle: "Awakening Gratitude, Musical Praise & Solitary Devotion",
      badge: "Devotional & Praise",
      description: "Personal blessings, biblical psalms, Sabbath songs, and silent heart-to-heart prayer woven through ordinary moments of life.",
      prayers: [
        {
          id: "modeh-ani",
          name: "Modeh Ani",
          nativeName: "מוֹדֶה אֲנִי",
          tradition: "judaism",
          worshipMode: "praise-thanksgiving",
          meaning: "I Give Thanks Before You",
          etymology: "From Hebrew hodah (הוֹדָה), meaning both to give thanks and to acknowledge truthfully.",
          timingPeriod: "dawn",
          generalTiming: "Whispered in the very first conscious seconds upon opening one's eyes, while still in bed.",
          approxWindow: "Upon Waking (pre-dawn or morning)",
          solarPosition: "First waking breath of the day",
          rakatsDescription: "Single concise 12-word Hebrew verse of awakening gratitude",
          postureAndPractice: "Spoken before rising or washing hands, as the opening word of thanksgiving precedes even physical ritual.",
          significance: "Recognizes sleep as a gentle entrusting of the soul to God and waking as a renewed gift of mercy.",
          sharedAbrahamicEcho: "Echoes the Islamic awakening supplication ('Alhamdulillahilladhi ahyana...') and Christian morning praise.",
          samplePrayerLine: {
            text: "מוֹדֶה אֲנִי לְפָנֶיךָ מֶלֶךְ חַי וְקַיָּם שֶׁהֶחֱזַרְתָּ בִּי נִשְׁמָתִי בְּחֶמְלָה",
            transliteration: "Modeh ani lefanecha Melech chai v'kayam, she'hechezarta bi nishmati b'chemlah",
            translation: "I offer thanks before You, living and eternal King, for You have mercifully restored my soul within me; great is Your faithfulness."
          },
          virtues: [
            "Trains the first waking thought toward wonder and gratitude rather than anxiety",
            "Requires no book, sanctuary, or formal setting"
          ],
          keyReference: {
            text: "They are new every morning; great is Your faithfulness.",
            source: "Lamentations 3:23"
          }
        },
        {
          id: "hallel-psalms",
          name: "Pesukei d'Zimra & Hallel",
          nativeName: "פְּסוּקֵי דְזִמְרָא וְהַלֵּל",
          tradition: "judaism",
          worshipMode: "psalms-recitation",
          meaning: "Verses of Song & Joyful Praise",
          etymology: "From zimrah (זִמְרָה — melody/song) and hallel (הַלֵּל — radiant praise, root of Hallelujah).",
          timingPeriod: "morning",
          generalTiming: "Chanted daily as warm-up praise during morning prayer (Pesukei d'Zimra) and festively on New Moons and major holidays (Hallel).",
          approxWindow: "06:30 AM – 10:00 AM",
          solarPosition: "Morning light and festival assemblies",
          rakatsDescription: "Psalms 145–150 daily; Psalms 113–118 on joyous festivals",
          postureAndPractice: "Sung aloud in congregation or chanted rhythmically with melody; standing during Hallel.",
          significance: "Prepares the heart like tuning a musical instrument—magnifying God's artistry in nature, history, and liberation before asking for anything.",
          sharedAbrahamicEcho: "Shares Psalms 148–150 directly with Christian Lauds and shares the rhythmic praise spirit of Islamic Tasbih and Hamd.",
          samplePrayerLine: {
            text: "כֹּל הַנְּשָׁמָה תְּהַלֵּל יָהּ הַלְלוּיָהּ",
            transliteration: "Kol haneshamah tehalel Yah, Halleluyah",
            translation: "Let every living breath praise the Lord! Hallelujah!"
          },
          virtues: [
            "Elevates mood from routine into poetic wonder and musical joy",
            "Recalls God's wonders across sea, sky, and human deliverance"
          ],
          keyReference: {
            text: "Praise Him with trumpet sound; praise Him with lute and harp... Let everything that has breath praise the Lord.",
            source: "Psalm 150:3–6"
          }
        },
        {
          id: "tehillim",
          name: "Tehillim (Reciting Psalms)",
          nativeName: "אֲמִירַת תְּהִלִּים",
          tradition: "judaism",
          worshipMode: "psalms-recitation",
          meaning: "Praises — The Songbook of King David",
          etymology: "From Hebrew tehillah (תְּהִלָּה), meaning song of praise or renown.",
          timingPeriod: "anytime",
          generalTiming: "Recited at any hour of day or night—especially in times of thanksgiving, distress, healing, or quiet midnight study.",
          approxWindow: "Any Hour (Day or Night)",
          solarPosition: "Continuous devotional accompaniment",
          rakatsDescription: "150 Psalms divided across 7 days of the week or 30 days of the month",
          postureAndPractice: "Often chanted softly with gentle swaying (shuckling), turning emotion directly into sacred poetry.",
          significance: "Gives voice to every human state—awe, grief, repentance, longing, and triumph—while anchoring them in unshakeable trust in God.",
          sharedAbrahamicEcho: "The Psalms (Zabur in Islam, Psalter in Christianity) remain the single most widely prayed shared book of poetry across all three faiths.",
          samplePrayerLine: {
            text: "יְהוָה רֹעִי לֹא אֶחְסָר",
            transliteration: "Adonai ro'i lo echsar",
            translation: "The Lord is my shepherd; I shall not want."
          },
          virtues: [
            "Provides sacred words when personal words fail in sorrow or joy",
            "Unites generations across centuries with identical ancient verses"
          ],
          keyReference: {
            text: "Even though I walk through the valley of the shadow of death, I will fear no evil, for You are with me.",
            source: "Psalm 23:4"
          }
        },
        {
          id: "birkat-hamazon",
          name: "Birkat Hamazon & Berakhot",
          nativeName: "בִּרְכַּת הַמָּזוֹן",
          tradition: "judaism",
          worshipMode: "praise-thanksgiving",
          meaning: "Blessing of Sustenance & Everyday Wonders",
          etymology: "From berakhah (בְּרָכָה), meaning blessing—derived from the same root as 'knee' (bowing in gratitude).",
          timingPeriod: "noon",
          generalTiming: "Spoken immediately before and after meals, as well as upon seeing lightning, smelling fragrance, or hearing good news.",
          approxWindow: "Mealtimes & Daily Moments",
          solarPosition: "Woven into ordinary daytime life",
          rakatsDescription: "Four core blessings thanking God for food, the earth, Jerusalem, and divine goodness",
          postureAndPractice: "Seated around the table where the meal was shared, often sung communally in cheerful harmony.",
          significance: "Transforms eating and sensory pleasure from mere biology into conscious partnership and gratitude toward the Provider.",
          sharedAbrahamicEcho: "Parallels Christian Grace Before/After Meals and the Islamic 'Bismillah' before eating and 'Alhamdulillah' afterward.",
          samplePrayerLine: {
            text: "בָּרוּךְ אַתָּה יְהוָה אֱלֹהֵינוּ מֶלֶךְ הָעוֹלָם הַזָּן אֶת הָעוֹלָם כֻּלּוֹ בְּטוּבוֹ",
            transliteration: "Baruch atah Adonai Eloheinu Melech ha'olam, hazan et ha'olam kulo b'tuvo",
            translation: "Blessed are You, Lord our God, King of the universe, who nourishes the entire world with goodness."
          },
          virtues: [
            "Cultivates mindfulness of the 100 daily blessings tradition",
            "Turns every dinner table into a sanctuary of hospitality and thanks"
          ],
          keyReference: {
            text: "And you shall eat and be satisfied, and you shall bless the Lord your God for the good land He has given you.",
            source: "Deuteronomy 8:10"
          }
        },
        {
          id: "hitbodedut",
          name: "Hitbodedut",
          nativeName: "הִתְבּוֹדְדוּת",
          tradition: "judaism",
          worshipMode: "contemplation-vigil",
          meaning: "Self-Seclusion / Intimate Conversation with God",
          etymology: "From Hebrew boded (בּוֹדֵד), meaning solitary, set apart in quiet focus.",
          timingPeriod: "night",
          generalTiming: "Often practiced in the silence of late night or walking quietly outdoors in nature, ideally for an unhurried span daily.",
          approxWindow: "Quiet Night or Solitary Walk",
          solarPosition: "Nocturnal stillness or secluded dawn",
          rakatsDescription: "Unscripted, spontaneous prayer spoken in one's native everyday language",
          postureAndPractice: "Speaking aloud softly or silently as to a closest trusted friend, laying bare joys, doubts, and hopes.",
          significance: "Rooted in the Patriarchs' solitude in fields and hills, and popularized by Hasidic masters (notably Rabbi Nachman of Breslov), balancing fixed liturgy with unfiltered heart-talk.",
          sharedAbrahamicEcho: "Closely akin to Islamic Du'a/Munajat and Christian contemplative prayer in the desert tradition.",
          samplePrayerLine: {
            text: "רִבּוֹנוֹ שֶׁל עוֹלָם",
            transliteration: "Ribbono shel Olam...",
            translation: "Master of the Universe, hear the unspoken words of my heart in this quiet hour."
          },
          virtues: [
            "Removes formality so the soul speaks with total honesty",
            "Deepens emotional intimacy alongside structured daily liturgy"
          ],
          keyReference: {
            text: "Pour out your heart like water before the presence of the Lord.",
            source: "Lamentations 2:19"
          }
        },
        {
          id: "kabbalat-shabbat",
          name: "Kabbalat Shabbat",
          nativeName: "קַבָּלַת שַׁבָּת",
          tradition: "judaism",
          worshipMode: "praise-thanksgiving",
          meaning: "Welcoming the Sabbath Rest",
          etymology: "From kabbalah (קַבָּלָה — receiving/welcoming) and Shabbat (שַׁבָּת — ceasing/sacred rest).",
          timingPeriod: "sunset",
          generalTiming: "Friday evening just before sunset as the workweek ends and Sabbath candles are kindled.",
          approxWindow: "Friday Sunset (~18 min before dusk)",
          solarPosition: "Sinking sun ushering in the seventh day",
          rakatsDescription: "Six Psalms (95–99 & 29), the mystical hymn Lecha Dodi, and Psalm 92",
          postureAndPractice: "Singing with warm melodies; turning toward the western doorway at the final stanza to greet the Sabbath peace.",
          significance: "Sanctifies time itself as a sanctuary—celebrating Creation's completion and freeing human beings from endless labor.",
          sharedAbrahamicEcho: "Celebrates the weekly sacred rhythm alongside Islamic Jumu'ah (Friday assembly) and Christian Sunday worship.",
          samplePrayerLine: {
            text: "לְכָה דוֹדִי לִקְרַאת כַּלָּה פְּנֵי שַׁבָּת נְקַבְּלָה",
            transliteration: "Lecha dodi likrat kallah, p'nei Shabbat nekablah",
            translation: "Come, my beloved, to meet the bride; let us welcome the presence of the Sabbath."
          },
          virtues: [
            "Marks a joyful boundary between anxious productivity and sacred rest",
            "Unites family and community around candlelight, song, and peace"
          ],
          keyReference: {
            text: "Remember the Sabbath day, to keep it holy... It is good to give thanks to the Lord, and to sing praises to Your name.",
            source: "Exodus 20:8 · Psalm 92:1"
          }
        }
      ]
    }
  }
};
