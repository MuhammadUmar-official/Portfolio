import React from 'react';
import { motion } from 'motion/react';
import { GraduationCap, Calendar, BookOpen } from 'lucide-react';
import resumeData from '@/src/data/resume.json';

export const Education: React.FC = () => {
  const { education } = resumeData;

  return (
    <section id="education" className="py-24 px-6 bg-slate-950/30">
      <div className="max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-16"
        >
          <h2 className="text-3xl md:text-5xl font-bold text-white mb-4">Education</h2>
          <div className="h-1 w-20 bg-green-500 rounded-full mb-8" />
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {education.map((edu, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <div className="relative p-8 rounded-3xl bg-slate-900/40 border border-slate-800 hover:border-green-500/30 transition-all group overflow-hidden">
                <div className="absolute top-0 right-0 p-6 opacity-10 group-hover:opacity-20 transition-opacity">
                  <GraduationCap size={80} className="text-green-500" />
                </div>
                
                <div className="flex items-center gap-2 text-green-400 text-sm font-mono mb-4">
                  <Calendar size={14} />
                  {edu.dates}
                </div>
                
                <h3 className="text-2xl font-bold text-white mb-2">{edu.institution}</h3>
                <div className="flex items-center gap-2 text-slate-300 font-medium mb-4">
                  <BookOpen size={16} className="text-blue-500" />
                  {edu.degree}
                </div>
                
                <p className="text-slate-400 text-sm">
                  Specialization in {edu.field}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
