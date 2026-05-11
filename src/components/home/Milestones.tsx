import { motion, useScroll, useTransform, useSpring, useInView, animate } from "motion/react";
import { useRef, useEffect, useState } from "react";

const milestones = [
  { value: 2012, label: "ESTABLISHED", isYear: true },
  { value: 2018, label: "ARTISTIC EXPANSION", isYear: true },
  { value: 5000, label: "SACRED INKINGS", suffix: "+" },
  { value: 10, label: "GLOBAL AWARDS", suffix: "+" },
];

function MilestoneCounter({ value, suffix = "", isYear = false }: { value: number; suffix?: string; isYear?: boolean }) {
  const [count, setCount] = useState(isYear ? value - 50 : 0);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  useEffect(() => {
    if (isInView) {
      const controls = animate(isYear ? value - 20 : 0, value, {
        duration: 2.5,
        delay: 0.2,
        ease: [0.16, 1, 0.3, 1],
        onUpdate: (latest) => setCount(Math.floor(latest)),
      });
      return () => controls.stop();
    }
  }, [isInView, value, isYear]);

  return (
    <motion.div
      ref={ref}
      initial={{ rotateY: -30, opacity: 0, x: -50 }}
      whileInView={{ rotateY: 0, opacity: 1, x: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 1.5, ease: [0.16, 1, 0.3, 1] }}
      className="perspective-[1200px]"
    >
      <motion.div
        whileHover={{ rotateY: 20, z: 50, scale: 1.1 }}
        className="text-6xl md:text-9xl font-display font-black text-white leading-none tracking-tight drop-shadow-[0_30px_50px_rgba(0,0,0,0.5)] cursor-default transition-all duration-700"
      >
        {count}{suffix}
      </motion.div>
    </motion.div>
  );
}

export default function Milestones() {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  const springProgress = useSpring(scrollYProgress, { stiffness: 100, damping: 30 });
  
  // Horizontal movement for the numbers
  const xMovement = useTransform(springProgress, [0, 1], ["0%", "-50%"]);
  // Background parallax
  const bgY = useTransform(springProgress, [0, 1], ["0%", "20%"]);
  // Opacity for entry/exit
  const opacity = useTransform(springProgress, [0, 0.2, 0.8, 1], [0, 1, 1, 0]);

  return (
    <section ref={containerRef} className="relative h-[300vh] bg-white">
      <div className="sticky top-0 h-screen w-full flex items-center overflow-hidden">
        {/* Cinematic Background Layer */}
        <div className="absolute inset-0 z-0">
          <motion.img
            style={{ y: bgY, scale: 1.1 }}
            src="https://images.unsplash.com/photo-1590246814883-57c511e92493?auto=format&fit=crop&q=80&w=2000"
            alt="Cinematic Texture"
            className="w-full h-[120%] object-cover opacity-30 contrast-125 transition-all duration-1000"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-white via-transparent to-white" />
        </div>

        {/* Content Container */}
        <motion.div 
          style={{ opacity }}
          className="relative z-10 w-full"
        >
          <div className="flex flex-col items-center">
            <motion.span 
              className="text-brand-accent text-[10px] md:text-xs uppercase tracking-[0.8em] font-bold mb-12"
            >
              Our Chronology
            </motion.span>
            
            {/* The Horizontal Numbers Strip */}
            <motion.div 
              style={{ x: xMovement }}
              className="flex gap-[25vw] px-[25vw] items-center whitespace-nowrap"
            >
              {milestones.map((m, i) => (
                <div key={i} className="flex flex-col items-center">
                  <div className="perspective-[1000px] preserve-3d">
                    <motion.h2 
                      className="text-[15vw] md:text-[20vw] font-display font-black text-white leading-none tracking-tighter drop-shadow-[0_50px_80px_rgba(0,0,0,0.15)] filter"
                    >
                      {m.value}{m.suffix}
                    </motion.h2>
                  </div>
                  
                  <motion.div 
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    className="mt-8 flex flex-col items-center"
                  >
                    <div className="h-px w-24 bg-brand-accent/30 mb-8" />
                    <span className="text-[11px] md:text-sm uppercase tracking-[0.6em] font-black text-brand-text/50">
                      {m.label}
                    </span>
                  </motion.div>
                </div>
              ))}
            </motion.div>
          </div>
        </motion.div>

        {/* Cinematic Film Overlays */}
        <div className="absolute top-0 left-0 w-full h-32 bg-gradient-to-b from-white to-transparent pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-full h-32 bg-gradient-to-t from-white to-transparent pointer-events-none" />
        
        {/* Floating Grain/Texture (Simulated) */}
        <div className="absolute inset-0 opacity-[0.03] pointer-events-none bg-[url('https://www.transparenttextures.com/patterns/p-6.png')]" />
      </div>

      {/* Organic Wave Transition (Top) */}
      <div className="absolute top-0 left-0 w-full z-20 text-white fill-white pointer-events-none translate-y-[-1px]">
        <svg viewBox="0 0 1440 120" className="w-full rotate-180 scale-y-125">
          <path fill="currentColor" d="M0,64L48,80C96,96,192,128,288,128C384,128,480,96,576,90.7C672,85,768,107,864,112C960,117,1056,107,1152,85.3C1248,64,1344,32,1392,16L1440,0L1440,320L1392,320C1344,320,1248,320,1152,320C1056,320,960,320,864,320C768,320,672,320,576,320C480,320,384,320,288,320C192,320,96,320,48,320L0,320Z"></path>
        </svg>
      </div>
    </section>
  );
}
