import * as React from "react";
import { motion, useScroll, useTransform } from "motion/react";

export const FlavorExperience = () => {
  const containerRef = React.useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"]
  });

  const opacity = useTransform(scrollYProgress, [0, 0.2, 0.8, 1], [0, 1, 1, 0]);
  const y = useTransform(scrollYProgress, [0, 1], [100, -100]);

  const ingredients = [
    { name: "Cherry", style: "top-[10%] left-[15%] w-32 h-32" },
    { name: "Vanilla", style: "top-[40%] right-[10%] w-40 h-40" },
    { name: "Spice", style: "bottom-[20%] left-[20%] w-24 h-24" },
    { name: "Licorice", style: "top-[20%] right-[20%] w-28 h-28" },
    { name: "Caramel", style: "bottom-[30%] right-[15%] w-36 h-36" },
  ];

  return (
    <section 
      ref={containerRef}
      className="relative py-32 overflow-hidden bg-carbon-black"
    >
      {/* Background Ingredients */}
      {ingredients.map((ing, i) => (
        <motion.div
          key={ing.name}
          className={`absolute rounded-full glass border-white/5 flex items-center justify-center ${ing.style}`}
          style={{
            y: useTransform(scrollYProgress, [0, 1], [0, (i + 1) * -100]),
            opacity: useTransform(scrollYProgress, [0, 0.2, 0.8, 1], [0, 0.3, 0.3, 0])
          }}
        >
          <span className="text-[10px] uppercase tracking-widest text-white/40">{ing.name}</span>
        </motion.div>
      ))}

      <motion.div 
        style={{ opacity, y }}
        className="max-w-4xl mx-auto px-6 text-center relative z-10"
      >
        <h2 className="text-4xl md:text-6xl font-display font-bold mb-8 italic">
          THE ART OF THE <span className="text-dr-pepper">MYSTERY.</span>
        </h2>
        <p className="text-xl md:text-2xl text-white/50 leading-relaxed mb-12">
          What are the 23 flavors? From the first sip to the last drop, experience a complex symphony of taste that defies categorization. It's not a cola, it's not a root beer—it's something completely <span className="text-white">DIFFERENT.</span>
        </p>
        
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {[
            { label: "Founded", value: "1885" },
            { label: "Signature", value: "23" },
            { label: "Identity", value: "Unique" },
            { label: "Vibe", value: "Bold" },
          ].map((stat) => (
            <div key={stat.label} className="p-6 glass rounded-3xl">
              <p className="text-[10px] uppercase tracking-widest text-dr-pepper mb-2 font-bold">{stat.label}</p>
              <p className="text-3xl font-display font-bold">{stat.value}</p>
            </div>
          ))}
        </div>
      </motion.div>
    </section>
  );
};
