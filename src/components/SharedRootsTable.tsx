import { comparativeRows } from '../data/abrahamicOverview';

export function SharedRootsTable() {
  return (
    <section
      id="shared-roots"
      className="border-t border-[#E4DDD0] bg-[#FCFBF8]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
        <div className="max-w-2xl mb-8">
          <p className="text-xs uppercase tracking-[0.16em] text-stone-500 font-medium mb-1.5">
            04 / Comparative Heritage
          </p>
          <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-stone-900 tracking-tight text-balance">
            Shared Roots Across Judaism, Christianity &amp; Islam
          </h2>
          <p className="mt-3 text-sm text-stone-600 leading-relaxed">
            Though liturgies, languages, and sacred directions differ, six
            enduring devotional patterns reappear across all three Abrahamic
            traditions.
          </p>
        </div>

        <div className="overflow-x-auto border border-[#E4DDD0] rounded-xl bg-white">
          <table className="w-full text-left border-collapse min-w-[720px]">
            <thead>
              <tr className="border-b border-[#E4DDD0] bg-[#F8F5EF]">
                <th className="py-3.5 px-5 text-xs font-semibold uppercase tracking-wider text-stone-600 w-1/5">
                  Devotional Act
                </th>
                <th className="py-3.5 px-5 text-xs font-semibold uppercase tracking-wider text-blue-900 w-[26.6%]">
                  Judaism
                </th>
                <th className="py-3.5 px-5 text-xs font-semibold uppercase tracking-wider text-amber-900 w-[26.6%]">
                  Christianity
                </th>
                <th className="py-3.5 px-5 text-xs font-semibold uppercase tracking-wider text-emerald-900 w-[26.6%]">
                  Islam
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E4DDD0] text-sm text-stone-700">
              {comparativeRows.map((row) => (
                <tr key={row.theme} className="hover:bg-[#F8F5EF]/50 transition-colors">
                  <td className="py-4 px-5 font-serif text-base font-semibold text-stone-900 align-top">
                    {row.theme}
                  </td>
                  <td className="py-4 px-5 text-xs sm:text-sm leading-relaxed align-top">
                    {row.judaism}
                  </td>
                  <td className="py-4 px-5 text-xs sm:text-sm leading-relaxed align-top">
                    {row.christianity}
                  </td>
                  <td className="py-4 px-5 text-xs sm:text-sm leading-relaxed align-top">
                    {row.islam}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}
