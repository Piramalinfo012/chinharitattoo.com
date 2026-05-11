import { motion, AnimatePresence } from "motion/react";
import { useEffect, useState } from "react";

export default function Preloader() {
  const [isVisible, setIsVisible] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsVisible(false);
    }, 3500);
    return () => clearTimeout(timer);
  }, []);

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ 
            y: "-100%",
            transition: { duration: 1.2, ease: [0.85, 0, 0.15, 1] } 
          }}
          className="fixed inset-0 z-[100] bg-brand-text flex flex-col items-center justify-center overflow-hidden"
        >
          <div className="relative flex flex-col items-center">
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 1.5, ease: "easeOut" }}
              className="mb-8"
            >
              <img 
                src="https://i.ibb.co/232bzpth/482262199-4235387853363909-8542923033410410202-n.jpg" 
                alt="Chinhari Logo" 
                className="w-32 h-32 object-contain rounded-full border-2 border-brand-accent/30 p-2"
              />
            </motion.div>

            <div className="overflow-hidden h-20 md:h-24">
              <motion.h1
                initial={{ y: "100%" }}
                animate={{ y: 0 }}
                transition={{ duration: 1.2, delay: 0.5, ease: [0.16, 1, 0.3, 1] }}
                className="text-4xl md:text-6xl font-display font-black text-white uppercase tracking-[0.2em] text-center"
              >
                CHINHARI
              </motion.h1>
            </div>

            <motion.div
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ duration: 1.5, delay: 1, ease: "easeInOut" }}
              className="w-48 h-px bg-brand-accent mt-4"
            />

            <div className="overflow-hidden h-12 mt-4">
              <motion.p
                initial={{ y: "100%" }}
                animate={{ y: 0 }}
                transition={{ duration: 1, delay: 1.5, ease: "easeOut" }}
                className="text-brand-accent text-[10px] md:text-xs uppercase tracking-[0.8em] font-bold text-center"
              >
                ARTISTIC SIGNATURES
              </motion.p>
            </div>
          </div>

          {/* Decorative elements */}
          <motion.div
            initial={{ height: 0 }}
            animate={{ height: "100%" }}
            transition={{ duration: 2, ease: "easeInOut" }}
            className="absolute left-[10vw] top-0 w-px bg-white/5"
          />
          <motion.div
            initial={{ height: 0 }}
            animate={{ height: "100%" }}
            transition={{ duration: 2, ease: "easeInOut", delay: 0.2 }}
            className="absolute right-[10vw] top-0 w-px bg-white/5"
          />
        </motion.div>
      )}
    </AnimatePresence>
  );
}
