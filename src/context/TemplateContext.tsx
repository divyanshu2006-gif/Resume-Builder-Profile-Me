// src/context/TemplateContext.tsx
import { createContext, useState, type FC, type ReactNode } from 'react';

// Define the shape of the context data
interface TemplateContextType {
  template: string;
  setTemplate: (template: string) => void;
}

// Create the context with a default value
export const TemplateContext = createContext<TemplateContextType | undefined>(undefined);

interface TemplateProviderProps {
  children: ReactNode;
}

// Create the provider component
export const TemplateProvider: FC<TemplateProviderProps> = ({ children }) => {
  const [template, setTemplate] = useState('classic'); // 'classic' will be our default

  return (
    <TemplateContext.Provider value={{ template, setTemplate }}>
      {children}
    </TemplateContext.Provider>
  );
};