import { Link, useLocation } from 'react-router-dom';
import { useTheme } from '../context/ThemeContext';
import { motion, AnimatePresence } from 'framer-motion';
import { Briefcase, User, Menu, X, ChevronDown, Sparkles } from 'lucide-react';
import { useState } from 'react';

const Navbar = () => {
  const { mode, toggleMode, bgOption, setBgOption, themeConfig } = useTheme();
  const location = useLocation();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isBgSelectorOpen, setIsBgSelectorOpen] = useState(false);

  const isPro = mode === 'professional';

  const navLinks = [
    { path: '/', label: 'Home' },
    { path: '/about', label: 'About' },
    { path: '/projects', label: 'Projects' },
    { path: '/contact', label: 'Contact' },
  ];

  const bgOptions = [
    { value: 1, label: 'Ocean Underwater' },
    { value: 2, label: 'Abstract Pebbles' },
    { value: 3, label: 'Space Astronaut' },
    { value: 4, label: 'Tech World' },
    { value: 5, label: 'Forest Landscape' },
  ];

  return (
    <div className="fixed top-4 left-0 w-full z-50 px-4 flex justify-center pointer-events-none">
      <nav className={`pointer-events-auto max-w-6xl w-full rounded-2xl border transition-all duration-300 ${themeConfig.glassBg} shadow-2xl`}>
        <div className="px-6 sm:px-8">
          <div className="flex justify-between items-center h-16">
            {/* Logo */}
            <Link to="/" className={`text-xl font-bold tracking-tight transition-colors ${themeConfig.textMain}`}>
              I'm Prasad
            </Link>

            {/* Desktop Nav Links */}
            <div className="hidden lg:flex space-x-6 items-center">
              {navLinks.map((link) => (
                <Link
                  key={link.path}
                  to={link.path}
                  className={`text-sm font-medium transition-colors hover:opacity-80 ${location.pathname === link.path ? themeConfig.textMain : isPro ? 'text-slate-300' : 'text-slate-600'
                    }`}
                >
                  {link.label}
                </Link>
              ))}

              {/* Enhanced Background Selector */}
              <div className="relative ml-4">
                <button
                  onClick={() => setIsBgSelectorOpen(!isBgSelectorOpen)}
                  className={`flex items-center space-x-2 text-xs p-2 px-3 rounded-xl cursor-pointer transition-all border ${isPro ? 'bg-slate-800/50 border-slate-700 text-slate-300 hover:bg-slate-700' : 'bg-slate-100/50 border-slate-200 text-slate-700 hover:bg-slate-200'
                    }`}
                >
                  <Sparkles size={14} className={themeConfig.textMain} />
                  <span>{bgOptions.find(o => o.value === bgOption)?.label || 'Background'}</span>
                  <ChevronDown size={14} className={`transition-transform duration-200 ${isBgSelectorOpen ? 'rotate-180' : ''}`} />
                </button>

                {isBgSelectorOpen && (
                  <div className={`absolute top-full mt-2 left-0 w-56 rounded-xl border p-1 shadow-2xl backdrop-blur-xl z-50 ${isPro ? 'bg-slate-900/90 border-slate-700 shadow-slate-950' : 'bg-white/90 border-slate-200 shadow-slate-200'}`}>
                    {bgOptions.map((opt) => (
                      <button
                        key={opt.value}
                        onClick={() => {
                          setBgOption(opt.value);
                          setIsBgSelectorOpen(false);
                        }}
                        className={`w-full text-left p-3 text-xs rounded-lg transition-all ${bgOption === opt.value
                            ? `${themeConfig.bgMain} text-white`
                            : `${isPro ? 'text-slate-300 hover:bg-slate-800' : 'text-slate-700 hover:bg-slate-50'}`
                          }`}
                      >
                        {opt.label}
                      </button>
                    ))}
                  </div>
                )}
              </div>

              {/* Mode Toggle Container */}
              <div
                className={`flex items-center p-1 rounded-full cursor-pointer transition-colors relative w-16 h-8 ${isPro ? 'bg-slate-800 border border-slate-700' : 'bg-slate-100 border border-slate-200'}`}
                onClick={toggleMode}
              >
                <motion.div
                  className={`absolute left-1 top-1 flex items-center justify-center w-6 h-6 rounded-full shadow-lg ${!isPro ? `${themeConfig.bgMain} text-white` : 'text-slate-400 opacity-50'}`}
                  animate={{ x: isPro ? 32 : 0 }}
                  transition={{ type: "spring", stiffness: 300, damping: 25 }}
                >
                  {!isPro ? <User size={14} /> : <User size={14} />}
                </motion.div>
                <div className={`absolute right-1 top-1 flex items-center justify-center w-6 h-6 rounded-full transition-all duration-300 ${isPro ? `${themeConfig.bgMain} text-white shadow-lg` : 'text-slate-400 opacity-50'}`}>
                  <Briefcase size={14} />
                </div>
              </div>
              <span className={`text-[10px] font-bold uppercase tracking-widest ${themeConfig.textMain}`}>
                {isPro ? 'Professional' : 'Personal'}
              </span>
            </div>

            {/* Mobile Actions Container */}
            <div className="lg:hidden flex items-center space-x-3">
              <button
                onClick={toggleMode}
                className={`p-2 rounded-xl border transition-all ${isPro ? 'bg-slate-800/50 border-slate-700 text-slate-300' : 'bg-slate-100 border-slate-200 text-slate-600'}`}
              >
                {isPro ? <Briefcase size={18} /> : <User size={18} />}
              </button>
              <button
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                className={`p-2 rounded-xl border transition-all ${themeConfig.bgLightSoft} ${themeConfig.textMain} ${themeConfig.borderLight}`}
              >
                {isMobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile menu */}
        <AnimatePresence>
          {isMobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="lg:hidden px-6 pb-6 overflow-hidden border-t border-slate-200/50"
            >
            <div className="flex flex-col space-y-4 pt-4">
              {navLinks.map((link) => (
                <Link
                  key={link.path}
                  to={link.path}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className={`text-lg font-medium transition-colors ${location.pathname === link.path ? themeConfig.textMain : isPro ? 'text-slate-300' : 'text-slate-600'
                    }`}
                >
                  {link.label}
                </Link>
              ))}

              <div className="h-px bg-slate-200/50 my-2" />

              <p className={`text-[10px] font-bold uppercase tracking-widest ${themeConfig.textMain}`}>
                Select Background
              </p>
              <div className="grid grid-cols-1 gap-2">
                {bgOptions.map((opt) => (
                  <button
                    key={opt.value}
                    onClick={() => {
                      setBgOption(opt.value);
                      setIsMobileMenuOpen(false);
                    }}
                    className={`text-left p-3 text-sm rounded-xl transition-all border ${bgOption === opt.value
                        ? `${themeConfig.bgMain} text-white border-transparent`
                        : `${isPro ? 'bg-slate-800/50 border-slate-700 text-slate-300' : 'bg-slate-50 border-slate-100 text-slate-600'}`
                      }`}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
            </div>
          </motion.div>
        )}
        </AnimatePresence>
      </nav>
    </div>
  );
};

export default Navbar;
