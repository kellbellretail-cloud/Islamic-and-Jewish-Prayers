import { PrayerDataset } from '../types';

export const christianHoursData: PrayerDataset = {
  title: "Christian Liturgy of the Hours & Contemplative Praise",
  tradition: "Christianity",
  description: "From the ancient monastic Liturgy of the Hours and the Lord's Prayer to sung hymns, Lectio Divina, and unceasing prayer of the heart.",
  version: "1.0.0",
  lists: {
    obligatory: {
      id: "obligatory",
      title: "Major Canonical Hours & Core Prayers",
      nativeTitle: "Horae Maiores · Pater Noster",
      subtitle: "Hinge Prayers of Morning & Evening, Night Watch & the Model Prayer",
      badge: "Canonical & Core",
      description: "The foundational daily pillars of Christian liturgical worship—sanctifying sunrise, sunset, night watch, and Jesus's own model prayer.",
      prayers: [
        {
          id: "lauds",
          name: "Lauds (Morning Prayer)",
          nativeName: "Laudes Matutinae",
          tradition: "christianity",
          worshipMode: "liturgical-hours",
          meaning: "Praises — Consecrating First Light",
          etymology: "From Latin laus/laudis, referring to the traditional praise psalms (Psalms 148–150) sung at dawn.",
          timingPeriod: "dawn",
          generalTiming: "At daybreak as light emerges in the east, consecrating the day's first thoughts and deeds.",
          approxWindow: "06:00 AM – 07:30 AM",
          solarPosition: "Sunrise and awakening of creation",
          rakatsDescription: "Invitatory, Morning Hymn, Two Psalms & Old Testament Canticle, Canticle of Zechariah (Benedictus), Lord's Prayer",
          postureAndPractice: "Standing in choir or facing east (Ad Orientem), chanting responsively in alternating verses.",
          significance: "Greets the dawn light as an emblem of resurrection and divine faithfulness, joining creation in morning praise.",
          sharedAbrahamicEcho: "Directly echoes Jewish Shacharit (including the shared Psalms 148–150) and Islamic Fajr in offering the first waking hour to God.",
          samplePrayerLine: {
            text: "Domine, labia mea aperies, et os meum annuntiabit laudem tuam.",
            transliteration: "Domine, labia mea aperies...",
            translation: "O Lord, open my lips, and my mouth shall declare Your praise."
          },
          virtues: [
            "Consecrates the dawn before daily work begins",
            "Recalls Zechariah's prophecy of 'the Tender Mercy of our God, whereby the Dawn from on high shall visit us'",
            "Unites human voice with morning creation"
          ],
          keyReference: {
            text: "Through the tender mercy of our God, whereby the dayspring from on high hath visited us.",
            source: "Canticle of Zechariah (Luke 1:78)"
          }
        },
        {
          id: "vespers",
          name: "Vespers (Evening Prayer)",
          nativeName: "Vesperae · Lucernarium",
          tradition: "christianity",
          worshipMode: "liturgical-hours",
          meaning: "Evening — The Lighting of the Lamps",
          etymology: "From Latin vesper and Greek hesperos (evening star), paired with the ancient lucernarium (evening lamp-lighting).",
          timingPeriod: "sunset",
          generalTiming: "At eventide when the sun sets and the day's labor draws to a close.",
          approxWindow: "05:30 PM – 07:00 PM",
          solarPosition: "Sunset and evening twilight",
          rakatsDescription: "Lamp-Lighting Hymn (Phos Hilaron), Two Psalms, New Testament Canticle, Magnificat, Intercessions",
          postureAndPractice: "Standing as evening lamps or candles are lit; incense sometimes offered like the evening Temple incense of Psalm 141.",
          significance: "Thanksgiving for the day's grace and remembrance of the ancient evening sacrifice as dusk settles.",
          sharedAbrahamicEcho: "Parallels Jewish Kabbalat Shabbat/Maariv candle lighting and Islamic Maghrib at the exact threshold of sunset.",
          samplePrayerLine: {
            text: "Φῶς ἱλαρὸν ἁγίας δόξης ἀθανάτου Πατρός",
            transliteration: "Phos Hilaron hagias doxes",
            translation: "O Gladsome Light of the holy glory of the immortal Father, heavenly, holy, blessed."
          },
          virtues: [
            "Chants Psalm 141: 'Let my prayer rise before You like incense'",
            "Recites Mary's Magnificat praising God who lifts up the humble",
            "Transitions gracefully from daytime effort to evening peace"
          ],
          keyReference: {
            text: "Let my prayer be set forth in thy sight as the incense, and let the lifting up of my hands be an evening sacrifice.",
            source: "Psalm 141:2"
          }
        },
        {
          id: "matins",
          name: "Matins / Vigils (Office of Readings)",
          nativeName: "Officium Lectionis · Vigiliae",
          tradition: "christianity",
          worshipMode: "contemplation-vigil",
          meaning: "Night Watch — Listening in Silence",
          etymology: "From Latin vigilia (watch kept through the night) and matutinum (before morning).",
          timingPeriod: "night",
          generalTiming: "Kept during the quiet watch of the night or before first light.",
          approxWindow: "Midnight – 04:30 AM",
          solarPosition: "Deep nocturnal stillness before dawn",
          rakatsDescription: "Hymn, Three Psalms, Long Biblical Reading, Patristic Commentary, Te Deum on feast days",
          postureAndPractice: "Alternating between standing for psalms and seated attentive listening during extended scriptural readings.",
          significance: "Embodies the watchful servant keeping lamp lit through the dark hours in unhurried meditation on Scripture.",
          sharedAbrahamicEcho: "Mirrors Islamic Tahajjud and Jewish Tikkun Chatzot (midnight vigil) in seeking God in the quietest third of the night.",
          samplePrayerLine: {
            text: "Media nocte surgebam ad confitendum tibi super iudicia iustificationis tuae.",
            transliteration: "Media nocte surgebam...",
            translation: "At midnight I rise to give thanks to You because of Your righteous decrees."
          },
          virtues: [
            "Immerses the mind deeply in Scripture and historical Christian wisdom",
            "Cultivates patience and quiet watchfulness in darkness"
          ],
          keyReference: {
            text: "At midnight I will rise to give thanks unto thee because of thy righteous judgments.",
            source: "Psalm 119:62"
          }
        },
        {
          id: "lords-prayer",
          name: "The Lord's Prayer (Pater Noster)",
          nativeName: "Pater Noster · Πάτερ ἡμῶν",
          tradition: "christianity",
          worshipMode: "praise-thanksgiving",
          meaning: "Our Father — The Archetypal Christian Prayer",
          etymology: "Taught directly by Jesus in Aramaic/Greek in the Sermon on the Mount (Matthew 6) and Luke 11.",
          timingPeriod: "anytime",
          generalTiming: "Prayed across all Christian traditions—at every Liturgy of the Hours, Sunday worship, and personal daily devotion (historically three times daily in the Didache).",
          approxWindow: "Morning, Noon, Evening & Gatherings",
          solarPosition: "Woven through every sacred hour",
          rakatsDescription: "Address ('Our Father in Heaven'), three God-centered praises ('Hallowed be Thy name'), and four human petitions (Bread, Forgiveness, Deliverance)",
          postureAndPractice: "Often prayed standing with hands lifted in the ancient Orans posture, kneeling in penitence, or holding hands in community.",
          significance: "Draws directly from Jewish Kaddish motifs ('May His great name be magnified and sanctified'), placing reverence for God's name and kingdom before personal need.",
          sharedAbrahamicEcho: "Deeply resonates with the Jewish Kaddish ('Hallowed be Thy Name') and Islamic Al-Fatihah (praise of the Lord of all worlds followed by guidance and mercy).",
          samplePrayerLine: {
            text: "Πάτερ ἡμῶν ὁ ἐν τοῖς οὐρανοῖς· ἁγιασθήτω τὸ ὄνομά σου",
            transliteration: "Pater hemon ho en tois ouranois, hagiastheto to onoma sou",
            translation: "Our Father who art in heaven, hallowed be Thy name; Thy kingdom come, Thy will be done."
          },
          virtues: [
            "Begins with adoration and surrender before making any earthly request",
            "Binds prayer directly to forgiving one's neighbor",
            "Unites virtually every Christian denomination worldwide"
          ],
          keyReference: {
            text: "After this manner therefore pray ye: Our Father which art in heaven, Hallowed be thy name.",
            source: "Matthew 6:9–13"
          }
        }
      ]
    },
    voluntary: {
      id: "voluntary",
      title: "Daytime Hours, Contemplation & Sung Praise",
      nativeTitle: "Horae Minores · Lectio Divina · Hesychasm",
      subtitle: "Punctuating the Workday, Sacred Reading & Breath Prayer of the Heart",
      badge: "Hours & Devotion",
      description: "Brief daytime hours, meditative scripture reading, unceasing heart-prayer, and choral hymns of praise.",
      prayers: [
        {
          id: "terce",
          name: "Terce (Mid-Morning / 3rd Hour)",
          nativeName: "Tertia",
          tradition: "christianity",
          worshipMode: "liturgical-hours",
          meaning: "The Third Hour — Invocation of the Spirit",
          etymology: "From Latin tertia (third daylight hour counting from 6:00 AM).",
          timingPeriod: "morning",
          generalTiming: "Mid-morning around 9:00 AM as daily work gathers pace.",
          approxWindow: "09:00 AM – 10:00 AM",
          solarPosition: "Ascending morning sun",
          rakatsDescription: "Hymn (Veni Creator Spiritus), Three Psalms (often Psalm 119), Brief Reading, Closing Collect",
          postureAndPractice: "Brief standing pause from labor—five to ten minutes of quiet recollection.",
          significance: "Invokes the Spirit's wisdom over morning work and recalls Pentecost at the third hour.",
          sharedAbrahamicEcho: "Parallels Islamic Duha prayer in offering gratitude and seeking blessing during mid-morning labor.",
          samplePrayerLine: {
            text: "Veni, Creator Spiritus, mentes tuorum visita.",
            transliteration: "Veni, Creator Spiritus...",
            translation: "Come, Creator Spirit, visit the minds of Your servants."
          },
          virtues: [
            "Sanctifies intellectual and physical work mid-morning",
            "Re-centers hurried schedules toward peace"
          ],
          keyReference: {
            text: "Seeing it is but the third hour of the day...",
            source: "Acts 2:15"
          }
        },
        {
          id: "sext",
          name: "Sext (Midday / 6th Hour)",
          nativeName: "Sexta",
          tradition: "christianity",
          worshipMode: "liturgical-hours",
          meaning: "The Sixth Hour — Midday Meridian",
          etymology: "From Latin sexta (sixth daylight hour at high noon).",
          timingPeriod: "noon",
          generalTiming: "At solar noon when the sun stands at its peak.",
          approxWindow: "12:00 PM – 01:00 PM",
          solarPosition: "Solar zenith at midday",
          rakatsDescription: "Hymn, Three Psalms, Short Scripture Verse, Midday Collect",
          postureAndPractice: "Stepping away briefly from midday commerce or meals to stand in quiet prayer.",
          significance: "Recalls Peter's noon prayer on the rooftop (Acts 10) and the noon hour of the Cross.",
          sharedAbrahamicEcho: "Matches the solar meridian timing of Islamic Dhuhr prayer.",
          samplePrayerLine: {
            text: "Rector potens, verax Deus, qui temperas rerum vices.",
            transliteration: "Rector potens, verax Deus...",
            translation: "O mighty Ruler, true God, who orders all the seasons of time, brighten midday with calm."
          },
          virtues: [
            "Offers a restorative midpoint pause in the heat of the day",
            "Honors the tradition of praying at noon alongside Daniel and the Apostles"
          ],
          keyReference: {
            text: "Peter went up upon the housetop to pray about the sixth hour.",
            source: "Acts 10:9 · Psalm 55:17"
          }
        },
        {
          id: "none",
          name: "None (Afternoon / 9th Hour)",
          nativeName: "Nona",
          tradition: "christianity",
          worshipMode: "liturgical-hours",
          meaning: "The Ninth Hour — Afternoon Perseverance",
          etymology: "From Latin nona (ninth daylight hour, ~3:00 PM, linguistic origin of English 'noon').",
          timingPeriod: "afternoon",
          generalTiming: "Mid-afternoon as the sun slopes westward and energy wanes.",
          approxWindow: "03:00 PM – 04:00 PM",
          solarPosition: "Declining afternoon sun",
          rakatsDescription: "Hymn, Three Psalms, Short Scripture, Closing Prayer",
          postureAndPractice: "Quiet standing prayer echoing the Jerusalem Temple hour of afternoon sacrifice.",
          significance: "Remembered in Acts 3:1 as the 'hour of prayer' when Peter and John went up to the Temple at the ninth hour.",
          sharedAbrahamicEcho: "Directly continuous with Jewish Mincha (Temple afternoon offering hour) and aligned with Islamic Asr.",
          samplePrayerLine: {
            text: "Rerum, Deus, tenax vigor, immotus in te permanens.",
            transliteration: "Rerum, Deus, tenax vigor...",
            translation: "O God, unshaken strength of all creation, Yourself unmoved, guiding the hours of light."
          },
          virtues: [
            "Rooted directly in the Jerusalem Temple afternoon prayer hour",
            "Sustains endurance and mercy in late afternoon"
          ],
          keyReference: {
            text: "Now Peter and John went up together into the temple at the hour of prayer, being the ninth hour.",
            source: "Acts 3:1"
          }
        },
        {
          id: "compline",
          name: "Compline (Night Prayer)",
          nativeName: "Completorium",
          tradition: "christianity",
          worshipMode: "contemplation-vigil",
          meaning: "Completion — Entrusting the Night",
          etymology: "From Latin complere (to complete or fulfill the day's course).",
          timingPeriod: "night",
          generalTiming: "The final prayer before retiring to sleep; followed by the Great Silence until morning.",
          approxWindow: "09:00 PM – 11:00 PM",
          solarPosition: "Night darkness before rest",
          rakatsDescription: "Examination of Conscience, Hymn, Psalm 91, Canticle of Simeon (Nunc Dimittis), Night Blessing",
          postureAndPractice: "Often prayed in dim candlelight, concluding in unbroken nocturnal silence.",
          significance: "Reconciles the heart with God and neighbor before sleep, chanting Psalm 91's trust under the shelter of the Most High.",
          sharedAbrahamicEcho: "Parallels Jewish Bedtime Shema/Hashkiveinu and Islamic night supplications before sleep.",
          samplePrayerLine: {
            text: "Nunc dimittis servum tuum, Domine, secundum verbum tuum in pace.",
            transliteration: "Nunc dimittis servum tuum, Domine...",
            translation: "Lord, now let Your servant depart in peace, according to Your word."
          },
          virtues: [
            "Practices nightly self-reflection and forgiveness before resting",
            "Rests in the promise of Psalm 91 ('He who dwells in the shelter of the Most High')"
          ],
          keyReference: {
            text: "Into thine hand I commit my spirit: thou hast redeemed me, O Lord God of truth.",
            source: "Psalm 31:5 · Luke 2:29"
          }
        },
        {
          id: "lectio-divina",
          name: "Lectio Divina (Sacred Reading)",
          nativeName: "Lectio · Meditatio · Oratio · Contemplatio",
          tradition: "christianity",
          worshipMode: "psalms-recitation",
          meaning: "Divine Reading — Praying with Scripture",
          etymology: "From Latin lectio (reading slowly aloud) and divina (sacred), shaped by early desert monastics and Benedictine tradition.",
          timingPeriod: "morning",
          generalTiming: "Practiced in quiet unhurried intervals—commonly early morning or evening solitude.",
          approxWindow: "20–30 min in Quiet Solitude",
          solarPosition: "Unhurried morning or evening calm",
          rakatsDescription: "Four movements: Lectio (Read), Meditatio (Ponder), Oratio (Respond in prayer), Contemplatio (Rest silently)",
          postureAndPractice: "Seated calmly with an open Bible or Psalter, lingering over a single phrase until it turns into personal prayer.",
          significance: "Treats Scripture not as academic text to dissect rapidly, but as a living voice inviting dialogue and silent awe.",
          sharedAbrahamicEcho: "Closely resembles Jewish meditative Torah/Tehillim study and Islamic Tadabbur (slow, reflective Qur'anic recitation).",
          samplePrayerLine: {
            text: "Loquere, Domine, quia audit servus tuus.",
            transliteration: "Loquere, Domine...",
            translation: "Speak, Lord, for Your servant is listening."
          },
          virtues: [
            "Transforms reading into unhurried listening and quiet awe",
            "Requires no complex liturgy—only attentiveness and silence"
          ],
          keyReference: {
            text: "Speak, Lord; for thy servant heareth.",
            source: "1 Samuel 3:9 · Psalm 119:15"
          }
        },
        {
          id: "jesus-prayer",
          name: "The Jesus Prayer (Hesychasm)",
          nativeName: "Κύριε Ἰησοῦ Χριστέ, ἐλέησόν με",
          tradition: "christianity",
          worshipMode: "contemplation-vigil",
          meaning: "Unceasing Breath Prayer of the Heart",
          etymology: "From Greek hesychia (ἡσυχία — inner stillness), practiced with a knotted prayer rope (chotki / komboskini).",
          timingPeriod: "anytime",
          generalTiming: "Whispered rhythmically throughout the day, synchronized with natural breathing, or in deep night silence.",
          approxWindow: "Continuous / Any Hour",
          solarPosition: "Synchronized with breath at any hour",
          rakatsDescription: "Single brief invocation repeated gently on a 33- or 100-knot wool prayer rope",
          postureAndPractice: "Seated quietly with bowed head (or walking), uniting mind and heart with each slow inhale and exhale.",
          significance: "Answers St. Paul's counsel to 'pray without ceasing,' distilling praise, reverence, and mercy into a single humble phrase.",
          sharedAbrahamicEcho: "Deeply parallels Islamic Dhikr & Tasbih counted on beads (Misbaha) and Jewish contemplative mantra/kavanah.",
          samplePrayerLine: {
            text: "Κύριε Ἰησοῦ Χριστέ, Υἱὲ τοῦ Θεοῦ, ἐλέησόν με τὸν ἁμαρτωλόν.",
            transliteration: "Kyrie Iesou Christe, Huie tou Theou, eleison me...",
            translation: "Lord Jesus Christ, Son of God, have mercy on me."
          },
          virtues: [
            "Brings prayer out of distraction into continuous inward stillness",
            "Combines physical breath and tactile prayer rope with humility"
          ],
          keyReference: {
            text: "Pray without ceasing. In every thing give thanks.",
            source: "1 Thessalonians 5:17–18 · Luke 18:13"
          }
        },
        {
          id: "doxology-hymnody",
          name: "Doxology, Gloria & Choral Praise",
          nativeName: "Gloria in Excelsis · Te Deum",
          tradition: "christianity",
          worshipMode: "praise-thanksgiving",
          meaning: "Speaking Glory — Sung & Congregational Praise",
          etymology: "From Greek doxa (δόξα — glory/splendor) and logos (word), celebrating God's majesty through song and acclamation.",
          timingPeriod: "morning",
          generalTiming: "Sung during Sunday assemblies, festivals, morning worship, and contemporary praise gatherings.",
          approxWindow: "Sundays, Feasts & Praise Gatherings",
          solarPosition: "Communal morning & evening worship",
          rakatsDescription: "Hymns, Psalms, Antiphons, Gloria Patri, Sanctus ('Holy, Holy, Holy'), and uplifting congregational song",
          postureAndPractice: "Standing together in choir or congregation, voices united with organ, strings, or a cappella harmony; sometimes lifting hands in joy.",
          significance: "Channels the tradition of Miriam, David, and Isaiah's seraphim ('Holy, Holy, Holy is the Lord of Hosts') into collective musical adoration.",
          sharedAbrahamicEcho: "The 'Holy, Holy, Holy' (Sanctus) comes verbatim from Isaiah 6:3—the identical verse chanted in Jewish Kedushah!",
          samplePrayerLine: {
            text: "Sanctus, Sanctus, Sanctus Dominus Deus Sabaoth. Pleni sunt caeli et terra gloria tua.",
            transliteration: "Sanctus, Sanctus, Sanctus...",
            translation: "Holy, Holy, Holy, Lord God of Hosts. Heaven and earth are full of Your glory."
          },
          virtues: [
            "Unites community across generations through shared sacred melody",
            "Turns thanksgiving and awe into audible beauty"
          ],
          keyReference: {
            text: "Holy, holy, holy, is the Lord of hosts: the whole earth is full of his glory.",
            source: "Isaiah 6:3 · Revelation 4:8"
          }
        }
      ]
    }
  }
};
