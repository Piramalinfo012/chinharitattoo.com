import { motion, useScroll, useTransform, useSpring, useInView } from "motion/react";
import { useRef } from "react";

const splitText = (text: string, delayBase: number) => {
  return text.split("").map((char, i) => (
    <motion.span
      key={i}
      initial={{ opacity: 0, y: 50, rotateX: -60 }}
      whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
      viewport={{ once: true }}
      transition={{
        duration: 1.2,
        delay: delayBase + i * 0.03,
        ease: [0.16, 1, 0.3, 1],
      }}
      className="inline-block origin-bottom"
    >
      {char === " " ? "\u00A0" : char}
    </motion.span>
  ));
};

export function Intro() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"]
  });

  const springProgress = useSpring(scrollYProgress, { stiffness: 100, damping: 30 });
  const y = useTransform(springProgress, [0, 1], [150, -150]);
  const scale = useTransform(springProgress, [0, 1], [1.2, 1]);
  const textY = useTransform(springProgress, [0, 1], [50, -50]);

  return (
    <section ref={ref} className="py-64 px-6 md:px-24 max-w-7xl mx-auto grid md:grid-cols-2 gap-24 items-center bg-white relative">
      <div className="absolute top-0 right-0 w-1/3 h-full bg-brand-accent/5 -z-10 blur-[150px] mix-blend-multiply" />
      
      <motion.div
        style={{ y: textY }}
        className="perspective-[1000px]"
      >
        <motion.span 
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1 }}
          className="text-brand-accent text-[10px] uppercase tracking-[0.6em] mb-8 block font-bold"
        >
          The Essence
        </motion.span>
        
        <h2 className="text-6xl md:text-8xl font-display font-medium leading-[0.95] tracking-tighter mb-12 text-brand-text">
          {splitText("The art of", 0.1)}
          <br/>
          <span className="text-brand-accent italic font-serif inline-block mr-4">
            {splitText("permanent", 0.4)}
          </span>
          <br/>
          {splitText("storytelling.", 0.6)}
        </h2>

        <motion.div 
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1.5, delay: 1, ease: [0.16, 1, 0.3, 1] }}
          className="h-px w-32 bg-brand-accent/50 mb-12 origin-left" 
        />

        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1, delay: 1.2 }}
          className="text-brand-muted text-xl font-light leading-relaxed max-w-md italic"
        >
          "Chinhari is where skin meets spirit. We craft timeless signatures that resonate with your inner journey."
        </motion.p>
      </motion.div>

      <motion.div 
        initial={{ opacity: 0, scale: 0.8, rotate: 5 }}
        whileInView={{ opacity: 1, scale: 1, rotate: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 2, ease: [0.16, 1, 0.3, 1] }}
        className="relative aspect-[3/4] md:aspect-[4/5] overflow-hidden rounded-sm shadow-[0_50px_100px_rgba(0,0,0,0.1)] bg-brand-card group"
      >
        <motion.img
          style={{ y, scale }}
          src="https://images.unsplash.com/photo-1550537687-c91072c4792d?auto=format&fit=crop&q=80&w=1200"
          alt="Sacred Ink Mastery"
          className="w-full h-[120%] object-cover contrast-110 filter transition-all duration-1000 group-hover:contrast-125"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-white/20 to-transparent pointer-events-none" />
      </motion.div>
    </section>
  );
}

const styles = [
  { name: "Fine Line", img: "https://images.unsplash.com/photo-1598371839696-5c5bb00bdc28?auto=format&fit=crop&q=80&w=800" },
  { name: "Geometric", img: "https://images.unsplash.com/photo-1560707303-4e980ce876ad?auto=format&fit=crop&q=80&w=800" },
  { name: "Spiritual", img: "https://images.unsplash.com/photo-1611501275019-9b5cda994e8d?auto=format&fit=crop&q=80&w=800" },
  { name: "Realism", img: "https://images.unsplash.com/photo-1550684376-efcbd6e3f031?auto=format&fit=crop&q=80&w=800" },
];

export function StyleShowcase() {
  return (
    <section id="styles" className="py-48 px-6 bg-brand-card/30 overflow-hidden relative">
      <div className="absolute top-0 left-0 w-full h-32 bg-gradient-to-b from-white to-transparent" />
      
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-32 gap-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <span className="text-brand-accent text-[10px] uppercase tracking-[0.6em] mb-6 block font-bold">Categories</span>
            <h2 className="text-5xl md:text-8xl font-display uppercase tracking-tight text-brand-text leading-none">
              The <span className="font-serif italic text-brand-accent">Aesthetics</span>
            </h2>
          </motion.div>
          <motion.button
            whileHover={{ scale: 1.05, backgroundColor: "rgba(139, 107, 74, 1)", color: "white" }}
            className="text-[11px] uppercase tracking-[0.4em] border border-brand-accent/30 px-10 py-4 rounded-full transition-all duration-500 font-bold text-brand-accent"
          >
            Explore Portfolio
          </motion.button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {styles.map((style, i) => (
            <StyleCard key={style.name} style={style} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}

function StyleCard({ style, index }: { style: any; index: number }) {
  const cardRef = useRef(null);
  const isInView = useInView(cardRef, { once: true, margin: "-100px" });

  return (
    <motion.div
      ref={cardRef}
      initial={{ opacity: 0, y: 100, rotateX: 20 }}
      animate={isInView ? { opacity: 1, y: 0, rotateX: 0 } : {}}
      whileHover={{ y: -20 }}
      transition={{ duration: 1.5, delay: index * 0.15, ease: [0.16, 1, 0.3, 1] }}
      className="group relative h-[650px] overflow-hidden rounded-sm cursor-pointer shadow-xl hover:shadow-[0_80px_150px_rgba(0,0,0,0.15)] transition-all duration-700 perspective-[1000px] preserve-3d"
    >
      <img
        src={style.img}
        alt={style.name}
        className="w-full h-full object-cover transition-transform duration-[3s] group-hover:scale-110"
      />
      
      <div className="absolute inset-0 bg-gradient-to-t from-white via-white/40 to-transparent opacity-90 group-hover:opacity-100 group-hover:from-brand-accent/20 transition-all duration-1000" />
      
      <div className="absolute inset-x-0 bottom-0 p-12 overflow-hidden">
        <motion.div
          className="flex flex-col gap-4"
        >
          <span className="text-[10px] uppercase tracking-[0.5em] text-brand-muted font-black">
            Vault Series 0{index + 1}
          </span>
          <h3 className="text-4xl font-display font-black tracking-tighter text-brand-text group-hover:text-brand-accent transition-colors uppercase italic leading-none">
            {style.name}
          </h3>
          
          <div className="h-0.5 w-0 group-hover:w-full bg-brand-accent transition-all duration-700 ease-in-out" />
        </motion.div>
      </div>

      <div className="absolute top-10 right-10 w-12 h-12 rounded-full border border-white/30 flex items-center justify-center backdrop-blur-md opacity-0 group-hover:opacity-100 transition-opacity duration-700 translate-z-20">
        <div className="w-1.5 h-1.5 bg-brand-accent rounded-full animate-pulse" />
      </div>
    </motion.div>
  );
}
