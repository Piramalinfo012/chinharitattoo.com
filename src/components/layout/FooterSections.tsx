import { motion, useScroll, useTransform, useSpring, useInView, animate } from "motion/react";
import { Instagram, Twitter, Facebook, ArrowUpRight } from "lucide-react";
import { useRef, useEffect, useState } from "react";

const stats = [
  { label: "Tattoos Created", value: 12000, suffix: "K+" },
  { label: "Happy Clients", value: 8500, suffix: "K+" },
  { label: "Years Experience", value: 12, suffix: "" },
  { label: "Studio Rating", value: 4.9, suffix: "", decimals: 1 },
];

function Counter({ value, suffix, decimals = 0 }: { value: number; suffix: string; decimals?: number }) {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  useEffect(() => {
    if (isInView) {
      const controls = animate(0, value, {
        duration: 3,
        ease: [0.16, 1, 0.3, 1],
        onUpdate: (latest) => setCount(latest),
      });
      return () => controls.stop();
    }
  }, [isInView, value]);

  const displayCount = value >= 1000 ? (count / 1000).toFixed(decimals) : count.toFixed(decimals);

  return (
    <motion.div
      ref={ref}
      initial={{ rotateX: 60, opacity: 0, scale: 0.8 }}
      whileInView={{ rotateX: 0, opacity: 1, scale: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 1.8, ease: [0.16, 1, 0.3, 1] }}
      className="perspective-[1000px] preserve-3d"
    >
      <motion.div 
        whileHover={{ rotateY: 15, rotateX: -10, scale: 1.15, z: 50 }}
        className="text-5xl md:text-8xl font-display font-black text-brand-accent mb-4 drop-shadow-[0_20px_50px_rgba(139,107,74,0.2)] transition-all duration-700"
      >
        {displayCount}{suffix}
      </motion.div>
    </motion.div>
  );
}

export function Stats() {
  return (
    <section className="py-64 px-6 bg-white overflow-hidden relative">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[150%] h-[1px] bg-gradient-to-r from-transparent via-brand-card to-transparent" />
      
      <div className="max-w-7xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-16 md:gap-24 text-center">
        {stats.map((stat, i) => (
          <div key={stat.label} className="group perspective-[1000px]">
            <Counter value={stat.value} suffix={stat.suffix} decimals={stat.decimals} />
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 1, delay: 0.8 + (i * 0.15) }}
              className="text-[10px] md:text-[12px] uppercase tracking-[0.8em] text-brand-muted font-black"
            >
              {stat.label}
            </motion.div>
          </div>
        ))}
      </div>
    </section>
  );
}

export function BookingCTA() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"]
  });

  const springProgress = useSpring(scrollYProgress, { stiffness: 100, damping: 30 });
  const x = useTransform(springProgress, [0, 1], ["20%", "-20%"]);
  const scale = useTransform(springProgress, [0, 1], [0.8, 1.2]);

  return (
    <section ref={ref} className="relative py-72 px-6 overflow-hidden bg-brand-card/20 group">
      {/* Dynamic Background Text (Parallax) */}
      <div className="absolute inset-0 opacity-[0.05] flex items-center justify-center pointer-events-none overflow-hidden select-none">
        <motion.h1 
          style={{ x, scale }}
          className="text-[40vw] font-display font-black uppercase text-brand-text leading-none tracking-tighter whitespace-nowrap"
        >
          ETERNAL ETERNAL
        </motion.h1>
      </div>

      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-brand-accent/5 rounded-full blur-[100px] animate-pulse" />
      <div className="absolute bottom-1/4 right-1/4 w-[500px] h-[500px] bg-brand-accent/5 rounded-full blur-[150px] animate-bounce-slow" />

      <div className="relative z-10 max-w-7xl mx-auto text-center perspective-[1000px]">
        <motion.div
           initial={{ opacity: 0, scale: 0.9, rotateX: 20 }}
           whileInView={{ opacity: 1, scale: 1, rotateX: 0 }}
           viewport={{ once: true }}
           transition={{ duration: 2, ease: [0.16, 1, 0.3, 1] }}
        >
          <motion.h2
            className="text-7xl md:text-[10vw] font-display font-bold uppercase tracking-tighter leading-[0.9] mb-20 text-brand-text"
          >
            Start your <br/> <span className="font-serif italic text-brand-accent">Transformation</span>
          </motion.h2>

          <motion.button
            whileHover={{ scale: 1.1, y: -10 }}
            whileTap={{ scale: 0.95 }}
            className="group relative inline-flex items-center gap-8 bg-brand-text text-white px-20 py-10 rounded-full font-display font-black text-2xl uppercase tracking-[0.2em] hover:bg-brand-accent transition-all duration-1000 shadow-[0_30px_60px_rgba(0,0,0,0.2)] overflow-hidden"
          >
            <span className="relative z-10">Inquire Now</span>
            <ArrowUpRight className="relative z-10 transition-transform duration-700 group-hover:translate-x-4 group-hover:-translate-y-4" size={32} />
            
            <motion.div 
               className="absolute inset-0 bg-brand-accent transform translate-y-full group-hover:translate-y-0 transition-transform duration-700 ease-[0.16, 1, 0.3, 1]"
            />
          </motion.button>

          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 1.5 }}
            className="mt-16 text-brand-muted uppercase text-[10px] tracking-[0.6em] font-bold"
          >
            Waitlist open for Q3 2024
          </motion.p>
        </motion.div>
      </div>
    </section>
  );
}

