import { useTheme } from '../context/ThemeContext';
import { motion } from 'framer-motion';
import { Mail, Phone, MapPin, Send } from 'lucide-react';

const Contact = () => {
  const { mode, themeConfig } = useTheme();
  const isPro = mode === 'professional';

  return (
    <div className={`min-h-[80vh] py-16 transition-colors duration-300 ${themeConfig.glassBg} ${isPro ? 'text-slate-100' : 'text-slate-900'}`}>
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <motion.div
           initial={{ opacity: 0, y: 20 }}
           animate={{ opacity: 1, y: 0 }}
           transition={{ duration: 0.5 }}
           className="text-center mb-16"
        >
          <h1 className={`text-4xl font-bold mb-4 ${themeConfig.textMain}`}>
            Get in Touch
          </h1>
          <p className={`text-lg max-w-2xl mx-auto ${isPro ? 'text-slate-400' : 'text-slate-600'}`}>
            {isPro 
              ? 'I am currently exploring new strategic roles in Project Management and leadership. Feel free to reach out to discuss potential collaborations.' 
              : 'Interested in working together? Drop me a message and I will get back to you as soon as possible!'}
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-12">
          {/* Contact Info */}
          <motion.div 
            className="space-y-8"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            <div className={`flex items-start p-4 rounded-2xl ${isPro ? 'bg-slate-800 border border-slate-700' : 'bg-white border border-slate-100 shadow-sm'}`}>
              <div className={`p-3 rounded-full mr-4 ${themeConfig.bgLightSoft} ${themeConfig.textMain}`}>
                <Mail className="w-6 h-6" />
              </div>
              <div>
                <h3 className="text-lg font-semibold mb-1">Email</h3>
                <a href="mailto:contact@prasadpatil.com" className={`text-sm hover:underline ${isPro ? 'text-slate-400' : 'text-slate-600'}`}>
                  contact@example.com
                </a>
              </div>
            </div>

            <div className={`flex items-start p-4 rounded-2xl ${isPro ? 'bg-slate-800 border border-slate-700' : 'bg-white border border-slate-100 shadow-sm'}`}>
              <div className={`p-3 rounded-full mr-4 ${themeConfig.bgLightSoft} ${themeConfig.textMain}`}>
                <Phone className="w-6 h-6" />
              </div>
              <div>
                <h3 className="text-lg font-semibold mb-1">Phone</h3>
                <p className={`text-sm ${isPro ? 'text-slate-400' : 'text-slate-600'}`}>+91 98765 43210</p>
              </div>
            </div>

            <div className={`flex items-start p-4 rounded-2xl ${isPro ? 'bg-slate-800 border border-slate-700' : 'bg-white border border-slate-100 shadow-sm'}`}>
              <div className={`p-3 rounded-full mr-4 ${themeConfig.bgLightSoft} ${themeConfig.textMain}`}>
                <MapPin className="w-6 h-6" />
              </div>
              <div>
                <h3 className="text-lg font-semibold mb-1">Location</h3>
                <p className={`text-sm ${isPro ? 'text-slate-400' : 'text-slate-600'}`}>Pune, Maharashtra, India</p>
              </div>
            </div>
          </motion.div>

          {/* Contact Form */}
          <motion.div 
            className={`p-8 rounded-2xl ${isPro ? 'bg-slate-800 border border-slate-700' : 'bg-white shadow-xl shadow-slate-200/50 border border-slate-100'}`}
             initial={{ opacity: 0, x: 20 }}
             animate={{ opacity: 1, x: 0 }}
             transition={{ duration: 0.5, delay: 0.3 }}
          >
            <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
              <div>
                <label className={`block text-sm font-medium mb-2 ${isPro ? 'text-slate-300' : 'text-slate-700'}`}>Name</label>
                <input 
                  type="text" 
                  className={`w-full px-4 py-3 rounded-xl border focus:outline-none focus:ring-2 transition-all ${
                    isPro 
                      ? 'bg-slate-900 border-slate-700 focus:ring-blue-500/50 focus:border-blue-500' 
                      : 'bg-slate-50 border-slate-200 focus:ring-blue-200 focus:border-blue-500'
                  }`} 
                  placeholder="Your Name"
                />
              </div>
              <div>
                <label className={`block text-sm font-medium mb-2 ${isPro ? 'text-slate-300' : 'text-slate-700'}`}>Email</label>
                <input 
                  type="email" 
                  className={`w-full px-4 py-3 rounded-xl border focus:outline-none focus:ring-2 transition-all ${
                    isPro 
                      ? 'bg-slate-900 border-slate-700 focus:ring-blue-500/50 focus:border-blue-500' 
                      : 'bg-slate-50 border-slate-200 focus:ring-blue-200 focus:border-blue-500'
                  }`} 
                  placeholder="your@email.com"
                />
              </div>
              <div>
                <label className={`block text-sm font-medium mb-2 ${isPro ? 'text-slate-300' : 'text-slate-700'}`}>Message</label>
                <textarea 
                  rows={4}
                  className={`w-full px-4 py-3 rounded-lg outline-none transition-all border resize-none ${
                    isPro 
                      ? `bg-slate-900 border-slate-700 ${themeConfig.focusRing} ${themeConfig.focusBorder}` 
                      : `bg-slate-50 border-slate-200 ${themeConfig.focusRing} ${themeConfig.focusBorder}`
                  }`} 
                  placeholder="How can I help you?"
                />
              </div>
                <button
                  type="submit"
                  className={`w-full py-3 px-4 flex items-center justify-center rounded-lg text-white font-medium transition-colors shadow-lg ${themeConfig.bgMain} ${themeConfig.bgHover} ${themeConfig.shadowMain}`}
                >
                <Send className="w-5 h-5 mr-3" /> Send Message
              </button>
            </form>
          </motion.div>
        </div>

      </div>
    </div>
  );
};

export default Contact;
