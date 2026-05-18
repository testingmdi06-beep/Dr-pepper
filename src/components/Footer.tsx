import * as React from "react";
import { Twitter, Instagram, Youtube, Facebook } from "lucide-react";

export const Footer = () => {
  return (
    <footer className="bg-carbon-black py-20 px-6 border-t border-white/5">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-20">
          <div className="col-span-1 md:col-span-2">
            <h2 className="text-4xl font-display font-bold tracking-tighter mb-6">DR PEPPER</h2>
            <p className="text-white/40 max-w-sm leading-relaxed">
              Crafting unique flavor experiences since 1885. Join the obsession and taste what makes us different. Non-generic, strictly 23 flavors.
            </p>
            <div className="flex gap-4 mt-8">
              {[Twitter, Instagram, Youtube, Facebook].map((Icon, i) => (
                <a key={i} href="#" className="w-10 h-10 glass rounded-full flex items-center justify-center hover:bg-dr-pepper hover:border-dr-pepper transition-all">
                  <Icon size={18} />
                </a>
              ))}
            </div>
          </div>
          
          <div>
            <h4 className="font-bold uppercase tracking-widest text-xs mb-6 text-dr-pepper">Explore</h4>
            <ul className="space-y-4 text-sm text-white/60">
              <li><a href="#" className="hover:text-white transition-colors">Products</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Flavor Notes</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Store Locator</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Rewards</a></li>
            </ul>
          </div>
          
          <div>
            <h4 className="font-bold uppercase tracking-widest text-xs mb-6 text-dr-pepper">Connect</h4>
            <ul className="space-y-4 text-sm text-white/60">
              <li><a href="#" className="hover:text-white transition-colors">Contact Us</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Careers</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Press Room</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Privacy Policy</a></li>
            </ul>
          </div>
        </div>
        
        <div className="flex flex-col md:flex-row items-center justify-between pt-12 border-t border-white/5 gap-6">
          <p className="text-[10px] uppercase tracking-[0.2em] text-white/20">
            © 2026 DR PEPPER/SEVEN UP, INC. ALL RIGHTS RESERVED.
          </p>
          <div className="flex gap-8">
            <a href="#" className="text-[10px] uppercase tracking-[0.2em] text-white/20 hover:text-dr-pepper transition-colors">Cookie Settings</a>
            <a href="#" className="text-[10px] uppercase tracking-[0.2em] text-white/20 hover:text-dr-pepper transition-colors">Terms of Use</a>
          </div>
        </div>
      </div>
    </footer>
  );
};
