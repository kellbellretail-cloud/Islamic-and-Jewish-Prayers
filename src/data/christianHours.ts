import { PrayerDataset } from '../types';

export const christianHoursData: PrayerDataset = {
  title: "Christian Liturgy of the Hours (The Divine Office)",
  tradition: "Christian Monastic & Canonical Tradition",
  description: "The two principal divisions of the daily Liturgy of the Hours: the Major Hours (the two hinge prayers of the day sanctifying morning and evening) and the Minor & Nocturnal Hours providing rhythm throughout labor and rest.",
  version: "1.0.0",
  lists: {
    obligatory: {
      id: "obligatory",
      title: "Major Hours (The Daily Hinges)",
      nativeTitle: "Horae Maiores (Laudes & Vesperae)",
      subtitle: "The Two Hinge Prayers Sanctifying Day & Night",
      badge: "Major Hours",
      description: "By the venerable tradition of the universal Church, Lauds as morning prayer and Vespers as evening prayer are the two hinges on which the daily Office turns.",
      prayers: [
        {
          id: "lauds",
          name: "Lauds (Morning Prayer)",
          nativeName: "Laudes Matutinae",
          meaning: "Praises / The Morning Song of Praise",
          etymology: "From Latin laus/laudis, referring to the traditional praise psalms (Psalms 148–150) sung at dawn.",
          timingPeriod: "dawn",
          generalTiming: "At daybreak as light emerges in the east, consecrating the day's first thoughts and deeds.",
          approxWindow: "06:00 AM – 07:00 AM",
          solarPosition: "Sunrise and awakening of the natural world",
          rakatsDescription: "Invitatory, Hymn, Psalms, Canticle of Zechariah (Benedictus), Intercessions, Lord's Prayer",
          significance: "Celebrates the Resurrection of Christ as the True Sun rising to illuminate humanity, dedicating the upcoming day's work to God.",
          virtues: [
            "Consecrates the dawn and recalls Christ's resurrection at first light",
            "Praises God in union with the waking creation",
            "Anchors the day with the Canticle of Zechariah"
          ],
          keyReference: {
            text: "Blessed be the Lord God of Israel; for he hath visited and redeemed his people.",
            source: "Canticle of Zechariah (Luke 1:68)"
          }
        },
        {
          id: "vespers",
          name: "Vespers (Evening Prayer)",
          nativeName: "Vesperae",
          meaning: "Evening / The Lighting of the Lamps",
          etymology: "From Latin vesper and Greek hesperos (evening star), associated with the lucernarium (lighting of evening lights).",
          timingPeriod: "sunset",
          generalTiming: "At eventide when the sun begins to set and the daily work is brought to completion.",
          approxWindow: "05:30 PM – 06:45 PM",
          solarPosition: "Sunset and initial dusk",
          rakatsDescription: "Introductory verse, Hymn, Two Psalms, New Testament Canticle, Magnificat, Intercessions",
          significance: "Thanksgiving for the graces received during the day, remembering the sacrifice of the Cross at eventide.",
          virtues: [
            "Thanksgiving for all gifts and labors experienced during the daylight",
            "Recitation of the Virgin Mary's Canticle (Magnificat)",
            "Lighting of the evening lamp as symbol of Christ, the Never-Failing Light"
          ],
          keyReference: {
            text: "My soul doth magnify the Lord, and my spirit hath rejoiced in God my Saviour.",
            source: "The Magnificat (Luke 1:46-47)"
          }
        },
        {
          id: "matins",
          name: "Office of Readings (Matins / Vigils)",
          nativeName: "Officium Lectionis / Vigiliae",
          meaning: "Night Watch / Readings in the Silence",
          etymology: "From Latin matutinum (of the morning) or vigilia (night watch kept by guards).",
          timingPeriod: "night",
          generalTiming: "During the quiet of the night or early dawn, before the morning duties begin.",
          approxWindow: "Midnight – 04:00 AM (or whenever convenient)",
          solarPosition: "Nocturnal quiet before the rising of the sun",
          rakatsDescription: "Hymn, 3 Psalms, Biblical reading with responsory, Patristic reading, Te Deum on feast days",
          significance: "Deep meditative contemplation through substantial readings from Scripture and the Church Fathers in unbroken stillness.",
          virtues: [
            "Fosters profound immersion in Sacred Scripture and patristic wisdom",
            "The watchfulness of faithful servants awaiting their Master's return"
          ],
          keyReference: {
            text: "At midnight I will rise to give thanks unto thee because of thy righteous judgments.",
            source: "Psalm 119:62"
          }
        }
      ]
    },
    voluntary: {
      id: "voluntary",
      title: "Minor & Nocturnal Hours",
      nativeTitle: "Horae Minores & Completorium",
      subtitle: "The Daytime Rhythm & Night Rest (Terce, Sext, None, Compline)",
      badge: "Minor Hours",
      description: "Brief prayers punctuating the workday at the third, sixth, and ninth hours according to Roman timekeeping, ending with Compline before rest.",
      prayers: [
        {
          id: "terce",
          name: "Terce (Mid-Morning / 3rd Hour)",
          nativeName: "Tertia",
          meaning: "The Third Hour (approx. 9 AM)",
          etymology: "From Latin tertia (third hour of the daylight counting from 6 AM).",
          timingPeriod: "morning",
          generalTiming: "Mid-morning, traditionally associated with 9:00 AM.",
          approxWindow: "09:00 AM – 10:00 AM",
          solarPosition: "Ascending morning sun",
          rakatsDescription: "Hymn to the Holy Spirit, 3 Psalms, Brief Scripture, Closing prayer",
          significance: "Recalls the descent of the Holy Spirit upon the Apostles on Pentecost Sunday at the third hour.",
          virtues: [
            "Invocation of the Holy Spirit to guide wisdom throughout the workday",
            "Recalls the morning trial of Christ before Pilate"
          ],
          keyReference: {
            text: "For these are not drunken, as ye suppose, seeing it is but the third hour of the day.",
            source: "Acts of the Apostles 2:15"
          }
        },
        {
          id: "sext",
          name: "Sext (Midday / 6th Hour)",
          nativeName: "Sexta",
          meaning: "The Sixth Hour (approx. 12 Noon)",
          etymology: "From Latin sexta (sixth daylight hour, solar meridian).",
          timingPeriod: "noon",
          generalTiming: "At solar midday when the sun reaches maximum brilliance and heat.",
          approxWindow: "12:00 PM – 01:00 PM",
          solarPosition: "Solar zenith and midpoint of daily toil",
          rakatsDescription: "Hymn, 3 Psalms, Short Reading, Midday collect",
          significance: "Remembers the crucifixion of Christ raised upon the cross at noon as darkness covered the earth.",
          virtues: [
            "Sanctifies the midpoint of daily work and provides a moment of spiritual refreshment",
            "Contemplation of the Cross amid worldly hustle"
          ],
          keyReference: {
            text: "Now from the sixth hour there was darkness over all the land unto the ninth hour.",
            source: "Matthew 27:45"
          }
        },
        {
          id: "none",
          name: "None (Afternoon / 9th Hour)",
          nativeName: "Nona",
          meaning: "The Ninth Hour (approx. 3 PM)",
          etymology: "From Latin nona (ninth daylight hour, origin of English 'noon').",
          timingPeriod: "afternoon",
          generalTiming: "Mid-afternoon, traditionally 3:00 PM.",
          approxWindow: "03:00 PM – 04:00 PM",
          solarPosition: "Declining afternoon sun",
          rakatsDescription: "Hymn, 3 Psalms, Short Reading, Closing collect",
          significance: "Commemorates the hour of the death of Christ upon the Cross (The Hour of Mercy).",
          virtues: [
            "Memorial of Christ breathing his last and giving up his spirit",
            "Perseverance through the late afternoon fatigue"
          ],
          keyReference: {
            text: "And about the ninth hour Jesus cried with a loud voice... and yielded up the ghost.",
            source: "Matthew 27:46, 50"
          }
        },
        {
          id: "compline",
          name: "Compline (Night Prayer)",
          nativeName: "Completorium",
          meaning: "Completion / The Closing of the Day",
          etymology: "From Latin complere (to complete, fulfill the day's course).",
          timingPeriod: "night",
          generalTiming: "The last prayer of the day before retiring to bed at night.",
          approxWindow: "09:00 PM – 11:00 PM",
          solarPosition: "Night darkness and stillness before sleep",
          rakatsDescription: "Examination of conscience, Hymn, Psalm (Ps 91), Canticle of Simeon (Nunc Dimittis), Marian Antiphon",
          significance: "Entrusts the resting body and soul to God's hands, asking for a peaceful night and a holy death.",
          virtues: [
            "Nightly examination of conscience and seeking forgiveness before sleep",
            "Sung Canticle of Simeon: 'Lord, now lettest thou thy servant depart in peace'",
            "Traditional Marian antiphon (Salve Regina / Alma Redemptoris)"
          ],
          keyReference: {
            text: "Into thy hands, O Lord, I commend my spirit: for thou hast redeemed me, O Lord, thou God of truth.",
            source: "Psalm 31:5 / Compline Responsory"
          }
        }
      ]
    }
  }
};
