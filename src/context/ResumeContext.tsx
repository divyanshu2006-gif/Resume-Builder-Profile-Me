// src/context/ResumeContext.tsx
import { createContext, type FC, type ReactNode, useReducer } from 'react';
import type { ResumeData } from '../lib/types';
import { initialData } from '../lib/initialData';

// The shape of the actions that can be dispatched
type Action = { type: 'UPDATE_RESUME'; payload: Partial<ResumeData> };

interface ResumeContextType {
  resume: ResumeData;
  dispatch: React.Dispatch<Action>;
}

// Create the context
export const ResumeContext = createContext<ResumeContextType | undefined>(undefined);

// The reducer function to handle state updates
const resumeReducer = (state: ResumeData, action: Action): ResumeData => {
  switch (action.type) {
    case 'UPDATE_RESUME':
      return { ...state, ...action.payload };
    default:
      return state;
  }
};

interface ResumeProviderProps {
  children: ReactNode;
}

// The provider component that wraps our app
export const ResumeProvider: FC<ResumeProviderProps> = ({ children }) => {
  const [resume, dispatch] = useReducer(resumeReducer, initialData);

  return (
    <ResumeContext.Provider value={{ resume, dispatch }}>
      {children}
    </ResumeContext.Provider>
  );
};