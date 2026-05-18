import * as React from "react";
import { motion } from "motion/react";
import { ChevronLeft, ChevronRight, Info } from "lucide-react";
import { FLAVORS } from "../constants";

export const ProductShowcase = () => {
  const [activeIndex, setActiveIndex] = React.useState(0);

  const next = () => setActiveIndex((prev) => (prev + 1) % FLAVORS.length);
  const prev = () => setActiveIndex((prev) => (prev - 1 + FLAVORS.length) % FLAVORS.length);

  return (
    <section className="py-32 bg-gradient-to-b from-carbon-black to-maroon/20 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="flex items-end justify-between mb-16">
          <div>
            <h2 className="text-4xl md:text-6xl font-display font-bold uppercase tracking-tighter">
              Bolder <span className="text-dr-pepper">Choices.</span>
            </h2>
            <p className="text-white/50 mt-4 max-w-md uppercase tracking-widest text-xs">
              Every flavor is a new dimension of taste. Find the one that matches your energy.
            </p>
          </div>
          <div className="flex gap-4">
            <button onClick={prev} className="w-12 h-12 rounded-full border border-white/10 flex items-center justify-center hover:bg-white/5 transition-colors">
              <ChevronLeft />
            </button>
            <button onClick={next} className="w-12 h-12 rounded-full border border-white/10 flex items-center justify-center hover:bg-white/5 transition-colors">
              <ChevronRight />
            </button>
          </div>
        </div>

        <div className="relative h-[600px] flex items-center justify-center">
          {FLAVORS.map((flavor, index) => {
            const isActive = index === activeIndex;
            const isPrev = index === (activeIndex - 1 + FLAVORS.length) % FLAVORS.length;
            const isNext = index === (activeIndex + 1) % FLAVORS.length;

            return (
              <motion.div
                key={flavor.id}
                initial={false}
                animate={{
                  x: isActive ? 0 : isPrev ? -300 : 300,
                  scale: isActive ? 1.2 : 0.8,
                  opacity: isActive ? 1 : 0.4,
                  rotateY: isActive ? 0 : isPrev ? 45 : -45,
                  zIndex: isActive ? 20 : 10,
                }}
                transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                className="absolute w-full max-w-sm"
              >
                <div className={`p-8 rounded-[40px] ${flavor.color} relative group cursor-pointer overflow-hidden`}>
                  <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity" />
                  <img 
                    src={flavor.image} 
                    alt={flavor.name}
                    className="w-full h-auto drop-shadow-2xl relative z-10"
                  />
                  
                  <div className="mt-8 relative z-10">
                    <h3 className="text-3xl font-display font-bold">{flavor.name}</h3>
                    <p className="text-white/70 text-sm mt-2">{flavor.vibe}</p>
                    
                    <motion.div 
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: isActive ? 'auto' : 0, opacity: isActive ? 1 : 0 }}
                      className="overflow-hidden"
                    >
                      <p className="text-xs text-white/50 mt-4 leading-relaxed">
                        {flavor.description}
                      </p>
                      <div className="flex gap-4 mt-6">
                        <button className="flex-1 bg-white text-dr-pepper py-3 rounded-full font-bold uppercase tracking-widest text-xs hover:bg-cream transition-colors">
                          Find Near Me
                        </button>
                        <button className="w-12 h-12 glass rounded-full flex items-center justify-center">
                          <Info size={18} />
                        </button>
                      </div>
                    </motion.div>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
