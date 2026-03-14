import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Database, Server, Component, Terminal, CheckCircle2 } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';

export default function InteractiveTerminal() {
  const { themeConfig } = useTheme();
  const [step, setStep] = useState(0);
  const [logs, setLogs] = useState([]);

  const addLog = (msg) => setLogs(prev => [...prev, msg].slice(-4)); // keep last 4 logs

  const runBackend = () => {
    setStep(1);
    addLog("> Initializing Node.js Runtime...");
    setTimeout(() => addLog("> Connecting to MongoDB Atlas..."), 800);
    setTimeout(() => {
        addLog("> Database Connected. API Routes Registered.");
        setStep(2);
    }, 1800);
  };

  const runFrontend = () => {
    setStep(3);
    addLog("> Booting React Application...");
    setTimeout(() => addLog("> Hydrating UI Components..."), 800);
    setTimeout(() => {
        addLog("> Application Ready.");
        setStep(4);
    }, 1800);
  };

  const reset = () => {
    setStep(0);
    setLogs([]);
  };

  return (
    <div className={`w-full max-w-md bg-slate-900 rounded-xl overflow-hidden border border-slate-700 shadow-2xl ${themeConfig.shadowDark} font-mono text-sm`}>
      <div className="bg-slate-800 px-4 py-2 flex items-center gap-2 border-b border-slate-700">
        <div className="flex gap-1.5">
          <div className="w-3 h-3 rounded-full bg-red-500"></div>
          <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
          <div className="w-3 h-3 rounded-full bg-green-500"></div>
        </div>
        <span className="text-slate-400 text-xs ml-2 flex items-center gap-1">
          <Terminal size={12} /> prasad@dev: ~/portfolio
        </span>
      </div>
      
      <div className="p-5 min-h-[160px] flex flex-col">
        {/* Logs */}
        <div className="flex-1 space-y-2 mb-4">
          <AnimatePresence>
            {logs.map((log, i) => (
              <motion.div 
                key={i + log}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                className={`${log.includes('Connected') || log.includes('Ready') ? 'text-green-400' : themeConfig.textMain}`}
              >
                {log}
              </motion.div>
            ))}
          </AnimatePresence>
          {step === 0 && <span className="text-slate-500">Waiting for commands...</span>}
        </div>

        {/* Controls */}
        <div className="grid grid-cols-2 gap-3 mt-auto">
           {step === 0 && (
             <button 
               onClick={runBackend}
               className={`col-span-2 bg-slate-800 ${themeConfig.bgLightHover} ${themeConfig.textMain} border ${themeConfig.borderLight} py-2 rounded-lg flex items-center justify-center gap-2 transition-all hover:scale-[1.02]`}
             >
               <Server size={16} /> Deploy Architecture
             </button>
          )}

          {step === 2 && (
             <button 
               onClick={runFrontend}
               className={`col-span-2 bg-slate-800 ${themeConfig.bgLightHover} ${themeConfig.textMain} border ${themeConfig.borderLight} py-2 rounded-lg flex items-center justify-center gap-2 transition-all hover:scale-[1.02]`}
             >
               <Component size={16} /> Build Frontend
             </button>
          )}

          {step === 4 && (
            <motion.div 
               initial={{ opacity: 0, scale: 0.9 }} 
               animate={{ opacity: 1, scale: 1 }}
               className="col-span-2 flex items-center justify-between"
            >
              <div className="flex items-center text-green-400 gap-2 font-semibold">
                <CheckCircle2 size={18} /> Full Stack Deployed
              </div>
              <button onClick={reset} className="text-xs text-slate-500 hover:text-white underline">
                Reset Environment
              </button>
            </motion.div>
          )}

          {(step === 1 || step === 3) && (
            <div className="col-span-2 text-center text-slate-500 animate-pulse py-2">
               Processing...
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
