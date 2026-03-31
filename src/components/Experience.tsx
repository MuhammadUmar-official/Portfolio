import React from 'react';
import { motion } from 'motion/react';
import { Briefcase, Calendar, MapPin, ChevronRight } from 'lucide-react';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Badge } from "@/components/ui/badge";
import resumeData from '@/src/data/resume.json';

export const Experience: React.FC = () => {
  const { experience } = resumeData;

  return (
    <section id="experience" className="py-24 px-6">
      <div className="max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-16"
        >
          <h2 className="text-3xl md:text-5xl font-bold text-white mb-4">Professional Journey</h2>
          <div className="h-1 w-20 bg-blue-500 rounded-full mb-8" />
          <p className="text-slate-400 max-w-2xl">
            A timeline of my professional growth and contributions in the field of Data Science and AI.
          </p>
        </motion.div>

        <div className="space-y-8">
          <Accordion type="single" collapsible className="w-full space-y-4">
            {experience.map((job, index) => (
              <motion.div
                key={`${job.company}-${index}`}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <AccordionItem
                  value={`item-${index}`}
                  className="border border-slate-800 bg-slate-900/50 backdrop-blur-sm rounded-2xl px-6 overflow-hidden"
                >
                  <AccordionTrigger className="hover:no-underline py-6">
                    <div className="flex flex-col md:flex-row md:items-center justify-between w-full text-left gap-4">
                      <div>
                        <h3 className="text-xl font-bold text-white group-hover:text-blue-400 transition-colors">
                          {job.role}
                        </h3>
                        <div className="flex items-center gap-2 text-blue-400 font-medium mt-1">
                          <Briefcase className="h-4 w-4" />
                          {job.company}
                        </div>
                      </div>
                      <div className="flex flex-wrap gap-3">
                        <Badge variant="secondary" className="bg-slate-800 text-slate-300 hover:bg-slate-700">
                          <Calendar className="h-3 w-3 mr-1" />
                          {job.dates}
                        </Badge>
                        {job.location && (
                          <Badge variant="secondary" className="bg-slate-800 text-slate-300 hover:bg-slate-700">
                            <MapPin className="h-3 w-3 mr-1" />
                            {job.location}
                          </Badge>
                        )}
                      </div>
                    </div>
                  </AccordionTrigger>
                  <AccordionContent className="pb-6">
                    <div className="space-y-4 pt-2">
                      {job.bullets.length > 0 ? (
                        <ul className="space-y-3">
                          {job.bullets.map((bullet, i) => (
                            <li key={i} className="flex gap-3 text-slate-400 leading-relaxed">
                              <ChevronRight className="h-5 w-5 text-blue-500 shrink-0 mt-0.5" />
                              <span>{bullet}</span>
                            </li>
                          ))}
                        </ul>
                      ) : (
                        <p className="text-slate-500 italic">No specific details provided for this role.</p>
                      )}
                      
                      {job.company === "Sysslan IT Solutions" && (
                        <div className="mt-6 p-4 rounded-xl bg-blue-500/5 border border-blue-500/10">
                          <h4 className="text-sm font-semibold text-blue-400 uppercase tracking-wider mb-3">Impact Highlights</h4>
                          <div className="flex flex-wrap gap-2">
                            {["Regression", "Classification", "Clustering", "Pipelines", "Optimization"].map((tag) => (
                              <Badge key={tag} className="bg-blue-500/10 text-blue-400 border-blue-500/20">
                                {tag}
                              </Badge>
                            ))}
                          </div>
                        </div>
                      )}
                    </div>
                  </AccordionContent>
                </AccordionItem>
              </motion.div>
            ))}
          </Accordion>
        </div>
      </div>
    </section>
  );
};
