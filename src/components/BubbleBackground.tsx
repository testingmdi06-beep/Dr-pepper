import * as React from "react";
import { motion } from "motion/react";

export const BubbleBackground = () => {
  const bubbles = React.useMemo(() => Array.from({ length: 20 }), []);

  return (
    <div className="absolute inset-0 pointer-events-none overflow-hidden">
      {bubbles.map((_, i) => (
        <motion.div
          key={i}
          className="absolute rounded-full bg-white/10"
          initial={{
            width: Math.random() * 20 + 5,
            height: Math.random() * 20 + 5,
            x: Math.random() * 100 + "%",
            y: "110%",
            opacity: Math.random() * 0.5 + 0.1,
          }}
          animate={{
            y: "-10%",
            transition: {
              duration: Math.random() * 10 + 10,
              repeat: Infinity,
              ease: "linear",
              delay: Math.random() * 20,
            },
          }}
        />
      ))}
    </div>
  );
};
