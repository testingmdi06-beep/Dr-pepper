import * as React from "react";
import { motion, useScroll, useTransform } from "motion/react";
import { Menu, X, Search, MapPin, ShoppingBag } from "lucide-react";
import { Link } from "react-router-dom";

export const Navbar = () => {
  const [isOpen, setIsOpen] = React.useState(false);
  const { scrollY } = useScroll();
  
  const backgroundColor = useTransform(
    scrollY,
    [0, 100],
    ["rgba(10, 10, 10, 0)", "rgba(10, 10, 10, 0.8)"]
  );
  
  const backdropBlur = useTransform(
    scrollY,
    [0, 100],
    ["blur(0px)", "blur(16px)"]
  );

  const navLinks = [
    { name: "Products", href: "/products" },
    { name: "Challenges", href: "/challenges", highlight: true },
    { name: "Experience", href: "/experience" },
    { name: "Campaigns", href: "/campaigns" },
    { name: "Shop", href: "/merch" },
  ];

  return (
    <motion.nav
      style={{ backgroundColor, backdropFilter: backdropBlur }}
      className="fixed top-0 left-0 right-0 z-50 px-6 py-4 transition-all duration-300 border-b border-white/5"
    >
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        <Link to="/" className="text-2xl font-display font-bold tracking-tighter text-white hover:text-dr-pepper transition-colors">
          DR PEPPER
        </Link>
        
        <div className="hidden md:flex items-center space-x-8">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              to={link.href}
              className={`text-sm font-medium uppercase tracking-widest transition-colors flex items-center gap-2 ${
                link.highlight ? 'text-dr-pepper' : 'text-white/70 hover:text-white'
              }`}
            >
              {link.name}
              {link.highlight && (
                <span className="px-1.5 py-0.5 bg-dr-pepper text-white text-[8px] font-bold rounded-sm animate-pulse">
                  NEW
                </span>
              )}
            </Link>
          ))}
        </div>

        <div className="flex items-center space-x-4">
          <button className="p-2 text-white hover:bg-white/10 rounded-full transition-colors">
            <Search size={20} />
          </button>
          <button className="p-2 text-white hover:bg-white/10 rounded-full transition-colors">
            <MapPin size={20} />
          </button>
          <button className="p-2 text-white bg-dr-pepper hover:bg-dr-pepper/80 rounded-full transition-colors">
            <ShoppingBag size={20} />
          </button>
          <button 
            className="md:hidden p-2 text-white"
            onClick={() => setIsOpen(!isOpen)}
          >
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="absolute top-full left-0 right-0 bg-carbon-black border-b border-white/10 p-6 md:hidden flex flex-col space-y-4"
        >
          {navLinks.map((link) => (
            <Link
              key={link.name}
              to={link.href}
              onClick={() => setIsOpen(false)}
              className="text-lg font-display uppercase tracking-widest text-white"
            >
              {link.name}
            </Link>
          ))}
        </motion.div>
      )}
    </motion.nav>
  );
};
