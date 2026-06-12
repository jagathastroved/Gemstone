import { Outlet, useLocation } from "react-router-dom";
import { SplitScreenLayout } from "../../components/layout/SplitScreenLayout";
import { ProgressBar } from "@/features/components/ProgressBar";
import { ONBOARDING_STEPS } from "./onboardingContent";

const STEPS = [
  "Personal Info",
  "Birth Details",
  "Birth Place",
  "Physical",
];

export function OnboardingLayout() {
  const location = useLocation();

  let currentStep = 1;
  if (location.pathname.includes("birth-details")) currentStep = 2;
  if (location.pathname.includes("birth-place")) currentStep = 3;
  if (location.pathname.includes("physical")) currentStep = 4;

  const leftContent = ONBOARDING_STEPS[currentStep];

  return (
    <SplitScreenLayout
      leftTitle={leftContent.title}
      leftDesc={leftContent.desc}
      leftGemColor={leftContent.gemColor ?? "emerald"}
    >
      <ProgressBar currentStep={currentStep} steps={STEPS} />
      <Outlet />
    </SplitScreenLayout>
  );
}