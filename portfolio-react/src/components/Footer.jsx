import { useTheme } from '../context/ThemeContext';
import { Github, Linkedin } from 'lucide-react';

const Footer = () => {
  const { mode } = useTheme();
  const isPro = mode === 'professional';

  return (
    <footer className={`${isPro ? 'bg-slate-900 text-slate-400 border-t border-slate-800' : 'bg-slate-50 text-slate-500 border-t border-slate-200'} py-12 text-center transition-colors duration-300`}>
      <div className="max-w-6xl mx-auto px-4">
        <p className="mb-6 text-lg">
          Want to work together?{' '}
          <a href="/contact" className={`font-semibold ${isPro ? 'text-blue-400 hover:text-blue-300' : 'text-blue-600 hover:text-blue-700'}`}>
            Get in touch
          </a>
        </p>

        <div className="flex justify-center space-x-6 mb-8 text-sm">
          <a 
            href="https://github.com/imprasadpatil" 
            target="_blank" 
            rel="noreferrer"
            className="flex items-center hover:text-blue-500 transition-colors"
          >
            <Github className="w-5 h-5 mr-2" /> GitHub
          </a>
          <a 
            href="https://www.linkedin.com/in/imprasadpatil/" 
            target="_blank" 
            rel="noreferrer"
            className="flex items-center hover:text-blue-500 transition-colors"
          >
            <Linkedin className="w-5 h-5 mr-2" /> LinkedIn
          </a>
        </div>

        <p className="text-sm opacity-80">
          © 2025 Prasad Patil. All Rights Reserved.
        </p>
      </div>
    </footer>
  );
};

export default Footer;
