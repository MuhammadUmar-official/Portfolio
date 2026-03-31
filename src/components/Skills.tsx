import React from 'react';
import { motion } from 'motion/react';
import { Badge } from "@/components/ui/badge";
import resumeData from '@/src/data/resume.json';

export const Skills: React.FC = () => {
  const { skills, languages, certifications } = resumeData;

  return (
    <section id="skills" className="py-24 px-6">
      <div className="max-w-5xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-8">Technical Arsenal</h2>
            <div className="space-y-10">
              {skills.map((category, idx) => (
                <div key={idx}>
                  <h3 className="text-sm font-semibold text-slate-500 uppercase tracking-[0.2em] mb-4">
                    {category.category} Skills
                  </h3>
                  <div className="flex flex-wrap gap-3">
                    {category.items.map((skill, i) => (
                      <motion.div
                        key={i}
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                      >
                        <Badge className="bg-slate-900 hover:bg-blue-600 text-slate-300 hover:text-white border-slate-800 px-4 py-2 text-sm transition-all duration-300">
                          {skill}
                        </Badge>
                      </motion.div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="space-y-12"
          >
            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-white mb-8">Languages</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {languages.map((lang, i) => (
                  <div key={i} className="p-4 rounded-2xl bg-slate-900/50 border border-slate-800">
                    <div className="text-white font-bold mb-1">{lang.language}</div>
                    <div className="text-sm text-blue-400">{lang.proficiency}</div>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-white mb-8">Certifications</h2>
              <div className="space-y-4">
                {certifications.map((cert, i) => (
                  <div key={i} className="flex items-center gap-4 p-4 rounded-2xl bg-slate-900/50 border border-slate-800 group hover:border-blue-500/30 transition-all">
                    <div className="h-2 w-2 rounded-full bg-blue-500 group-hover:scale-150 transition-transform" />
                    <span className="text-slate-300">{cert}</span>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
