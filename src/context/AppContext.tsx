import React, { createContext, useContext, useState } from 'react';
import type { AppState } from '@/types';

interface AppContextType {
  state: AppState;
  updateState: (updates: Partial<AppState>) => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export function AppProvider({ children }: { children: React.ReactNode }) {
  const [state, setState] = useState<AppState>({
    step: 1, 
    name: '',
    gender: '',
    dob: '',
    tob: '',
    country: 'India',
    city: '',
    weight: 65,
    loadStep: 0,
    faqOpen: null
  });

  const updateState = (updates: Partial<AppState>) => {
    setState(prev => ({ ...prev, ...updates }));
  };

  return (
    <AppContext.Provider value={{ state, updateState }}>
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const context = useContext(AppContext);
  if (context === undefined) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
}
