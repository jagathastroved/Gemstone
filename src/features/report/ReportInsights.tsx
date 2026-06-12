import { useNavigate } from 'react-router-dom';
import { ReportLayout } from '../../components/layout/ReportLayout';

export function ReportInsights() {
  const navigate = useNavigate();
  const leftContent = (
    <div className="max-w-md animate-fadeIn">
      <div className="text-[0.65rem] font-bold uppercase tracking-widest text-gold mb-4">Timing Matters</div>
      <h1 className="font-serif text-[3.5rem] font-bold text-navy leading-tight mb-4">Dasha & Transit Insights</h1>
      <p className="text-text text-lg mb-10">Planets shift. Your recommendation follows the celestial clock.</p>

      <div className="flex flex-col gap-5">
        {[
          ['Around 2020, your life direction likely shifted under Saturn mahadasha.', 'Saturn Mahadasha transition'],
          ['Saturn is one of the clearest support planets in your chart, so its themes show up repeatedly in work and life decisions.', 'Saturn support signature'],
          ['The chart values stable progress more than disruptive changes.', 'Chart evaluation'],
        ].map(([text, source], i) => (
          <div key={i} className="bg-white border border-[#E8E8E0] rounded-2xl p-5 shadow-sm relative pl-14">
            <div className="absolute left-5 top-5 w-6 h-6 rounded-full bg-gold text-white flex items-center justify-center text-xs font-bold shadow-sm">
              {i + 1}
            </div>
            <p className="text-navy text-[0.95rem] leading-relaxed mb-3">{text}</p>
            <div className="inline-flex items-center gap-1.5 bg-[#F5F5F0] text-text text-[0.65rem] px-2 py-1 rounded font-bold uppercase tracking-wider">
              <span>Source</span> <span className="font-normal normal-case">{source}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );

  const rightContent = (
    <div className="max-w-xl animate-stepIn py-8">
      <div className="bg-[#FFFDF9] border border-[#F0E6D2] rounded-3xl p-8 mb-8">
        <div className="text-[0.65rem] font-bold uppercase tracking-widest text-gold mb-6">Your 9-Gem Overview</div>

        <div className="grid grid-cols-3 gap-3 mb-8">
          {/* Row 1 */}
          <div className="bg-white rounded-xl border border-[#FFEAEA] p-3 flex items-center gap-3 shadow-sm">
            <div className="w-8 h-8 rounded-full bg-[#EF4444]"></div>
            <div className="font-serif text-sm font-medium">Ruby</div>
          </div>
          <div className="bg-white rounded-xl border border-[#F5F5F0] p-3 flex items-center gap-3 opacity-60">
            <div className="w-8 h-8 rounded-full bg-gray-200 flex items-center justify-center text-gray-400 text-xs">?</div>
            <div className="w-10 h-1.5 bg-gray-200 rounded"></div>
          </div>
          <div className="bg-white rounded-xl border border-[#FFEAEA] p-3 flex items-center gap-3 shadow-sm">
            <div className="w-8 h-8 rounded-full bg-[#DC2626]"></div>
            <div className="font-serif text-xs font-medium">Cat's Eye</div>
          </div>

          {/* Row 2 */}
          <div className="bg-white rounded-xl border border-[#F5F5F0] p-3 flex items-center gap-3 opacity-60">
            <div className="w-8 h-8 rounded-full bg-gray-200 flex items-center justify-center text-gray-400 text-xs">?</div>
            <div className="w-10 h-1.5 bg-gray-200 rounded"></div>
          </div>
          <div className="bg-white rounded-xl border border-[#FFEAEA] p-3 flex items-center gap-3 shadow-sm ring-1 ring-gold/20">
            <div className="w-8 h-8 rounded-full bg-[#FBBF24]"></div>
            <div className="font-serif text-sm font-medium">Yellow Sapphire</div>
          </div>
          <div className="bg-white rounded-xl border border-[#F5F5F0] p-3 flex items-center gap-3 opacity-60">
            <div className="w-8 h-8 rounded-full bg-gray-200 flex items-center justify-center text-gray-400 text-xs">?</div>
            <div className="w-10 h-1.5 bg-gray-200 rounded"></div>
          </div>

          {/* Row 3 */}
          <div className="bg-[#F4FBF7] rounded-xl border border-[#22C55E]/30 p-3 flex items-center gap-3 shadow-sm relative overflow-hidden">
            <div className="absolute top-0 right-0 w-8 h-8 bg-linear-to-bl from-[#22C55E]/20 to-transparent"></div>
            <div className="w-8 h-8 rounded-full bg-[#3b82f6]"></div>
            <div className="font-serif text-sm font-medium">Blue Sapphire</div>
          </div>
          <div className="bg-white rounded-xl border border-[#FFEAEA] p-3 flex items-center gap-3 shadow-sm">
            <div className="w-8 h-8 rounded-full bg-[#B45309]"></div>
            <div className="font-serif text-sm font-medium">Hessonite</div>
          </div>
          <div className="bg-white rounded-xl border border-[#FFEAEA] p-3 flex items-center gap-3 shadow-sm">
            <div className="w-8 h-8 rounded-full bg-[#65a30d]"></div>
            <div className="font-serif text-xs font-medium">Cat's Eye</div>
          </div>
        </div>

        <p className="text-[#7A5C2E] text-sm leading-relaxed font-medium mb-6">
          2 more gemstones are recommended for your chart. Unlock the full report to see which ones.
        </p>

        <p className="text-text text-[0.85rem] leading-relaxed">
          Your complete prescription includes detailed analysis for all 9 planetary gems: which to wear, when to wear them, and which to strictly avoid.
        </p>
      </div>

      <div className="bg-navy rounded-[24px] p-8 text-center relative overflow-hidden group hover:shadow-xl transition-shadow">
        <div className="absolute -inset-1 bg-linear-to-r from-gold/0 via-gold/10 to-gold/0 -translate-x-full group-hover:translate-x-full transition-transform duration-1000"></div>
        <h3 className="font-serif text-2xl text-white mb-2 relative z-10">Get the 30-Page Master Report</h3>
        <p className="text-white/60 text-sm mb-6 relative z-10">Go beyond the basics. Get every calculation, ritual, and timeline used by professional Jyotishis.</p>
        <button className="bg-gold hover:bg-[#b57a3b] text-white px-8 py-3.5 rounded-xl font-bold text-sm w-full transition-all hover:-translate-y-px relative z-10">
          Unlock Full Analysis for ₹849
        </button>
      </div>
    </div>
  );

  return (
    <ReportLayout
      leftContent={leftContent}
      rightContent={rightContent}
      showBack={true}
      onBack={() => navigate(-1)}
    />
  );
}
