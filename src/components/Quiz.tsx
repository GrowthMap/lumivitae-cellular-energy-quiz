import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ChevronRight, ChevronLeft, ArrowRight } from 'lucide-react';
import { cn } from '@/src/lib/utils';

interface Question {
  id: number;
  text: string;
  options: { text: string; score: number }[];
}

const questions: Question[] = [
  {
    id: 1,
    text: "How would you describe your energy most days?",
    options: [
      { text: "Strong and steady", score: 4 },
      { text: "Good in the morning, lower later in the day", score: 3 },
      { text: "Up and down depending on the day", score: 2 },
      { text: "I feel tired more often than I'd like", score: 1 },
    ],
  },
  {
    id: 2,
    text: "How do you usually feel when you wake up?",
    options: [
      { text: "Refreshed and ready to go", score: 4 },
      { text: "A little slow, but okay", score: 3 },
      { text: "Tired even after a full night", score: 2 },
      { text: "Drained before the day even starts", score: 1 },
    ],
  },
  {
    id: 3,
    text: "How often do you deal with brain fog or lack of focus?",
    options: [
      { text: "Rarely", score: 4 },
      { text: "Sometimes", score: 3 },
      { text: "Often", score: 2 },
      { text: "Almost daily", score: 1 },
    ],
  },
  {
    id: 4,
    text: "How well does your body recover from stress, workouts, or busy days?",
    options: [
      { text: "I bounce back quickly", score: 4 },
      { text: "I recover, but slower than I used to", score: 3 },
      { text: "It takes me a while to reset", score: 2 },
      { text: "I feel like I stay depleted", score: 1 },
    ],
  },
  {
    id: 5,
    text: "Which of these feels most true for you right now?",
    options: [
      { text: "I want more sustained energy", score: 4 },
      { text: "I want better focus and mental clarity", score: 3 },
      { text: "I want to feel stronger and recover better", score: 2 },
      { text: "I want to feel younger, healthier, and more vibrant", score: 1 },
    ],
  },
  {
    id: 6,
    text: "How would you describe your current wellness routine?",
    options: [
      { text: "Strong and consistent", score: 4 },
      { text: "Fairly good, but not perfect", score: 3 },
      { text: "Inconsistent", score: 2 },
      { text: "I've tried a lot, but I still feel like something is missing", score: 1 },
    ],
  },
  {
    id: 7,
    text: "How important is it to you to have a wellness solution that feels both effective and science-backed?",
    options: [
      { text: "Extremely important", score: 4 },
      { text: "Pretty important", score: 3 },
      { text: "Somewhat important", score: 2 },
      { text: "I mostly just want something that works", score: 1 },
    ],
  },
];

const results = [
  {
    tier: "The Vitality Optimizer",
    range: [23, 28],
    description: "You already have a strong foundation, but there may still be an opportunity to protect your energy, support recovery, and stay ahead of the curve.",
    bridge: "LVIQ becomes the premium daily protocol to help maintain momentum, support cellular health, and protect long-term vitality.",
    cta: "Support what's already working",
  },
  {
    tier: "The Hidden Drain",
    range: [18, 22],
    description: "You may be functioning well on the surface, but there are signs your body is carrying more internal stress than you realize — showing up as inconsistent energy, slower recovery, or subtle fatigue.",
    bridge: "LVIQ is positioned as targeted support to help address what's happening beneath the surface and restore stronger daily resilience.",
    cta: "Support your energy at the source",
  },
  {
    tier: "The Cellular Slowdown",
    range: [13, 17],
    description: "Your answers suggest your body may need more consistent support around energy, resilience, and recovery. You may be feeling the effects of stress, depletion, or a system that is no longer bouncing back as quickly.",
    bridge: "LVIQ is framed as the next-step daily protocol to help support energy production, recovery, and whole-body vitality at the cellular level.",
    cta: "Rebuild from the inside out",
  },
  {
    tier: "The Energy Reset",
    range: [7, 12],
    description: "Your results suggest you may be running on empty more often than you should. This is the clearest signal that your body likely needs deeper, more consistent support.",
    bridge: "LVIQ is presented as a structured, science-backed way to begin restoring energy, resilience, and wellness from a more foundational level.",
    cta: "Start your reset",
  },
];

