import { useTheme } from '../context/ThemeContext';
import { motion } from 'framer-motion';

const About = () => {
  const { mode, themeConfig } = useTheme();
  const isPro = mode === 'professional';

  return (
    <div className={`min-h-[80vh] py-16 transition-colors duration-300 ${themeConfig.glassBg} ${isPro ? 'text-slate-200' : 'text-slate-800'}`}>
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <h1 className={`text-4xl font-bold mb-8 ${themeConfig.textMain}`}>
            {isPro ? 'Professional Overview' : 'About Me'}
          </h1>
        </motion.div>

        <motion.div 
          className={`p-8 rounded-2xl shadow-xl mb-12 border ${isPro ? `bg-slate-800 border-slate-700 shadow-xl ${themeConfig.shadowDark}` : 'bg-white border-slate-100'}`}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
        >
          {isPro ? (
            <>
              <h2 className="text-2xl font-semibold mb-4 text-white">Project Management Expertise</h2>
              <p className="mb-4 text-slate-300 leading-relaxed">
                As I transition into a project management role, I leverage my deep technical expertise as a MERN Stack Developer to bridge the gap between development teams and stakeholders. With nearly 3 years of hands-on technical experience, I understand the intricacies of software delivery from the ground up.
              </p>
              <ul className="list-disc pl-5 mb-6 space-y-2 text-slate-300">
                <li>Leading development sprints using Agile/Scrum methodologies.</li>
                <li>Coordinating tasks and ensuring the timely delivery of projects.</li>
                <li>Collaborating with cross-functional teams to optimize workflows and maintain code quality.</li>
                <li>Aligning technical architecture with business strategy to ensure scalable and secure solutions.</li>
              </ul>
              
              <h3 className={`text-xl font-semibold mb-4 mt-8 opacity-80 ${themeConfig.textMain}`}>Education</h3>
              <ul className="space-y-4 text-slate-300">
                <li className="flex items-start">
                  <span className={`${themeConfig.textMain} mr-2 mt-1`}>✓</span>
                  <div>
                    <strong>PGD in Project Management (2024–2026)</strong>
                    <p className="text-sm opacity-80">MIT School of Distance Education</p>
                  </div>
                </li>
                <li className="flex items-start">
                  <span className={`${themeConfig.textMain} mr-2 mt-1`}>✓</span>
                  <div>
                    <strong>Master of Computer Applications (2021–2023)</strong>
                    <p className="text-sm opacity-80">Bharati Vidyapeeth Institute (CGPA: 9.12)</p>
                  </div>
                </li>
              </ul>
            </>
          ) : (
            <>
              <h2 className="text-2xl font-semibold mb-4 text-slate-900">Technical Foundation</h2>
              <p className="mb-4 text-slate-600 leading-relaxed">
                I am a passionate MERN Stack Developer with nearly 3 years of hands-on experience building and deploying scalable web applications. I specialize in the entire development lifecycle, from designing dynamic React single-page applications to creating robust, secure RESTful APIs with Node.js and Express.
              </p>
              
              <div className="grid md:grid-cols-2 gap-8 my-8">
                <div>
                  <h3 className={`text-lg font-semibold mb-3 ${themeConfig.textMain}`}>Frontend Skills</h3>
                  <div className="flex flex-wrap gap-2 text-sm">
                    {['React JS', 'Redux', 'Context API', 'JavaScript (ES6+)', 'Tailwind CSS', 'Bootstrap', 'HTML5/CSS3'].map(skill => (
                      <span key={skill} className={`${themeConfig.bgLightSoft} ${themeConfig.textMain} px-3 py-1 rounded-full`}>{skill}</span>
                    ))}
                  </div>
                </div>
                <div>
                  <h3 className={`text-lg font-semibold mb-3 ${themeConfig.textMain}`}>Backend & Tools</h3>
                  <div className="flex flex-wrap gap-2 text-sm">
                    {['Node.js', 'Express.js', 'MongoDB', 'REST APIs', 'JWT Auth', 'Git', 'Docker', 'Postman'].map(skill => (
                      <span key={skill} className="bg-slate-100 text-slate-700 px-3 py-1 rounded-full">{skill}</span>
                    ))}
                  </div>
                </div>
              </div>

              <h3 className="text-xl font-semibold mb-4 text-slate-800 mt-8">Research Publications</h3>
              <div className="space-y-4">
                <div className="p-4 bg-slate-50 rounded-lg border border-slate-100">
                  <strong>Study of Robotic Surgeries in India</strong>
                  <p className="text-sm text-slate-500 mt-1">Explores robotics & AI in cancer surgery.</p>
                </div>
                <div className="p-4 bg-slate-50 rounded-lg border border-slate-100">
                  <strong>Artificial Intelligence & Tools in Pharmaceuticals</strong>
                  <p className="text-sm text-slate-500 mt-1">Overview of how AI transforms drug discovery.</p>
                </div>
              </div>
            </>
          )}
        </motion.div>

        {/* Testimonial Section */}
        <motion.div 
          className={`p-8 rounded-2xl ${isPro ? 'bg-slate-800/50 border border-slate-700' : 'bg-slate-100'}`}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <div className="max-w-2xl mx-auto text-center">
            <p className={`italic mb-6 text-lg ${isPro ? 'text-slate-300' : 'text-slate-600'}`}>
              "In addition to his strong technical skills, Prasad excelled in project coordination and client communication. He helped streamline processes and effectively managed client relationships, contributing significantly to our project success."
            </p>
            <div className="flex items-center justify-center space-x-4">
               <div>
                <h4 className={`font-semibold ${isPro ? 'text-white' : 'text-slate-900'}`}>Jitendra Sadangi</h4>
                <p className={`text-sm ${isPro ? 'text-slate-400' : 'text-slate-500'}`}>CEO at Chainworks</p>
              </div>
            </div>
          </div>
        </motion.div>

      </div>
    </div>
  );
};

export default About;
