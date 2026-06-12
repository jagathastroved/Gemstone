import React from 'react';

interface ReportLayoutProps {
  leftContent: React.ReactNode;
  rightContent: React.ReactNode;
  showBack?: boolean;
  onBack?: () => void;
  showContinue?: boolean;
  onContinue?: () => void;
  continueLabel?: string;
}

export function ReportLayout({
  leftContent, rightContent,
  showBack, onBack, showContinue, onContinue,
  continueLabel = 'Continue →'
}: ReportLayoutProps) {
  return (
    <div className="min-h-screen grid grid-cols-1 md:grid-cols-[1fr_1.2fr]">
      {/* Left Column - Light Cream */}
      <div className="bg-bg p-8 md:p-14 flex flex-col border-r border-[#E8E8E0] relative h-full">
        {/* Top Left Back Button */}
        {showBack && (
          <button
            onClick={onBack}
            className="absolute top-8 left-8 md:top-10 md:left-10 flex items-center justify-center border border-gold/40 text-gold hover:bg-gold/5 hover:border-gold transition-colors rounded-full px-5 py-2 font-sans text-sm font-semibold gap-2 bg-white/50"
          >
            ← Back
          </button>
        )}


        {/* Centered Content */}
        <div className="flex-1 flex flex-col justify-center mt-16 md:mt-12">
          {leftContent}
        </div>
      </div>

      {/* Right Column - White */}
      <div className="bg-white p-8 md:p-14 flex flex-col relative h-full overflow-y-auto">
        {/* Centered Content */}
        <div className="flex-1 flex flex-col justify-center pb-20">
          {rightContent}
        </div>

        {/* Bottom Right Continue Button */}
        {showContinue && (
          <div className="absolute bottom-8 right-8 md:bottom-10 md:right-10 flex justify-end">
            <button
              onClick={onContinue}
              className="cta-btn-gradient px-8 py-3.5 rounded-xl font-sans text-[0.95rem] font-bold transition-all duration-200 bg-gold hover:bg-[#b57a3b] text-white shadow-[0_8px_20px_rgba(200,138,67,0.25)] hover:-translate-y-px"
            >
              {continueLabel}
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
