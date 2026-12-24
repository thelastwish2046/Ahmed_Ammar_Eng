import { useCallback, useEffect, useState } from 'react';
import { CV_DATA, type Language } from './data/cvData';
import {
  STORAGE_LANG_KEY,
  getDirection,
  normalizeLanguage,
} from './utils/cvLogic';
import { HeroSection } from './components/HeroSection';
import { ExperienceSection } from './components/ExperienceSection';
import { CredentialsSidebar } from './components/CredentialsSidebar';

function getInitialLanguage(): Language {
  try {
    return normalizeLanguage(window.localStorage.getItem(STORAGE_LANG_KEY));
  } catch {
    return 'en';
  }
}

export default function App() {
  const [lang, setLang] = useState<Language>(getInitialLanguage);
  const content = CV_DATA[lang];

  useEffect(() => {
    const dir = getDirection(lang);
    document.documentElement.lang = lang;
    document.documentElement.dir = dir;
    document.title = content.meta.pageTitle;
    try {
      window.localStorage.setItem(STORAGE_LANG_KEY, lang);
    } catch {
      // Ignore storage errors in restricted contexts
    }
  }, [lang, content.meta.pageTitle]);

  const handleSelectLanguage = useCallback((nextLang: Language) => {
    setLang(nextLang);
  }, []);

  const handleDownloadCv = useCallback(() => {
    window.print();
  }, []);

  return (
    <div className="min-h-screen bg-pro-texture text-[#1E1C18] flex flex-col">
      <main className="flex-1">
        <HeroSection
          content={content}
          lang={lang}
          onSelectLanguage={handleSelectLanguage}
          onDownloadCv={handleDownloadCv}
        />

        <ExperienceSection content={content} lang={lang} />

        <CredentialsSidebar content={content} lang={lang} />
      </main>
    </div>
  );
}
