import * as React from "react";
import { motion } from "motion/react";
import { ArrowRight, Play } from "lucide-react";
import { BubbleBackground } from "./BubbleBackground";

export const Hero = () => {
  return (
    <section className="relative min-height-screen flex items-center justify-center pt-20 overflow-hidden">
      <BubbleBackground />
      
      {/* Background Gradient */}
      <div className="absolute inset-0 bg-gradient-to-b from-dr-pepper/20 via-transparent to-carbon-black pointer-events-none" />
      
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center relative z-10">
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="text-center lg:text-left"
        >
          <motion.span
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="inline-block px-4 py-1 rounded-full border border-dr-pepper text-dr-pepper text-xs font-bold uppercase tracking-[0.2em] mb-6"
          >
            Since 1885
          </motion.span>
          
          <h1 className="text-6xl md:text-8xl lg:text-9xl font-display font-bold tracking-tighter leading-none mb-6">
            TASTE <br />
            <span className="text-dr-pepper italic">DIFFERENT.</span>
          </h1>
          
          <p className="text-lg md:text-xl text-white/60 max-w-lg mb-10 mx-auto lg:mx-0">
            23 flavors, one legendary obsession. Experience the mystery that has captivated the world for over a century.
          </p>
          
          <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="w-full sm:w-auto px-8 py-4 bg-dr-pepper text-white rounded-full font-bold uppercase tracking-widest flex items-center justify-center gap-2 hover:bg-dr-pepper/90 transition-colors shadow-2xl shadow-dr-pepper/20"
            >
              Explore Flavors <ArrowRight size={18} />
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="w-full sm:w-auto px-8 py-4 glass text-white rounded-full font-bold uppercase tracking-widest flex items-center justify-center gap-2"
            >
              <Play size={18} fill="currentColor" /> Watch Brand Story
            </motion.button>
          </div>
        </motion.div>
        
        <motion.div
          initial={{ opacity: 0, scale: 0.8, rotate: -15 }}
          animate={{ opacity: 1, scale: 1, rotate: 0 }}
          transition={{ duration: 1.2, ease: "easeOut" }}
          className="relative"
        >
          {/* Glowing Aura */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-[120%] bg-dr-pepper/30 blur-[120px] rounded-full pointer-events-none" />
          
          <img 
            src="/src/assets/images/dr_pepper_can_original_1779102256795.png" 
            alt="Dr Pepper Original Can"
            className="w-full max-w-[600px] mx-auto drop-shadow-[0_50px_100px_rgba(113,18,31,0.5)] relative z-10"
          />
          
          {/* Floating Accents */}
          <motion.div
            animate={{ 
              y: [0, -20, 0],
              rotate: [0, 5, 0]
            }}
            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
            className="absolute -top-10 -right-10 glass p-4 rounded-2xl hidden md:block"
          >
            <span className="text-dr-pepper font-bold text-2xl">23</span>
            <p className="text-[10px] text-white/50 uppercase tracking-widest">Secret Flavors</p>
          </motion.div>
        </motion.div>
      </div>
      
      {/* Scroll Indicator */}
      <motion.div
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 opacity-50"
      >
        <span className="text-[10px] uppercase tracking-[0.3em]">Scroll</span>
        <div className="w-[1px] h-10 bg-white/20" />
      </motion.div>
    </section>
  );
};
