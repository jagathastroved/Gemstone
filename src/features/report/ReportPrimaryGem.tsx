import { useNavigate } from 'react-router-dom';
import { ReportLayout } from '../../components/layout/ReportLayout';

export function ReportPrimaryGem() {
  const navigate = useNavigate();
  const leftContent = (
    <div className="max-w-md animate-fadeIn mt-8">
      <div className="inline-block bg-[#EBF0FF] border border-[#D1DFFF] text-[#4A64B2] py-2 px-6 rounded-full text-[0.65rem] font-bold uppercase tracking-[0.15em] mb-12">
        Your Primary Gemstone
      </div>

      <div className="flex items-center gap-8 mb-12">
        <div className="w-35 h-35 rounded-[32px] bg-white border border-[#E8E8E0] shadow-[0_12px_40px_rgba(0,0,0,0.06)] flex items-center justify-center shrink-0">
          <img src="/assets/blue_sapphire.png" alt="Blue Sapphire" className="w-25 h-auto drop-shadow-[0_8px_16px_rgba(30,64,175,0.4)]" />
        </div>
        <div>
          <h1 className="font-serif text-[4.5rem] font-bold text-[#1A1F36] leading-[1.05] tracking-tight mb-2">
            Blue<br />Sapphire
          </h1>
          <p className="text-[#6B7280] text-[1.1rem] font-sans font-medium">Neelam, for Saturn (Shani)</p>
        </div>
      </div>

      <div className="bg-white rounded-[20px] p-6 px-8 border border-[#E8E8E0] shadow-sm text-[0.85rem] text-[#6B7280] leading-relaxed">
        This analysis follows the Anukula (favorable) method of Parashari Jyotisha, based on your Lagna, not generic Moon sign recommendations.
      </div>
    </div>
  );

  const rightContent = (
    <div className="max-w-xl animate-stepIn">
      <div className="text-xs font-bold uppercase tracking-widest text-text mb-8">Why This Stone?</div>

      {[
        ['Shani (Saturn) rules your 4th (Sukha) and 5th (Putra) houses from Tula (Libra) Lagna, Yogakaraka', 'L-4,5 from Tula'],
        ['As a trikona lord (5th (Putra)), Shani qualifies as a weak benefic whose gem can be safely strengthened', 'Trikona lordship: house 5'],
        ['Blue Sapphire strengthens Saturn because: Yogakaraka — ruler of a kendra and trikona', 'Yogakaraka — ruler of a kendra and trikona'],
      ].map(([t, s], i) => (
        <div key={i} className="flex gap-6 mb-8 relative tl-item">
          <div className="w-10 h-10 rounded-full bg-gold text-white flex items-center justify-center font-bold text-sm shrink-0 z-10 shadow-md">
            {i + 1}
          </div>
          <div className="pt-1">
            <div className="text-[1.05rem] text-navy font-medium leading-relaxed mb-1">{t}</div>
            <div className="text-[0.8rem] text-subtle">{s}</div>
          </div>
        </div>
      ))}

      <p className="text-text leading-relaxed text-[0.95rem] mt-10">
        Blue Sapphire strengthens Shani's ability to protect and enhance the areas of life it governs in your chart.
      </p>
    </div>
  );

  return (
    <ReportLayout
      leftContent={leftContent}
      rightContent={rightContent}
      showBack={true}
      onBack={() => navigate(-1)}
      showContinue={true}
      onContinue={() => navigate('/report/avoid-gems')}
    />
  );
}
