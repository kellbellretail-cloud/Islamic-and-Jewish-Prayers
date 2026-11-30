import { useEffect, useState } from 'react';
import { ArrowDownRight, Compass, Sun, Moon } from 'lucide-react';
import heroSanctuaryImg from '../assets/images/hero_abrahamic_sanctuary_1795949245451.jpg';

interface HeroSectionProps {
  completedCount: number;
  totalPrayersCount: number;
}

export function HeroSection({
  completedCount,
  totalPrayersCount,
}: HeroSectionProps) {
  const [now, setNow] = useState<Date>(new Date());
  const [imgFailed, setImgFailed] = useState(false);

  useEffect(() => {
    const timer = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  const hour = now.getHours();
  const solarPhase =
    hour >= 4 && hour < 6
      ? 'Dawn Watch'
      : hour >= 6 && hour < 11
      ? 'Morning Light'
      : hour >= 11 && hour < 14
      ? 'Solar Noon'
      : hour >= 14 && hour < 17
      ? 'Afternoon Hours'
      : hour >= 17 && hour < 20
      ? 'Sunset & Dusk'
      : 'Night Vigil';

  const isDaylight = hour >= 6 && hour < 19;
  const formattedClock = now.toLocaleTimeString([], {
    hour: '2-digit',
    minute: '2-digit',
  });

  return (
    <section
      id="top"
      className="border-b border-[#E4DDD0] bg-[#F8F5EF]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 lg:py-14">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
          {/* Left Editorial Column */}
          <div className="lg:col-span-6 flex flex-col justify-between">
            <div>
              <p className="text-xs uppercase tracking-[0.18em] text-stone-500 font-medium mb-4">
                Abrahamic Devotional Compendium <span aria-hidden="true">·</span> Judaism <span aria-hidden="true">·</span> Christianity <span aria-hidden="true">·</span> Islam
              </p>

              <h1 className="font-serif text-4xl sm:text-5xl lg:text-[3.5rem] font-semibold text-stone-900 leading-[1.06] tracking-tight text-balance max-w-xl">
                Different Ways to Praise &amp; Worship the God of Abraham
              </h1>

              <p className="mt-5 text-base text-stone-600 leading-relaxed max-w-prose">
                Across synagogues, churches, and mosques—and in quiet solitary
                fields and midnight chambers—the children of Abraham turn toward
                one Creator. Explore the sacred hours, psalms, blessings,
                silent vigils, and bodily postures that bind daily time to
                reverence.
              </p>
            </div>

            <div className="mt-8 pt-6 border-t border-[#E4DDD0] space-y-5">
              {/* Quiet unboxed live solar & progress bar */}
              <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-xs text-stone-600">
                <span className="inline-flex items-center gap-1.5 font-medium text-stone-800">
                  {isDaylight ? (
                    <Sun className="w-3.5 h-3.5 text-amber-700" />
                  ) : (
                    <Moon className="w-3.5 h-3.5 text-stone-600" />
                  )}
                  <span className="font-mono">{formattedClock}</span>
                </span>
                <span aria-hidden="true" className="text-stone-300">/</span>
                <span>Current Phase: <strong className="font-medium text-stone-800">{solarPhase}</strong></span>
                <span aria-hidden="true" className="text-stone-300">/</span>
                <span className="font-mono">
                  {completedCount} of {totalPrayersCount} practiced today
                </span>
              </div>

              {/* Action buttons */}
              <div className="flex flex-wrap items-center gap-3">
                <a
                  href="#prayer-directory"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-amber-900 hover:bg-amber-800 text-stone-50 text-sm font-medium transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-900"
                >
                  <span>Explore Daily Prayers</span>
                  <ArrowDownRight className="w-4 h-4" />
                </a>
                <a
                  href="#ways-of-worship"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg border border-stone-300 hover:border-stone-500 bg-white/70 hover:bg-white text-stone-800 text-sm font-medium transition-colors whitespace-nowrap shrink-0"
                >
                  <Compass className="w-4 h-4 text-amber-800" />
                  <span>Five Ways of Worship</span>
                </a>
              </div>
            </div>
          </div>

          {/* Right Photographic Plate */}
          <div className="lg:col-span-6 flex flex-col">
            <figure className="flex-1 flex flex-col">
              <div className="flex-1 min-h-[260px] lg:min-h-[380px] rounded-xl overflow-hidden border border-[#E4DDD0] bg-[#EBE6DF]">
                {!imgFailed ? (
                  <img
                    src={heroSanctuaryImg}
                    alt="Warm morning light falling across carved limestone arches and an ancient olive tree inside a peaceful Mediterranean courtyard"
                    referrerPolicy="no-referrer"
                    onError={() => setImgFailed(true)}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <div className="w-full h-full flex flex-col items-center justify-center p-8 text-center bg-gradient-to-br from-[#EFECE4] to-[#E3DCCE]">
                    <Compass className="w-10 h-10 text-amber-800 mb-3" />
                    <p className="font-serif text-xl text-stone-800">
                      Limestone Courtyard &amp; Olive Tree
                    </p>
                  </div>
                )}
              </div>
              <figcaption className="mt-2.5 text-xs font-serif italic text-stone-500">
                Fig. 1 — Dawn sunlight across ancient limestone arches and an olive tree, evoking the contemplative heritage shared by Judaism, Christianity, and Islam.
              </figcaption>
            </figure>
          </div>
        </div>
      </div>
    </section>
  );
}
