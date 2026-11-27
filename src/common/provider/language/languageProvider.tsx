// LanguageContext.tsx
import React, {
  createContext,
  useEffect,
  useState,
  useContext,
  ReactNode,
  Dispatch,
  SetStateAction,
} from "react";

// Define the context type
interface LanguageContextType {
  language: string;
  setLanguage: Dispatch<SetStateAction<string>>;
}

// Create a context
const LanguageContext = createContext<LanguageContextType | undefined>(
  undefined
);

/** Site language code -> BCP 47 tag for <html lang>. */
const HTML_LANG: Record<string, string> = {br: "pt-BR", en: "en-US", es: "es", fr: "fr", ar: "ar"};

// Create a provider component
interface LanguageProviderProps {
  children: ReactNode;
}

const LanguageProvider: React.FC<LanguageProviderProps> = ({ children }) => {
  const [language, setLanguage] = useState<string>('br'); // Change the type accordingly

  // Screen readers and search engines read the page language from <html lang>.
  useEffect(() => {
    document.documentElement.lang = HTML_LANG[language] ?? "pt-BR";
  }, [language]);

  const contextValue: LanguageContextType = {
    language,
    setLanguage,
  };

  return (
    <LanguageContext.Provider value={contextValue}>
      {children}
    </LanguageContext.Provider>
  );
};

// Create a custom hook to use the context value
const useLanguage = (): LanguageContextType => {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error("useLanguage must be used within a LanguageProvider");
  }
  return context;
};

export { LanguageProvider, useLanguage };
