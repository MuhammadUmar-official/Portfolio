import React from 'react';
import { motion } from 'motion/react';
import { Trophy, Target, Zap, Award } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import resumeData from '@/src/data/resume.json';

export const Achievements: React.FC = () => {
  const { achievements } = resumeData;

  const icons = [Trophy, Target, Zap, Award];

  return (
    <section id="achievements" className="py-24 px-6 bg-slate-950/50">
      <div className="max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-16 text-center"
        >
          <h2 className="text-3xl md:text-5xl font-bold text-white mb-4">Key Achievements</h2>
          <div className="h-1 w-20 bg-purple-500 rounded-full mx-auto mb-8" />
          <p className="text-slate-400 max-w-2xl mx-auto">
            Measurable impact and technical milestones achieved throughout my career.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {achievements.map((item, index) => {
            const Icon = icons[index % icons.length];
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                whileHover={{ y: -5 }}
              >
                <Card className="bg-slate-900/40 border-slate-800 backdrop-blur-md h-full group hover:border-purple-500/50 transition-all duration-300">
                  <CardHeader className="flex flex-row items-center gap-4">
                    <div className="p-3 rounded-xl bg-purple-500/10 text-purple-400 group-hover:bg-purple-500 group-hover:text-white transition-all duration-300">
                      <Icon className="h-6 w-6" />
                    </div>
                    <CardTitle className="text-xl text-white">{item.title}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-slate-400 mb-4 leading-relaxed">
                      {item.context}
                    </p>
                    {item.metrics && (
                      <div className="flex flex-wrap gap-2">
                        {item.metrics.map((metric, i) => (
                          <span
                            key={i}
                            className="text-xs font-mono px-2 py-1 rounded bg-purple-500/10 text-purple-400 border border-purple-500/20"
                          >
                            {metric}
                          </span>
                        ))}
                      </div>
                    )}
                  </CardContent>
                </Card>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
