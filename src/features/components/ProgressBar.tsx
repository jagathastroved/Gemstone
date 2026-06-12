import React from 'react';
import { cn } from '../../lib/utils';

interface ProgressBarProps {
  currentStep: number;
  steps: string[];
}

export function ProgressBar({ currentStep, steps }: ProgressBarProps) {
  return (
    <div className="mb-10">
      <div className="flex items-center gap-3 mb-2">
        {steps.map((_, index) => {
          const stepNum = index + 1;
          const isDone = currentStep > stepNum;
          const isActive = currentStep === stepNum;
          const isPending = currentStep < stepNum;

          return (
            <React.Fragment key={stepNum}>
              {index > 0 && (
                <div className="flex-1 h-0.5 bg-gray-200 rounded-sm overflow-hidden">
                  <div
                    className="step-line-fill"
                    style={{
                      width: isDone ? '100%' : isActive ? '50%' : '0%',
                    }}
                  />
                </div>
              )}
              <div
                className={cn(
                  "w-8 h-8 rounded-full flex items-center justify-center text-xs font-semibold shrink-0 transition-all duration-300",
                  isDone && "bg-emerald text-white",
                  isActive && "bg-navy text-white",
                  isPending && "bg-bg border-2 border-gray-200 text-text"
                )}
              >
                {isDone ? '✓' : stepNum}
              </div>
            </React.Fragment>
          );
        })}
      </div>
      <p className="text-xs text-text font-medium">
        Step {Math.min(currentStep, 4)} of 4 — {steps[Math.min(currentStep, 4) - 1]}
      </p>
    </div>
  );
}