export default function Quiz() {
  const [step, setStep] = useState(0); // 0: Start, 1-5: Questions, 6: Lead Form, 7: Results
  const [answers, setAnswers] = useState<number[]>([]);
  const [leadInfo, setLeadInfo] = useState({ name: '', email: '', phone: '' });

  const totalScore = answers.reduce((a, b) => a + b, 0);
  const result = results.find(r => totalScore >= r.range[0] && totalScore <= r.range[1]) || results[3];
  const energyScore = Math.round(((totalScore - questions.length) / (questions.length * 3)) * 100);

  const handleOptionSelect = (score: number) => {
    const newAnswers = [...answers, score];
    setAnswers(newAnswers);
    if (step < questions.length) {
      setStep(step + 1);
    } else {
      setStep(questions.length + 1);
    }
  };

  const handleBack = () => {
    if (step > 1) {
      setStep(step - 1);
      setAnswers(answers.slice(0, -1));
    } else {
      setStep(0);
    }
  };

  const handleLeadSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setStep(questions.length + 2); // Show results
  };

  return (
    <div className="w-full max-w-2xl mx-auto px-4 py-8">
      <AnimatePresence mode="wait">
        {step === 0 && (
          <motion.div
            key="start"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="liquid-glass p-10 md:p-16 rounded-[40px] text-center relative overflow-hidden"
          >
            <div className="relative z-10">
              <h2 className="text-3xl md:text-5xl font-sans font-bold mb-6 tracking-tight">Take the <br /><span className="text-lumi-teal">Cellular Energy Quiz</span></h2>
              <p className="text-lg text-white/60 mb-10 font-light leading-relaxed max-w-md mx-auto">
                Discover the hidden patterns impacting your vitality with our science-backed assessment.
              </p>
              <button
                onClick={() => setStep(1)}
                className="group relative bg-lumi-teal hover:bg-white text-lumi-dark font-bold py-5 px-12 rounded-full transition-all duration-500 transform hover:scale-105 active:scale-95 shadow-[0_0_40px_rgba(78,205,196,0.3)] overflow-hidden"
              >
                <span className="relative z-10 flex items-center gap-2">
                  Start Assessment <ChevronRight size={20} className="group-hover:translate-x-1 transition-transform" />
                </span>
                <div className="absolute inset-0 bg-gradient-to-r from-lumi-teal to-lumi-green opacity-0 group-hover:opacity-100 transition-opacity" />
              </button>
              <p className="mt-6 text-xs text-white/30 uppercase tracking-[0.2em]">Takes less than 2 minutes</p>
            </div>
          </motion.div>
        )}

        {step > 0 && step <= questions.length && (
          <motion.div
            key={`question-${step}`}
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -30 }}
            transition={{ type: "spring", damping: 25, stiffness: 120 }}
            className="liquid-glass p-10 md:p-16 rounded-[40px] relative"
          >
            <div className="flex justify-between items-center mb-12">
              <button onClick={handleBack} className="text-white/40 hover:text-lumi-teal flex items-center gap-2 transition-all font-medium group">
                <ChevronLeft size={20} className="group-hover:-translate-x-1 transition-transform" /> Back
              </button>
              <div className="flex flex-col items-end">
                <span className="text-[10px] uppercase tracking-[0.2em] text-lumi-teal mb-1 font-bold">Progress</span>
                <span className="text-sm font-mono text-white/50">{step} / {questions.length}</span>
              </div>
            </div>

            <div className="w-full bg-white/5 h-1.5 rounded-full mb-12 overflow-hidden border border-white/5">
              <motion.div
                className="bg-gradient-to-r from-lumi-teal to-lumi-green h-full shadow-[0_0_15px_rgba(78,205,196,0.5)]"
                initial={{ width: 0 }}
                animate={{ width: `${(step / questions.length) * 100}%` }}
                transition={{ duration: 0.8, ease: "circOut" }}
              />
            </div>

            <h3 className="text-2xl md:text-4xl font-sans font-semibold mb-12 leading-tight tracking-tight">
              {questions[step - 1].text}
            </h3>

            <div className="space-y-4">
              {questions[step - 1].options.map((option, idx) => (
                <motion.button
                  key={idx}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: idx * 0.1 }}
                  onClick={() => handleOptionSelect(option.score)}
                  className="w-full text-left p-6 md:p-8 rounded-[24px] bg-white/[0.03] border border-white/10 hover:bg-white/[0.08] hover:border-lumi-teal/40 transition-all duration-300 group flex justify-between items-center relative overflow-hidden"
                >
                  <span className="text-lg md:text-xl font-light text-white/80 group-hover:text-white transition-colors relative z-10">{option.text}</span>
                  <div className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center group-hover:bg-lumi-teal group-hover:text-lumi-dark transition-all duration-300 relative z-10">
                    <ChevronRight size={20} />
                  </div>
                  <div className="absolute inset-0 bg-gradient-to-r from-lumi-teal/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                </motion.button>
              ))}
            </div>
          </motion.div>
        )}

        {step === questions.length + 1 && (
          <motion.div
            key="lead-form"
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            className="liquid-glass p-10 md:p-16 rounded-[40px]"
          >
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-sans font-bold mb-4 tracking-tight">Analysis Complete</h2>
              <p className="text-white/50 font-light text-lg">Enter your details to unlock your personalized <br className="hidden md:block" /> Cellular Energy Score and Reset Roadmap.</p>
            </div>

            <form onSubmit={handleLeadSubmit} className="space-y-6 max-w-md mx-auto">
              <div className="space-y-2">
                <label className="block text-[10px] uppercase tracking-[0.2em] text-white/40 ml-4 font-bold">Full Name</label>
                <input
                  required
                  type="text"
                  value={leadInfo.name}
                  onChange={(e) => setLeadInfo({ ...leadInfo, name: e.target.value })}
                  className="w-full bg-white/[0.03] border border-white/10 rounded-2xl py-5 px-6 focus:outline-none focus:border-lumi-teal/50 focus:bg-white/[0.06] transition-all text-lg font-light"
                  placeholder="John Doe"
                />
              </div>
              <div className="space-y-2">
                <label className="block text-[10px] uppercase tracking-[0.2em] text-white/40 ml-4 font-bold">Email Address</label>
                <input
                  required
                  type="email"
                  value={leadInfo.email}
                  onChange={(e) => setLeadInfo({ ...leadInfo, email: e.target.value })}
                  className="w-full bg-white/[0.03] border border-white/10 rounded-2xl py-5 px-6 focus:outline-none focus:border-lumi-teal/50 focus:bg-white/[0.06] transition-all text-lg font-light"
                  placeholder="john@example.com"
                />
              </div>
              <div className="space-y-2">
                <label className="block text-[10px] uppercase tracking-[0.2em] text-white/40 ml-4 font-bold">Phone Number</label>
                <input
                  required
                  type="tel"
                  value={leadInfo.phone}
                  onChange={(e) => setLeadInfo({ ...leadInfo, phone: e.target.value })}
                  className="w-full bg-white/[0.03] border border-white/10 rounded-2xl py-5 px-6 focus:outline-none focus:border-lumi-teal/50 focus:bg-white/[0.06] transition-all text-lg font-light"
                  placeholder="+1 (555) 000-0000"
                />
              </div>
              <button
                type="submit"
                className="w-full bg-gradient-to-r from-lumi-teal to-lumi-green hover:from-white hover:to-white text-lumi-dark font-bold py-5 rounded-2xl transition-all duration-500 transform hover:scale-[1.02] active:scale-95 shadow-[0_20px_40px_rgba(78,205,196,0.2)] mt-8 text-lg"
              >
                Reveal My Score
              </button>
              <p className="text-center text-[10px] text-white/20 uppercase tracking-widest mt-6">
                Your data is secure and will never be shared.
              </p>
            </form>
          </motion.div>
        )}

        {step === questions.length + 2 && (
          <motion.div
            key="results"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            className="liquid-glass p-10 md:p-16 rounded-[40px] relative overflow-hidden"
          >
            <div className="flex flex-col items-center text-center mb-12 relative z-10">
              <span className="text-lumi-teal font-bold text-xs uppercase tracking-[0.3em] mb-3">Assessment Result</span>
              <h2 className="text-4xl md:text-5xl font-sans font-bold mb-6 tracking-tight">{result.tier}</h2>
              <div className="relative">
                <div className="text-7xl md:text-8xl font-sans font-black text-transparent bg-clip-text bg-gradient-to-r from-lumi-teal to-lumi-green">
                  {energyScore}%
                </div>
                <div className="text-[10px] uppercase tracking-[0.4em] text-white/30 font-bold mt-2">Energy Efficiency Score</div>
              </div>
            </div>

            <div className="space-y-6 relative z-10">
              <div className="p-8 rounded-3xl bg-white/[0.03] border border-white/10 backdrop-blur-sm">
                <h4 className="text-sm font-bold uppercase tracking-widest mb-4 flex items-center gap-3 text-lumi-teal">
                  Analysis
                </h4>
                <p className="text-white/70 font-light text-lg leading-relaxed">{result.description}</p>
              </div>

              <div className="p-8 rounded-3xl bg-lumi-teal/[0.03] border border-lumi-teal/20 backdrop-blur-sm">
                <h4 className="text-sm font-bold uppercase tracking-widest mb-4 flex items-center gap-3 text-lumi-teal">
                  Personalized Roadmap
                </h4>
                <p className="text-white/70 font-light text-lg leading-relaxed">{result.bridge}</p>
              </div>

              <button
                className="group w-full bg-white text-lumi-dark font-bold py-6 rounded-2xl transition-all duration-500 transform hover:scale-[1.02] active:scale-95 shadow-2xl flex items-center justify-center gap-3 text-xl mt-8"
              >
                {result.cta} <ArrowRight size={24} className="group-hover:translate-x-2 transition-transform" />
              </button>

              <button
                onClick={() => { setStep(0); setAnswers([]); }}
                className="w-full text-white/20 hover:text-white text-[10px] uppercase tracking-[0.2em] font-bold transition-all mt-8"
              >
                Restart Assessment
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
