import { motion, useScroll, useTransform } from "motion/react";
import { Menu, X } from "lucide-react";
import { useState, useEffect } from "react";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const links = ["Styles", "Gallery", "Artists", "Studio", "Book Now"];

  return (
    <nav 
      className={`fixed top-0 left-0 w-full z-50 px-6 md:px-12 transition-all duration-500 py-6 ${
        scrolled ? "bg-white/80 backdrop-blur-md py-4 shadow-sm" : "bg-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto flex justify-between items-center">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, ease: "circOut" }}
          className="flex items-center gap-4"
        >
          <img 
            src="https://i.ibb.co/232bzpth/482262199-4235387853363909-8542923033410410202-n.jpg" 
            alt="Chinhari Logo" 
            className="w-10 h-10 object-contain rounded-full border border-brand-accent/20"
          />
          <div className="text-2xl font-display font-bold tracking-widest text-brand-text">
            CHINHARI<span className="text-brand-accent">.</span>
          </div>
        </motion.div>

        <div className="hidden md:flex gap-12">
          {links.map((link, i) => (
            <motion.a
              key={link}
              href={`#${link.toLowerCase().replace(" ", "-")}`}
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 * i, ease: "circOut" }}
              className="text-[11px] uppercase tracking-[0.2em] font-medium text-brand-text hover:text-brand-accent transition-colors"
            >
              {link}
            </motion.a>
          ))}
        </div>

        <div className="md:hidden">
          <button onClick={() => setIsOpen(!isOpen)} className="text-brand-text">
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="absolute top-full left-0 w-full bg-white p-6 flex flex-col gap-6 md:hidden border-b border-brand-card shadow-lg"
        >
          {links.map((link) => (
            <a
              key={link}
              href={`#${link.toLowerCase().replace(" ", "-")}`}
              onClick={() => setIsOpen(false)}
              className="text-lg font-display uppercase tracking-widest text-brand-text"
            >
              {link}
            </a>
          ))}
        </motion.div>
      )}
    </nav>
  );
}
