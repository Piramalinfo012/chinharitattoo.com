import { motion, useScroll, useTransform, useSpring } from "motion/react";
import { ChevronDown } from "lucide-react";
import { useRef } from "react";

export default function Hero() {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  const y = useTransform(smoothProgress, [0, 1], ["0%", "40%"]);
  const scale = useTransform(smoothProgress, [0, 1], [1.05, 1.2]);
  const opacity = useTransform(smoothProgress, [0, 0.4], [1, 0]);
  const textY = useTransform(smoothProgress, [0, 1], ["0%", "20%"]);

  const splitText = (text: string, delayBase: number) => {
    return text.split("").map((char, i) => (
      <span key={i} className="inline-block relative py-1">
        <motion.span
          initial={{ y: "80%", opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{
            duration: 1.5,
            delay: delayBase + i * 0.04,
            ease: [0.16, 1, 0.3, 1],
          }}
          className="inline-block"
        >
          {char === " " ? "\u00A0" : char}
        </motion.span>
      </span>
    ));
  };

  return (
    <section ref={containerRef} className="relative h-screen w-full overflow-hidden flex items-center justify-center bg-white">
      {/* Cinematic Background */}
      <motion.div
        style={{ y, scale }}
        className="absolute inset-0 z-0 overflow-hidden"
      >
        <motion.div 
          initial={{ scale: 1.2, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 3, ease: "easeOut", delay: 0.5 }}
          className="w-full h-full"
        >
          <img
            src="https://images.unsplash.com/photo-1598371839696-5c5bb00bdc28?auto=format&fit=crop&q=80&w=2000"
            alt="Tattoo Artist Background"
            className="w-full h-full object-cover grayscale brightness-35 contrast-125"
          />
        </motion.div>
        <div className="absolute inset-0 bg-gradient-to-b from-brand-text/80 via-brand-text/40 to-white" />
      </motion.div>

      {/* Hero Content */}
      <motion.div style={{ opacity, y: textY }} className="relative z-10 w-full px-6 flex flex-col items-center text-center">
        <motion.span 
          initial={{ opacity: 0, letterSpacing: "1.5em" }}
          animate={{ opacity: 1, letterSpacing: "1em" }}
          transition={{ duration: 2, delay: 0.2 }}
          className="text-brand-accent text-[10px] md:text-sm uppercase tracking-[1em] mb-20 block font-black"
        >
          Private Tattoo Atelier
        </motion.span>

        <div className="relative z-20 mb-2 drop-shadow-2xl">
          <h1 className="text-[11vw] md:text-[8vw] font-display font-black uppercase tracking-tighter text-white whitespace-nowrap flex items-center justify-center">
            {splitText("CHINHARI", 1.2)}
          </h1>
        </div>
        <div className="relative z-30 drop-shadow-2xl">
          <h1 className="text-[13vw] md:text-[11vw] font-display font-black uppercase tracking-tighter text-brand-accent italic flex items-center justify-center leading-[0.8] scale-110">
            {splitText("TATTOOS", 1.5)}
          </h1>
        </div>


        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 2, delay: 2.2, ease: [0.16, 1, 0.3, 1] }}
          className="mt-16 flex flex-col items-center gap-8"
        >
          <p className="text-brand-muted text-lg font-light max-w-lg mx-auto italic leading-relaxed">
            "Every stroke tells a story of personal evolution and spiritual depth. Dedicated to the craft of permanent signatures."
          </p>
          
          <motion.div 
            className="w-px h-24 bg-gradient-to-b from-brand-accent to-transparent"
            initial={{ scaleY: 0 }}
            animate={{ scaleY: 1 }}
            transition={{ duration: 1.5, delay: 2.8 }}
          />
        </motion.div>
      </motion.div>


      {/* Floating UI Elements */}
      <motion.div
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
        className="absolute bottom-12 left-12 hidden md:block"
      >
        <div className="flex items-center gap-4 text-brand-muted uppercase text-[9px] tracking-widest vertical-rl rotate-180">
          Scroll to explore 
          <ChevronDown size={14} />
        </div>
      </motion.div>

      <div className="absolute bottom-12 right-12 hidden md:block text-brand-muted uppercase text-[9px] tracking-[0.3em]">
        EST. 2012 / ARTISTIC STUDIO
      </div>
    </section>
  );
}