export function Footer() {
  return (
    <footer className="py-32 px-6 bg-white border-t border-brand-card/50">
      <div className="max-w-7xl mx-auto">
        <div className="grid md:grid-cols-4 gap-16 md:gap-24 mb-32">
          <div className="md:col-span-2">
            <h2 className="text-4xl font-display font-black tracking-[0.1em] mb-10 text-brand-text">
              CHINHARI<span className="text-brand-accent">.</span>
            </h2>
            <p className="text-brand-muted max-w-sm leading-relaxed text-lg font-light italic">
               "We believe in the power of permanent storytelling, where every drop of ink becomes a verse in your destiny."
            </p>
          </div>

          <div>
            <h4 className="text-[12px] uppercase tracking-[0.6em] font-black text-brand-accent mb-10">Navigation</h4>
            <ul className="flex flex-col gap-6 text-[10px] font-black text-brand-muted uppercase tracking-[0.3em]">
              <li><a href="#styles" className="hover:text-brand-accent transition-all duration-500 hover:translate-x-2 inline-block">Styles</a></li>
              <li><a href="#gallery" className="hover:text-brand-accent transition-all duration-500 hover:translate-x-2 inline-block">Gallery</a></li>
              <li><a href="#artists" className="hover:text-brand-accent transition-all duration-500 hover:translate-x-2 inline-block">Artists</a></li>
              <li><a href="#studio" className="hover:text-brand-accent transition-all duration-500 hover:translate-x-2 inline-block">Studio</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-[12px] uppercase tracking-[0.6em] font-black text-brand-accent mb-10">Studio</h4>
            <ul className="flex flex-col gap-6 text-[11px] font-bold text-brand-muted uppercase tracking-widest">
              <li>Bazaar Chowk, Daganiya, Raipur, CG</li>
              <li>+91 92850 01719</li>
              <li className="text-brand-text underline decoration-brand-accent/40 selection:bg-brand-accent">ink@chinhari.studio</li>
              <li className="flex gap-8 pt-6 text-brand-text">
                <motion.a href="https://www.instagram.com/chinhari_tattoo_raipur" target="_blank" whileHover={{ scale: 1.2, color: "rgba(139, 107, 74, 1)" }} transition={{ duration: 0.5 }}>
                  <Instagram size={24} className="cursor-pointer" />
                </motion.a>
                <motion.a href="https://facebook.com/Chinhari.Tattoo" target="_blank" whileHover={{ scale: 1.2, color: "rgba(139, 107, 74, 1)" }} transition={{ duration: 0.5 }}>
                  <Facebook size={24} className="cursor-pointer" />
                </motion.a>
              </li>
            </ul>
          </div>
        </div>

        <div className="h-px w-full bg-gradient-to-r from-transparent via-brand-card to-transparent mb-16" />

        <div className="flex flex-col md:flex-row justify-between items-center gap-12 text-[10px] uppercase tracking-[0.5em] text-brand-muted font-bold">
          <div>© 2024 Chinhari Tattoostudio.</div>
          <div className="flex gap-16">
            <span className="hover:text-brand-text cursor-pointer transition-colors">Privacy</span>
            <span className="hover:text-brand-text cursor-pointer transition-colors">Terms</span>
          </div>
          <div className="text-brand-accent">EST. 2012 / ARTISTIC VAULT</div>
        </div>
      </div>
    </footer>
  );
}
