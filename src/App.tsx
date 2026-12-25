import { useCallback, useEffect, useRef, useState } from 'react';
import { flushSync } from 'react-dom';
import { CV_DATA, type Language } from './data/cvData';
import {
  STORAGE_LANG_KEY,
  STORAGE_THEME_KEY,
  getDirection,
  normalizeLanguage,
  normalizeTheme,
  type ThemeMode,
} from './utils/cvLogic';
import { HeroSection } from './components/HeroSection';
import { ExperienceSection } from './components/ExperienceSection';
import { CredentialsSidebar } from './components/CredentialsSidebar';

type ViewTransitionLike = {
  ready: Promise<void>;
  finished: Promise<void>;
};

type DocumentWithViewTransition = Document & {
  startViewTransition?: (updateCallback: () => void) => ViewTransitionLike;
};

function getInitialLanguage(): Language {
  try {
    return normalizeLanguage(window.localStorage.getItem(STORAGE_LANG_KEY));
  } catch {
    return 'en';
  }
}

function getInitialTheme(): ThemeMode {
  try {
    return normalizeTheme(window.localStorage.getItem(STORAGE_THEME_KEY));
  } catch {
    return 'light';
  }
}

function applyThemeToDom(nextTheme: ThemeMode) {
  const isDark = nextTheme === 'dark';
  document.documentElement.classList.toggle('dark', isDark);
  const metaTheme = document.querySelector('meta[name="theme-color"]');
  if (metaTheme) {
    metaTheme.setAttribute('content', isDark ? '#000000' : '#FFFFFF');
  }
  try {
    window.localStorage.setItem(STORAGE_THEME_KEY, nextTheme);
  } catch {
    // Ignore storage errors in restricted contexts
  }
}

export default function App() {
  const [lang, setLang] = useState<Language>(getInitialLanguage);
  const [theme, setTheme] = useState<ThemeMode>(getInitialTheme);
  const transitionIdRef = useRef(0);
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

  useEffect(() => {
    applyThemeToDom(theme);
  }, [theme]);

  const handleSelectLanguage = useCallback((nextLang: Language) => {
    setLang(nextLang);
  }, []);

  const handleSelectTheme = useCallback(
    (nextTheme: ThemeMode) => {
      if (nextTheme === theme) return;

      const prefersReducedMotion =
        typeof window !== 'undefined' &&
        window.matchMedia('(prefers-reduced-motion: reduce)').matches;

      const doc = document as DocumentWithViewTransition;
      const root = document.documentElement;
      const currentId = ++transitionIdRef.current;

      if (prefersReducedMotion || typeof doc.startViewTransition !== 'function') {
        root.classList.add('theme-switching');
        flushSync(() => {
          setTheme(nextTheme);
        });
        applyThemeToDom(nextTheme);
        void root.offsetHeight;
        window.requestAnimationFrame(() => {
          if (transitionIdRef.current === currentId) {
            root.classList.remove('theme-switching');
          }
        });
        return;
      }

      root.classList.add('theme-switching');
      const transition = doc.startViewTransition(() => {
        flushSync(() => {
          setTheme(nextTheme);
        });
        applyThemeToDom(nextTheme);
      });

      transition.finished
        .catch(() => {
          // Transition skipped or interrupted; theme state is already applied
        })
        .finally(() => {
          if (transitionIdRef.current === currentId) {
            root.classList.remove('theme-switching');
          }
        });
    },
    [theme]
  );

  return (
    <div className="min-h-screen bg-pro-texture text-[#1E1C18] dark:text-[#F5F1EA] flex flex-col">
      <main className="flex-1">
        <HeroSection
          content={content}
          lang={lang}
          theme={theme}
          onSelectLanguage={handleSelectLanguage}
          onSelectTheme={handleSelectTheme}
        />

        <ExperienceSection content={content} lang={lang} />

        <CredentialsSidebar content={content} lang={lang} />
      </main>
    </div>
  );
}
