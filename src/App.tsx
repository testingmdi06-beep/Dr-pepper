import * as React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { Navbar } from "./components/Navbar";
import { Hero } from "./components/Hero";
import { FlavorExperience } from "./components/FlavorExperience";
import { ProductShowcase } from "./components/ProductShowcase";
import { Quiz } from "./components/Quiz";
import { Footer } from "./components/Footer";
import { Challenges } from "./components/Challenges";
import { motion, AnimatePresence } from "motion/react";

const Home = () => (
  <motion.div
    initial={{ opacity: 0 }}
    animate={{ opacity: 1 }}
    exit={{ opacity: 0 }}
  >
    <Hero />
    <FlavorExperience />
    <ProductShowcase />
    <Quiz />
    <section className="py-32 px-6 bg-gradient-to-t from-dr-pepper/10 to-transparent">
      <div className="max-w-7xl mx-auto text-center">
        <h2 className="text-5xl md:text-7xl font-display font-bold mb-12 italic uppercase tracking-tighter">
          The <span className="text-dr-pepper">Drop</span> is <span className="line-through opacity-30">Coming</span> Here.
        </h2>
        <div className="flex flex-col md:flex-row justify-center gap-6 items-center">
          <div className="p-8 glass rounded-3xl w-full max-w-sm">
            <h4 className="text-dr-pepper font-bold mb-4 uppercase tracking-widest text-xs">Join the Inner Circle</h4>
            <input 
              type="email" 
              placeholder="YOUR@EMAIL.COM" 
              className="w-full bg-white/5 border border-white/10 rounded-full px-6 py-4 mb-4 text-center focus:outline-none focus:border-dr-pepper transition-colors uppercase tracking-widest text-xs"
            />
            <button className="w-full bg-white text-dr-pepper py-4 rounded-full font-bold uppercase tracking-widest text-xs hover:bg-cream transition-colors">
              Unlock Early Access
            </button>
          </div>
        </div>
      </div>
    </section>
  </motion.div>
);

const Placeholder = ({ title }: { title: string }) => (
  <div className="min-h-screen flex items-center justify-center pt-24 px-6 text-center">
    <div>
       <h1 className="text-6xl font-display font-bold mb-4 uppercase italic">{title}</h1>
       <p className="text-white/40 uppercase tracking-widest">Coming soon to a dimension near you.</p>
    </div>
  </div>
);

export default function App() {
  return (
    <BrowserRouter>
      <div className="relative min-h-screen">
        <Navbar />
        <AnimatePresence mode="wait">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/challenges" element={<Challenges />} />
            <Route path="/products" element={<Placeholder title="Flavors" />} />
            <Route path="/experience" element={<Placeholder title="Experience" />} />
            <Route path="/campaigns" element={<Placeholder title="Campaigns" />} />
            <Route path="/merch" element={<Placeholder title="Merch" />} />
          </Routes>
        </AnimatePresence>
        <Footer />
      </div>
    </BrowserRouter>
  );
}
