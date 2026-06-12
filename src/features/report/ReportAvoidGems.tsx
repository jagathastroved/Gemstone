import { useNavigate } from 'react-router-dom';
import { ReportLayout } from '../../components/layout/ReportLayout';

export function ReportAvoidGems() {
  const navigate = useNavigate();
  const leftContent = (
    <div className="max-w-md animate-fadeIn">
      <div className="inline-flex items-center gap-2 bg-red-50 text-red-500 py-1.5 px-3 rounded-full text-[0.65rem] font-bold uppercase tracking-widest mb-6">
        <span className="w-1.5 h-1.5 bg-red-500 rounded-full"></span>
        Important
      </div>

      <h1 className="font-serif text-[3.2rem] font-bold text-navy leading-tight mb-6">5 gemstones that would harm your chart</h1>
      <p className="text-text text-lg leading-relaxed mb-10">
        Vedic astrology isn't about one stone. It's about balancing three distinct planetary energies.
      </p>

      <div className="bg-[#FFF8F8] border border-[#FFEAEA] rounded-t-2xl p-6 relative">
        <div className="text-[0.65rem] font-bold uppercase tracking-widest text-[#FF6B6B] mb-2">What a generic rashi-based tool would say</div>
        <div className="font-serif text-[1.4rem] font-semibold text-navy mb-1">"You are Virgo Moon. Wear Emerald."</div>
        <div className="text-sm text-text">Based on: Virgo Moon sign (Rashi-based)</div>
      </div>

      <div className="bg-[#F4FBF7] border border-[#E1F2E8] rounded-b-2xl p-6 border-t-0 relative">
        <div className="text-[0.65rem] font-bold uppercase tracking-widest text-[#22C55E] mb-2">What your actual chart says</div>
        <div className="text-sm text-navy leading-relaxed">
          While Emerald is based on your Moon sign (Virgo), the Anukula method prioritizes Lagna-based analysis. Your Lagna (Libra) reveals a more precise recommendation.
        </div>
      </div>
    </div>
  );

  const rightContent = (
    <div className="max-w-xl animate-stepIn py-8">
      <div className="text-[0.65rem] font-bold uppercase tracking-widest text-[#FF6B6B] mb-6">Gems to avoid</div>

      <div className="flex flex-col gap-4">
        {[
          ['Ruby', 'bg-[#EF4444]', 'Sun', 'Ruby is not recommended for routine wear.'],
          ['Red Coral', 'bg-[#DC2626]', 'Mars', 'Red Coral is not recommended for routine wear.'],
          ['Yellow Sapphire', 'bg-[#FBBF24]', 'Jupiter', 'Yellow Sapphire is not recommended for routine wear.'],
          ['Hessonite', 'bg-[#B45309]', 'Rahu', 'Hessonite is not recommended for routine wear.'],
        ].map(([name, bg, planet, desc]) => (
          <div key={name} className="flex items-center gap-5 p-4 rounded-2xl border border-[#FFEAEA] bg-white shadow-sm transition-all hover:shadow-md hover:border-[#FFBDBD]">
            <div className={`w-16 h-16 rounded-[14px] ${bg} shadow-inner flex shrink-0`}>
              <div className="w-[40%] h-[40%] bg-white/20 rounded-full blur-[1px] m-auto"></div>
            </div>
            <div className="flex-1">
              <div className="font-serif text-xl font-medium text-navy mb-1">{name}</div>
              <div className="text-[0.85rem] text-text">{planet} - {desc}</div>
            </div>
            <div className="bg-[#FFF0F0] text-[#FF6B6B] text-[0.65rem] font-bold px-3 py-1 rounded-full uppercase tracking-wider shrink-0 border border-[#FFD6D6]">
              Avoid
            </div>
          </div>
        ))}
      </div>
    </div>
  );

  return (
    <ReportLayout
      leftContent={leftContent}
      rightContent={rightContent}
      showBack={true}
      onBack={() => navigate(-1)}
      showContinue={true}
      onContinue={() => navigate('/report/insights')}
    />
  );
}
