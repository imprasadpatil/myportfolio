import { useTheme } from '../context/ThemeContext';
import { motion } from 'framer-motion';
import { Github, Linkedin, Mail, Play, Pause } from 'lucide-react';
import InteractiveTerminal from '../components/InteractiveTerminal';

const Home = () => {
  const { mode, isAnimationPlaying, setIsAnimationPlaying, themeConfig } = useTheme();
  const isPro = mode === 'professional';

  return (
    <div className={`h-[calc(100vh-80px)] w-full flex flex-col items-center justify-center relative overflow-hidden`}>

      <div className="max-w-6xl w-full mx-auto px-4 grid md:grid-cols-2 gap-12 items-center relative z-10 py-12">
        
        {/* Text Content */}
        <motion.div 
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
        >
          {isPro ? (
            <>
              <h1 className="text-4xl md:text-6xl font-bold mb-6 text-white tracking-tight">
                Strategic <br />
                <span className={themeConfig.textMain}>Project Manager</span>
              </h1>
              <p className="text-xl text-slate-400 mb-8 leading-relaxed">
                Driving cross-functional teams to deliver high-quality software solutions on time and within scope. Bridging the gap between technical execution and business strategy.
              </p>
              <div className="flex gap-4">
                <a href="/projects" className={`px-8 py-3 ${themeConfig.bgMain} ${themeConfig.bgHover} text-white rounded-lg font-medium transition-colors shadow-lg ${themeConfig.shadowMain}`}>
                  View Track Record
                </a>
              </div>
            </>
          ) : (
            <>
              <h1 className="text-4xl md:text-6xl font-bold mb-6 text-slate-900 tracking-tight">
                Hello, I am <br />
                <span className={themeConfig.textMain}>Prasad Patil</span>
              </h1>
              <p className="text-xl text-slate-600 mb-8 leading-relaxed font-mono">
                {'>'} Full Stack MERN Developer
              </p>
              <p className="text-lg text-slate-600 mb-8 leading-relaxed">
                Specializing in designing, developing, and deploying dynamic web applications using MongoDB, Express.js, React, and Node.js.
              </p>
              <div className="flex gap-4">
                <a href="/projects" className={`px-8 py-3 ${themeConfig.bgMain} ${themeConfig.bgHover} text-white rounded-lg font-medium transition-colors shadow-lg ${themeConfig.shadowMain}`}>
                  See My Work
                </a>
                <a href="/about" className={`px-8 py-3 bg-white ${themeConfig.textMain} ${themeConfig.bgLightHover} border ${themeConfig.borderLight} rounded-lg font-medium transition-colors`}>
                  My Story
                </a>
              </div>
            </>
          )}
        </motion.div>

        {/* Right-Side Foreground Elements */}
        <div className="w-full flex justify-center md:h-[400px]">
            <motion.div 
               className={`z-20 relative flex items-center justify-center ${isPro ? 'pointer-events-none' : ''}`}
               animate={{ y: [0, -10, 0] }}
               transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
            >
              {isPro ? (
                  <img 
                    src="/prasad_patil.jpeg" 
                    alt="Prasad Patil" 
                    className={`w-56 h-56 object-cover rounded-full border-4 border-slate-800 shadow-2xl ${themeConfig.shadowDark} opacity-90 transition-all duration-500`} 
                  />
              ) : (
                  <div className="transform scale-90 md:scale-100 hover:scale-[1.02] transition-transform duration-300">
                     <InteractiveTerminal />
                  </div>
              )}
            </motion.div>
        </div>

      </div>

      {/* Floating Bottom Bar: Social Links & Playback Control */}
      <div className="absolute bottom-6 w-full px-8 flex justify-between items-center z-20 pointer-events-none">
        {/* Play/Pause Background Animation */}
        <button 
          onClick={() => setIsAnimationPlaying(!isAnimationPlaying)}
          className={`pointer-events-auto p-3 rounded-full flex items-center justify-center transition-all shadow-lg backdrop-blur-md border ${isPro ? `bg-slate-800/80 ${themeConfig.textMain} border-slate-700 hover:bg-slate-700` : `bg-white/80 ${themeConfig.textMain} border-slate-200 hover:bg-slate-50`}`}
          title={isAnimationPlaying ? "Pause 3D Animations & Audio" : "Play 3D Animations & Audio"}
        >
          {isAnimationPlaying ? <Pause size={20} /> : <Play size={20} />}
        </button>

        {/* Social Links */}
        <div className={`pointer-events-auto flex items-center space-x-4 p-2 px-4 rounded-full backdrop-blur-md border shadow-lg ${isPro ? 'bg-slate-800/80 border-slate-700 text-slate-300' : 'bg-white/80 border-slate-200 text-slate-600'}`}>
          <a href="https://github.com/imprasadpatil" target="_blank" rel="noreferrer" className={`transition-colors ${themeConfig.textHover}`}>
            <Github size={20} />
          </a>
          <a href="https://www.linkedin.com/in/imprasadpatil/" target="_blank" rel="noreferrer" className={`transition-colors ${themeConfig.textHover}`}>
            <Linkedin size={20} />
          </a>
          <a href="/contact" className={`transition-colors ${themeConfig.textHover}`}>
            <Mail size={20} />
          </a>
        </div>
      </div>

    </div>
  );
};

export default Home;
