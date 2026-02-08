import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import type { LocaleCode } from '../services/languageService';
import {
  getStoredLanguage,
  hasLanguageSelected,
  setStoredLanguage,
  translate as translateFn,
} from '../services/languageService';

type LanguageContextType = {
  locale: LocaleCode;
  hasSelected: boolean | null;
  isLoading: boolean;
  translate: (key: string) => string;
  setLocale: (code: LocaleCode) => Promise<void>;
  loadInitial: () => Promise<void>;
};

const LanguageContext = createContext<LanguageContextType | null>(null);

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [locale, setLocaleState] = useState<LocaleCode>('en');
  const [hasSelected, setHasSelected] = useState<boolean | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  const loadInitial = useCallback(async () => {
    setIsLoading(true);
    const timeout = setTimeout(() => {
      setIsLoading(false);
      setHasSelected((prev) => (prev === null ? false : prev));
    }, 5000);
    try {
      const saved = await getStoredLanguage();
      if (saved) {
        setLocaleState(saved);
      }
      const selected = await hasLanguageSelected();
      setHasSelected(selected);
    } catch {
      setHasSelected(false);
    } finally {
      clearTimeout(timeout);
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    loadInitial();
  }, [loadInitial]);

  const setLocale = useCallback(async (code: LocaleCode) => {
    await setStoredLanguage(code);
    setLocaleState(code);
    setHasSelected(true);
  }, []);

  const translate = useCallback(
    (key: string) => translateFn(locale, key),
    [locale]
  );

  const value = useMemo(
    () => ({
      locale,
      hasSelected,
      isLoading,
      translate,
      setLocale,
      loadInitial,
    }),
    [locale, hasSelected, isLoading, translate, setLocale, loadInitial]
  );

  return (
    <LanguageContext.Provider value={value}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const ctx = useContext(LanguageContext);
  if (!ctx) throw new Error('useLanguage must be used within LanguageProvider');
  return ctx;
}
