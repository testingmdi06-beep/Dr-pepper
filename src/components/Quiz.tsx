import * as React from "react";
import { motion, AnimatePresence } from "motion/react";
import { Sparkles, ArrowRight, RotateCcw, Loader2 } from "lucide-react";

const QUESTIONS = [
  {
    id: "vibe",
    text: "How are you feeling today?",
    options: ["Bold & Energetic", "Chill & Relaxed", "Sophisticated & Elegant", "Indulgent & Sweet"]
  },
  {
    id: "flavor",
    text: "Pick a flavor profile you enjoy most:",
    options: ["Spicy & Complex", "Fruity & Bright", "Creamy & Smooth", "Clean & Crisp"]
  },
  {
    id: "time",
    text: "When are you drinking your Dr Pepper?",
    options: ["Midday Boost", "Late Night Gaming", "Fancy Dinner", "Casual Hangout"]
  }
];

export const Quiz = () => {
  const [step, setStep] = React.useState(0);
  const [answers, setAnswers] = React.useState<Record<string, string>>({});
  const [recommendation, setRecommendation] = React.useState<{flavor: string, reasoning: string, vibe: string} | null>(null);
  const [loading, setLoading] = React.useState(false);

  const handleAnswer = (option: string) => {
    const q = QUESTIONS[step];
    const newAnswers = { ...answers, [q.id]: option };
    setAnswers(newAnswers);

    if (step < QUESTIONS.length - 1) {
      setStep(step + 1);
    } else {
      getRecommendation(newAnswers);
    }
  };

  const getRecommendation = async (finalAnswers: any) => {
    setLoading(true);
    try {
      const res = await fetch("/api/recommend", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ answers: finalAnswers })
      });
      const data = await res.json();
      setRecommendation(data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const reset = () => {
    setStep(0);
    setAnswers({});
    setRecommendation(null);
  };

  return (
    <section className="py-32 px-6 bg-carbon-black relative overflow-hidden">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-[1px] bg-gradient-to-r from-transparent via-dr-pepper to-transparent" />
      
      <div className="max-w-2xl mx-auto glass p-12 rounded-[48px] relative z-10">
        <div className="flex items-center gap-3 mb-8">
          <Sparkles className="text-dr-pepper" size={24} />
          <span className="uppercase tracking-[0.3em] text-[10px] font-bold">AI Flavor Matcher</span>
        </div>

        <AnimatePresence mode="wait">
          {!recommendation && !loading ? (
            <motion.div
              key="quiz"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
            >
              <h2 className="text-4xl font-display font-bold mb-4">{QUESTIONS[step].text}</h2>
              <p className="text-white/40 mb-10 text-sm italic">Question {step + 1} of {QUESTIONS.length}</p>
              
              <div className="grid gap-4">
                {QUESTIONS[step].options.map((option) => (
                  <motion.button
                    key={option}
                    whileHover={{ scale: 1.02, x: 10 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={() => handleAnswer(option)}
                    className="p-6 rounded-2xl bg-white/5 border border-white/10 text-left flex items-center justify-between hover:bg-dr-pepper/20 hover:border-dr-pepper/50 transition-all"
                  >
                    <span className="font-medium">{option}</span>
                    <ArrowRight size={18} className="opacity-0 group-hover:opacity-100 transition-opacity" />
                  </motion.button>
                ))}
              </div>
            </motion.div>
          ) : loading ? (
            <motion.div
              key="loading"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="py-20 text-center"
            >
              <Loader2 className="animate-spin mx-auto text-dr-pepper mb-6" size={48} />
              <p className="text-xl font-display font-medium">Mixing 23 flavors for you...</p>
            </motion.div>
          ) : (
            <motion.div
              key="result"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="text-center"
            >
              <span className="text-6xl mb-6 block">{recommendation?.vibe}</span>
              <h3 className="text-white/50 uppercase tracking-[0.4em] text-xs font-bold mb-2">Your Perfect Match</h3>
              <h2 className="text-5xl font-display font-bold text-dr-pepper mb-6 leading-tight uppercase underline decoration-white/20 underline-offset-8">
                {recommendation?.flavor}
              </h2>
              <p className="text-xl text-white/70 mb-10 leading-relaxed font-medium">
                {recommendation?.reasoning}
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4">
                <button className="flex-1 bg-dr-pepper text-white py-4 rounded-full font-bold uppercase tracking-widest shadow-xl shadow-dr-pepper/20 hover:bg-dr-pepper/90 transition-colors">
                  Grab One Now
                </button>
                <button 
                  onClick={reset}
                  className="px-8 py-4 glass rounded-full flex items-center justify-center gap-2 hover:bg-white/10 transition-colors"
                >
                  <RotateCcw size={18} /> Retake
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
};
