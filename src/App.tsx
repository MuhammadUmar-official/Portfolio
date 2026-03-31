import React, { useState, useEffect } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { SplashScreen } from './components/SplashScreen';
import { AnimatedBackground } from './components/AnimatedBackground';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { Experience } from './components/Experience';
import { Achievements } from './components/Achievements';
import { Skills } from './components/Skills';
import { Education } from './components/Education';
import { Mail, Github, Linkedin, ArrowUp } from 'lucide-react';
import { Button } from '@/components/ui/button';

export default function App() {
  const [showSplash, setShowSplash] = useState(true);
  const [showScrollTop, setShowScrollTop] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setShowScrollTop(window.scrollY > 500);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="relative min-h-screen selection:bg-blue-500/30">
      <AnimatePresence mode="wait">
        {showSplash ? (
          <SplashScreen key="splash" onComplete={() => setShowSplash(false)} />
        ) : (
          <motion.div
            key="content"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1 }}
          >
            <AnimatedBackground />
            <Navbar />
            
            <main>
              <Hero />
              <Experience />
              <Achievements />
              <Skills />
              <Education />
              
              {/* Contact Section */}
              <section id="contact" className="py-24 px-6 bg-slate-950">
                <div className="max-w-3xl mx-auto text-center">
                  <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    className="p-12 rounded-[3rem] bg-gradient-to-b from-blue-600/10 to-purple-600/10 border border-blue-500/20 backdrop-blur-xl"
                  >
                    <h2 className="text-4xl md:text-6xl font-bold text-white mb-6">Let's Build Something Intelligent</h2>
                    <p className="text-slate-400 text-lg mb-10">
                      I'm always open to discussing data science projects, AI solutions, or professional opportunities.
                    </p>
                    <div className="flex flex-wrap justify-center gap-4">
                      <Button
                        size="lg"
                        className="bg-blue-600 hover:bg-blue-700 text-white rounded-full px-8"
                        asChild
                      >
                        <a href="mailto:muhammadumarbinabdulkhaliq@gmail.com">
                          <Mail className="mr-2 h-4 w-4" />
                          Email Me
                        </a>
                      </Button>
                      <Button
                        size="lg"
                        variant="outline"
                        className="border-slate-700 text-slate-300 hover:bg-slate-800 rounded-full px-8"
                        asChild
                      >
                        <a href="https://www.linkedin.com/in/muhammad-umar-ai-ml" target="_blank" rel="noopener noreferrer">
                          <Linkedin className="mr-2 h-4 w-4" />
                          LinkedIn
                        </a>
                      </Button>
                    </div>
                  </motion.div>
                </div>
              </section>
            </main>

            <footer className="py-12 px-6 border-t border-slate-900 text-center">
              <div className="max-w-5xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
                <div className="text-slate-500 text-sm">
                  © 2026 Muhammad Umer. All rights reserved.
                </div>
                <div className="flex items-center gap-6">
                  <a href="#" className="text-slate-500 hover:text-white transition-colors">
                    <Github size={20} />
                  </a>
                  <a href="https://www.linkedin.com/in/muhammad-umar-ai-ml" className="text-slate-500 hover:text-white transition-colors">
                    <Linkedin size={20} />
                  </a>
                </div>
              </div>
            </footer>

            {/* Scroll to top button */}
            <AnimatePresence>
              {showScrollTop && (
                <motion.button
                  initial={{ opacity: 0, scale: 0.5 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.5 }}
                  onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
                  className="fixed bottom-8 right-8 z-50 p-4 rounded-full bg-blue-600 text-white shadow-xl shadow-blue-600/20 hover:bg-blue-700 transition-colors"
                >
                  <ArrowUp size={20} />
                </motion.button>
              )}
            </AnimatePresence>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
