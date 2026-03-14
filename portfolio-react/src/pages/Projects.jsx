import { useTheme } from '../context/ThemeContext';
import { motion } from 'framer-motion';
import { ExternalLink, Database, Server, Component, ShieldCheck } from 'lucide-react';

const Projects = () => {
  const { mode, themeConfig } = useTheme();
  const isPro = mode === 'professional';

  const projects = [
    {
      id: "maha-ayudaan",
      title: "Maha-Ayudaan",
      shortDesc: "Government Organ Donation System",
      proDesc: "Coordinated the development of a statewide organ donation coordination system, managing deliverables for critical government healthcare infrastructure.",
      devDesc: "Developed a full-stack system using MongoDB, Express.js, React, and Node.js to coordinate statewide organ donation operations effectively.",
      role: "Full-stack Developer",
      tech: ["MongoDB", "Express.js", "React", "Node.js"],
      icon: <Database className="w-6 h-6" />
    },
    {
      id: "ayudaan",
      title: "Ayudaan",
      shortDesc: "Hospital Data Management",
      proDesc: "Delivered a commercial hospital documentation and data management system deployed across a robust local area network architecture.",
      devDesc: "Engineered scalable backend architecture utilizing Node.js, Express.js, and MySQL for commercial hospital data management.",
      role: "Backend Developer",
      tech: ["Node.js", "Express.js", "MySQL"],
      icon: <Server className="w-6 h-6" />
    },
    {
      id: "kalpvruksha",
      title: "Kalpvruksha Smart GR System",
      shortDesc: "RAG Architecture System",
      proDesc: "Oversaw the integration of an advanced RAG chatbot designed to simplify Government Resolutions for wider accessibility.",
      devDesc: "Built responsive frontend UI components using React, interfacing with a Python/FastAPI backend powered by RAG architecture.",
      role: "Frontend Developer",
      tech: ["React", "FastAPI", "Python"],
      icon: <Component className="w-6 h-6" />
    },
    {
      id: "pdmi",
      title: "PDMI Portal",
      shortDesc: "Role Based Access Control",
      proDesc: "Managed the deployment of a comprehensive RBAC system ensuring stringent security controls across multiple organizational platforms.",
      devDesc: "Implemented a complex Role-Based Access Control system for managing users, roles, and permissions securely using the MERN stack.",
      role: "Full-stack Developer",
      tech: ["Node.js", "React", "MongoDB"],
      icon: <ShieldCheck className="w-6 h-6" />
    }
  ];

  return (
    <div className={`min-h-[80vh] py-16 transition-colors duration-300 ${themeConfig.glassBg}`}>
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <motion.div
           initial={{ opacity: 0, y: 20 }}
           animate={{ opacity: 1, y: 0 }}
           transition={{ duration: 0.5 }}
           className="text-center mb-16"
        >
          <h1 className={`text-4xl font-bold mb-4 ${isPro ? 'text-white' : 'text-slate-900'}`}>
            {isPro ? 'Portfolio of Delivered Value' : 'Technical Projects'}
          </h1>
          <p className={`text-lg max-w-2xl mx-auto ${isPro ? 'text-slate-400' : 'text-slate-600'}`}>
            {isPro 
              ? 'A track record of managing and delivering robust software solutions that solve complex business and operational challenges.' 
              : 'A showcase of applications built utilizing modern web technologies and robust architectural patterns.'}
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8">
          {projects.map((proj, idx) => (
            <motion.div
              key={proj.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1, duration: 0.5 }}
              className={`group relative rounded-2xl p-8 border hover:shadow-2xl transition-all duration-300 overflow-hidden ${
                isPro 
                  ? `bg-slate-800 border-slate-700 hover:border-slate-500 hover:bg-slate-800/80 ${themeConfig.shadowDark}` 
                  : 'bg-white border-slate-200 hover:border-slate-300 shadow-xl shadow-slate-200/50'
              }`}
            >
              <div className="flex justify-between items-start mb-6">
                <div className={`p-3 rounded-xl ${themeConfig.bgLightSoft} ${themeConfig.textMain}`}>
                  {proj.icon}
                </div>
                <div className={`text-sm font-medium px-3 py-1 rounded-full ${isPro ? 'bg-slate-700 text-slate-300' : 'bg-slate-100 text-slate-600'}`}>
                  {proj.role}
                </div>
              </div>

              <h3 className={`text-2xl font-bold mb-2 ${isPro ? 'text-white' : 'text-slate-900'}`}>
                {proj.title}
              </h3>
              
              <p className={`text-sm font-medium mb-4 uppercase tracking-wider ${themeConfig.textMain}`}>
                {proj.shortDesc}
              </p>

              <p className={`mb-6 line-clamp-3 leading-relaxed ${isPro ? 'text-slate-400' : 'text-slate-600'}`}>
                {isPro ? proj.proDesc : proj.devDesc}
              </p>

              <div className="flex flex-wrap gap-2 mt-auto">
                {proj.tech.map((t) => (
                  <span 
                    key={t}
                    className={`text-xs font-medium px-2.5 py-1 rounded-md ${
                      isPro 
                        ? 'bg-slate-900/50 text-slate-300 border border-slate-700' 
                        : 'bg-slate-50 text-slate-600 border border-slate-200'
                    }`}
                  >
                    {t}
                  </span>
                ))}
              </div>

              {/* Decorative gradient line */}
              <div className={`absolute bottom-0 left-0 h-1 w-full bg-gradient-to-r ${themeConfig.fromGradient} to-transparent opacity-0 transform translate-y-full group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300`} />
            </motion.div>
          ))}
        </div>

      </div>
    </div>
  );
};

export default Projects;
