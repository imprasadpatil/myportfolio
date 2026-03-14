import { createContext, useContext, useState, useEffect } from 'react';

const ThemeContext = createContext();

export const ThemeProvider = ({ children }) => {
  // 'personal' or 'professional'
  const [mode, setMode] = useState('personal');
  // Background selection: 1 to 5
  const [bgOption, setBgOption] = useState(1);
  // Animation play/pause state
  const [isAnimationPlaying, setIsAnimationPlaying] = useState(true);

  useEffect(() => {
    if (mode === 'professional') {
      document.documentElement.classList.add('pro-mode');
    } else {
      document.documentElement.classList.remove('pro-mode');
    }
  }, [mode]);

  const toggleMode = () => {
    setMode((prev) => (prev === 'personal' ? 'professional' : 'personal'));
  };

  const getThemeConfig = (bg, isPro) => {
    switch (bg) {
      case 2: // Pebbles - Purple
        return {
          color: 'purple',
          textMain: isPro ? 'text-purple-400' : 'text-purple-600',
          bgMain: 'bg-purple-600',
          bgHover: 'hover:bg-purple-700',
          fromGradient: isPro ? 'from-purple-900/40' : 'from-purple-100/50',
          shadowMain: 'shadow-purple-500/30',
          borderLight: isPro ? 'border-purple-800' : 'border-purple-200',
          bgLightHover: isPro ? 'hover:bg-purple-900/30' : 'hover:bg-purple-50',
          bgLightSoft: isPro ? 'bg-purple-900/30' : 'bg-purple-50',
          shadowDark: 'shadow-purple-900/50',
          focusRing: 'focus:ring-purple-500/50',
          focusBorder: 'focus:border-purple-500',
          glassBg: isPro ? 'bg-purple-950/80 backdrop-blur-md border-purple-800/50' : 'bg-purple-50/80 backdrop-blur-md border-purple-200/50'
        };
      case 3: // Astronaut - Slate/Grey
        return {
          color: 'slate',
          textMain: isPro ? 'text-slate-300' : 'text-slate-700',
          bgMain: isPro ? 'bg-slate-600' : 'bg-slate-800',
          bgHover: isPro ? 'hover:bg-slate-500' : 'hover:bg-slate-900',
          fromGradient: isPro ? 'from-slate-800/40' : 'from-slate-200/50',
          shadowMain: 'shadow-slate-500/30',
          borderLight: isPro ? 'border-slate-700' : 'border-slate-300',
          bgLightHover: isPro ? 'hover:bg-slate-800/30' : 'hover:bg-slate-100',
          bgLightSoft: isPro ? 'bg-slate-800/30' : 'bg-slate-100',
          shadowDark: 'shadow-slate-900/50',
          focusRing: 'focus:ring-slate-500/50',
          focusBorder: 'focus:border-slate-500',
          glassBg: isPro ? 'bg-slate-900/80 backdrop-blur-md border-slate-700/50' : 'bg-slate-100/80 backdrop-blur-md border-slate-300/50'
        };
      case 4: // Tech - Cyan
        return {
          color: 'cyan',
          textMain: isPro ? 'text-cyan-400' : 'text-cyan-600',
          bgMain: 'bg-cyan-600',
          bgHover: 'hover:bg-cyan-700',
          fromGradient: isPro ? 'from-cyan-900/40' : 'from-cyan-100/50',
          shadowMain: 'shadow-cyan-500/30',
          borderLight: isPro ? 'border-cyan-800' : 'border-cyan-200',
          bgLightHover: isPro ? 'hover:bg-cyan-900/30' : 'hover:bg-cyan-50',
          bgLightSoft: isPro ? 'bg-cyan-900/30' : 'bg-cyan-50',
          shadowDark: 'shadow-cyan-900/50',
          focusRing: 'focus:ring-cyan-500/50',
          focusBorder: 'focus:border-cyan-500',
          glassBg: isPro ? 'bg-cyan-950/80 backdrop-blur-md border-cyan-800/50' : 'bg-cyan-50/80 backdrop-blur-md border-cyan-200/50'
        };
      case 5: // Forest - Green
        return {
          color: 'emerald',
          textMain: isPro ? 'text-emerald-400' : 'text-emerald-600',
          bgMain: 'bg-emerald-600',
          bgHover: 'hover:bg-emerald-700',
          fromGradient: isPro ? 'from-emerald-900/40' : 'from-emerald-100/50',
          shadowMain: 'shadow-emerald-500/30',
          borderLight: isPro ? 'border-emerald-800' : 'border-emerald-200',
          bgLightHover: isPro ? 'hover:bg-emerald-900/30' : 'hover:bg-emerald-50',
          bgLightSoft: isPro ? 'bg-emerald-900/30' : 'bg-emerald-50',
          shadowDark: 'shadow-emerald-900/50',
          focusRing: 'focus:ring-emerald-500/50',
          focusBorder: 'focus:border-emerald-500',
          glassBg: isPro ? 'bg-emerald-950/80 backdrop-blur-md border-emerald-800/50' : 'bg-emerald-50/80 backdrop-blur-md border-emerald-200/50'
        };
      case 1: // Ocean - Blue
      default:
        return {
          color: 'blue',
          textMain: isPro ? 'text-blue-400' : 'text-blue-600',
          bgMain: 'bg-blue-600',
          bgHover: 'hover:bg-blue-700',
          fromGradient: isPro ? 'from-blue-900/40' : 'from-blue-100/50',
          shadowMain: 'shadow-blue-500/30',
          borderLight: isPro ? 'border-blue-800' : 'border-blue-200',
          bgLightHover: isPro ? 'hover:bg-blue-900/30' : 'hover:bg-blue-50',
          bgLightSoft: isPro ? 'bg-blue-900/30' : 'bg-blue-50',
          shadowDark: 'shadow-blue-900/50',
          focusRing: 'focus:ring-blue-500/50',
          focusBorder: 'focus:border-blue-500',
          glassBg: isPro ? 'bg-blue-950/80 backdrop-blur-md border-blue-800/50' : 'bg-blue-50/80 backdrop-blur-md border-blue-200/50'
        };
    }
  };

  const themeConfig = getThemeConfig(bgOption, mode === 'professional');

  return (
    <ThemeContext.Provider value={{ mode, toggleMode, bgOption, setBgOption, isAnimationPlaying, setIsAnimationPlaying, themeConfig }}>
      {children}
    </ThemeContext.Provider>
  );
};

export const useTheme = () => useContext(ThemeContext);
