import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AppProvider } from '@/context/AppContext';

import { OnboardingLayout } from '@/features/onboarding/OnboardingLayout';
import { PersonalInfo } from '@/features/components/PersonalInfo';
import { BirthDetails } from '@/features/components/BirthDetails';
import { BirthPlace } from '@/features/components/BirthPlace';
import { Physical } from '@/features/components/Physical';

import { LoadingPage } from '@/features/report/LoadingPage';

import { ReportKundli } from '@/features/report/ReportKundli';
import { ReportPrimaryGem } from '@/features/report/ReportPrimaryGem';
import { ReportAvoidGems } from '@/features/report/ReportAvoidGems';
import { ReportInsights } from '@/features/report/ReportInsights';
import GemstoneHome from '@/features/components/GemstoneHome';

function App() {
  return (
    <AppProvider>
      <BrowserRouter>
        <Routes>
          {/* Redirect root to onboarding */}
          <Route path="/" element={<GemstoneHome />} />

          {/* Onboarding Flow */}
          <Route path="/onboarding" element={<OnboardingLayout />} >
            <Route path="personal-info" element={<PersonalInfo />} />
            <Route path="birth-details" element={<BirthDetails />} />
            <Route path="birth-place" element={<BirthPlace />} />
            <Route path="physical" element={<Physical />} />
          </Route>

          {/* Loading Screen */}
          <Route path="/loading" element={<LoadingPage />} />

          {/* Report Flow */}
          <Route path="/report/kundli" element={<ReportKundli />} />
          <Route path="/report/primary-gem" element={<ReportPrimaryGem />} />
          <Route path="/report/avoid-gems" element={<ReportAvoidGems />} />
          <Route path="/report/insights" element={<ReportInsights />} />

          {/* Fallback */}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </BrowserRouter>
    </AppProvider>
  );
}

export default App;
