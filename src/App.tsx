import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ArrowRight, Globe } from 'lucide-react';
import Quiz from './components/Quiz';

export default function App() {
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    const loopAt = 3.017; // 3 seconds 17 milliseconds
    const handleTimeUpdate = () => {
      if (video.currentTime >= loopAt) {
        video.currentTime = 0;
      }
    };
    video.addEventListener('timeupdate', handleTimeUpdate);
    return () => video.removeEventListener('timeupdate', handleTimeUpdate);
  }, []);

  return (
    <div className="min-h-screen flex flex-col selection:bg-lumi-teal/30 selection:text-lumi-teal bg-lumi-dark">
      {/* Sticky Banner */}
      <div className="bg-lumi-teal text-lumi-dark py-2.5 px-4 text-center text-sm font-semibold tracking-wide z-[60] sticky top-0 shadow-lg">
        <a href="#quiz" className="hover:underline flex items-center justify-center gap-2">
          What’s Draining Your Energy? Take this 2-Minute Quiz <ArrowRight size={14} />
        </a>
      </div>

      {/* Centered Logo Header */}
      <header className="w-full py-12 flex justify-center z-50">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <img 
            src="https://lumistaging.com/wp-content/uploads/2025/10/lumivitae-logo-white.svg" 
            alt="LumiVitae" 
            className="h-10 md:h-12"
          />
        </motion.div>
      </header>

      <main className="flex-grow flex flex-col items-center">
        {/* Hero & Quiz Section */}
        <section id="quiz" className="relative w-full min-h-[80vh] flex flex-col items-center justify-center overflow-hidden px-6 pb-24">
          {/* Background Video */}
          <div className="absolute inset-0 z-0">
            <video 
              autoPlay 
              muted 
              loop 
              playsInline
              className="w-full h-full object-cover opacity-30"
            >
              <source src="https://www.lumivitae.com/wp-content/uploads/2026/01/homepage-hero-background.mp4" type="video/mp4" />
            </video>
            <div className="absolute inset-0 bg-gradient-to-b from-lumi-dark via-transparent to-lumi-dark" />
          </div>

          <div className="relative z-10 w-full max-w-4xl mx-auto">
            <div className="text-center mb-12">
              <motion.h1 
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8 }}
                className="text-4xl md:text-6xl lg:text-7xl font-sans font-bold leading-[1.1] tracking-tight mb-6"
              >
                What’s Your <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-lumi-teal to-lumi-green italic font-serif">Cellular Energy Score?</span>
              </motion.h1>
              <motion.p 
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: 0.2 }}
                className="text-lg md:text-xl text-white/60 font-light max-w-2xl mx-auto leading-relaxed"
              >
                Take this quick 2-minute quiz to discover what’s impacting your energy, focus and vitality (and get a personalized energy reset roadmap)
              </motion.p>
            </div>

            <Quiz />
          </div>
        </section>

        {/* Sales Section 1 */}
        <section className="w-full min-h-screen px-6 bg-lumi-dark relative overflow-hidden flex items-center">
          <div className="max-w-7xl mx-auto w-full flex flex-col md:flex-row items-center gap-12 md:gap-16 py-16">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="flex-shrink-0 md:w-[40%] space-y-8"
            >
              <h2 className="text-4xl md:text-5xl lg:text-6xl font-sans font-bold leading-[1.1] tracking-tight">
                Discover What May Be <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-lumi-teal to-lumi-green italic font-serif">Draining Your Energy</span>
              </h2>
              <p className="text-lg md:text-xl text-white/60 font-light leading-relaxed">
                Answer a few simple questions and get a personalized result designed to help you better understand your body’s current energy and wellness patterns.
              </p>
              <a
                href="#quiz"
                className="inline-flex items-center gap-3 bg-white text-lumi-dark font-bold py-4 px-8 rounded-full transition-all duration-300 transform hover:scale-105 hover:bg-lumi-teal group"
              >
                See My Score <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
              </a>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="flex-1 w-full relative"
            >
              <div className="absolute inset-0 bg-lumi-teal/20 blur-[100px] rounded-full pointer-events-none"></div>
              <div className="relative z-10 rounded-[32px] overflow-hidden">
                <video
                  ref={videoRef}
                  src="/lviq_bubbles_edited.mp4"
                  autoPlay
                  muted
                  playsInline
                  className="w-full h-auto opacity-90"
                />
                <div className="absolute inset-0 bg-gradient-to-r from-lumi-dark via-transparent to-lumi-dark pointer-events-none" />
                <div className="absolute inset-0 bg-gradient-to-b from-lumi-dark via-transparent to-lumi-dark pointer-events-none" />
              </div>
            </motion.div>
          </div>
        </section>

        {/* Sales Section 2 */}
        <section className="w-full py-24 md:py-32 px-6 bg-gradient-to-b from-lumi-dark to-black relative">
          <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-white/10 to-transparent"></div>
          <div className="max-w-4xl mx-auto text-center space-y-8">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="flex flex-col items-center"
            >
              <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-white/5 text-lumi-teal mb-8 border border-white/10 relative overflow-hidden group">
                <div className="absolute inset-0 bg-lumi-teal/20 opacity-0 group-hover:opacity-100 transition-opacity"></div>
                <ArrowRight size={24} className="-rotate-90 group-hover:-translate-y-1 transition-transform" />
              </div>
              <h2 className="text-4xl md:text-5xl lg:text-6xl font-sans font-bold leading-[1.1] tracking-tight mb-6">
                What Is Your Body <br className="md:hidden" /><span className="text-transparent bg-clip-text bg-gradient-to-r from-lumi-teal to-lumi-green italic font-serif">Telling You?</span>
              </h2>
              <p className="text-lg md:text-xl text-white/60 font-light max-w-2xl mx-auto leading-relaxed mb-10">
                This short quiz helps uncover the patterns behind fatigue, brain fog, slower recovery, and feeling &quot;off&quot; (and points you toward your next step).
              </p>
              <a 
                href="#quiz"
                className="inline-flex items-center gap-3 bg-gradient-to-r from-lumi-teal to-lumi-green text-lumi-dark font-bold py-5 px-10 rounded-full transition-all duration-300 transform hover:scale-[1.02] active:scale-95 group shadow-[0_0_40px_rgba(78,205,196,0.2)] hover:shadow-[0_0_60px_rgba(78,205,196,0.4)]"
              >
                Get The Plan My Body's Begging For <ArrowRight size={20} className="group-hover:-translate-y-1 -rotate-45 transition-transform" />
              </a>
            </motion.div>
          </div>
        </section>
      </main>

      {/* Minimal Footer */}
      <footer className="py-12 border-t border-white/5 bg-black/20 backdrop-blur-sm">
        <div className="max-w-7xl mx-auto px-6 flex flex-col items-center gap-8">
          <img 
            src="https://lumistaging.com/wp-content/uploads/2025/10/lumivitae-logo-white.svg" 
            alt="LumiVitae" 
            className="h-6 opacity-50"
          />
          <div className="flex flex-wrap justify-center gap-8 text-[10px] uppercase tracking-[0.2em] text-white/30 font-medium">
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
            <a href="#" className="hover:text-white transition-colors">Returns</a>
          </div>
          <p className="text-white/20 text-[10px] uppercase tracking-widest">
            © 2026 LumiVitae, Lda. All rights reserved.
          </p>
        </div>
      </footer>
    </div>
  );
}

