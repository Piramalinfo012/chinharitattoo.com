import { motion, useScroll, useTransform, useSpring, useInView } from "motion/react";
import { Quote } from "lucide-react";
import { useRef } from "react";

export function StudioExperience() {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  });

  const springProgress = useSpring(scrollYProgress, { stiffness: 100, damping: 30 });
  const img1 = useTransform(springProgress, [0, 1], ["0%", "-30%"]);
  const img2 = useTransform(springProgress, [0, 1], ["0%", "20%"]);
  const rotate1 = useTransform(springProgress, [0, 1], [0, 5]);
  const rotate2 = useTransform(springProgress, [0, 1], [0, -10]);

  return (
    <section id="studio" ref={containerRef} className="py-64 px-6 bg-white overflow-hidden relative">
      <div className="absolute top-1/2 left-0 -translate-y-1/2 w-64 h-[80%] bg-brand-accent/5 -z-10 blur-[120px] rounded-[100px] rotate-12" />
      
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center gap-24 md:gap-48">
        <div className="md:w-1/2 relative">
          <motion.div 
            style={{ y: img1, rotate: rotate1 }}
            className="relative z-10 aspect-[4/5] overflow-hidden rounded-sm bg-brand-card shadow-[0_50px_100px_rgba(0,0,0,0.1)] group transition-all duration-700"
          >
            <img 
              src="https://images.unsplash.com/photo-1590246814883-57c511e92493?auto=format&fit=crop&q=80&w=1200" 
              alt="Detailed Tattoo Art 1" 
              className="w-full h-[120%] object-cover contrast-125 transition-transform duration-[3s] group-hover:scale-110"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent pointer-events-none" />
          </motion.div>
          
          <motion.div 
            style={{ y: img2, rotate: rotate2 }}
            className="absolute -bottom-24 -right-12 md:-bottom-32 md:-right-24 z-20 w-3/4 aspect-square overflow-hidden rounded-sm border-[15px] border-white shadow-2xl bg-brand-card group"
          >
            <img 
              src="https://images.unsplash.com/photo-1611501275019-9b5cda994e8d?auto=format&fit=crop&q=80&w=1000" 
              alt="Detailed Tattoo Art 2" 
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-1000"
            />
            <div className="absolute inset-0 bg-brand-accent/10 opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
          </motion.div>

          <div className="absolute -top-16 -left-16 w-32 h-32 border border-brand-accent/20 rounded-full animate-spin-slow pointer-events-none hidden md:flex items-center justify-center">
            <div className="w-1 h-1 bg-brand-accent rounded-full" />
          </div>
        </div>

        <div className="md:w-1/2 flex flex-col gap-12">
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1.5, ease: [0.16, 1, 0.3, 1] }}
          >
            <span className="text-brand-accent text-[10px] uppercase tracking-[0.6em] mb-8 block font-bold">The Atelier</span>
            <h2 className="text-5xl md:text-8xl font-display font-medium leading-[0.95] mb-12 text-brand-text uppercase tracking-tighter">
              A Sanctuary <br/>of <span className="font-serif italic text-brand-accent">Precision</span>
            </h2>
            <p className="text-brand-muted text-xl font-light leading-relaxed max-w-md italic">
              "Every stroke is deliberate. Every detail is curated. Chinhari is a premium boutique atmosphere where art is elevated to the sacred."
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {[
              { title: "Private Suite", desc: "One-on-one sessions in a completely private setting." },
              { title: "Bespoke Art", desc: "Collaborative design process for unique expressions." }
            ].map((item, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.5 + (i * 0.2) }}
                className="bg-brand-card/30 p-8 rounded-sm border border-brand-accent/5 flex flex-col gap-4 backdrop-blur-sm hover:bg-brand-card/50 transition-colors duration-500"
              >
                <h4 className="text-[10px] uppercase tracking-[0.3em] font-black text-brand-accent">{item.title}</h4>
                <p className="text-xs text-brand-muted leading-relaxed font-light">
                  {item.desc}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

const testimonials = [
  {
    text: "The spiritual depth in Dharam's work is unparalleled. It wasn't just a tattoo; it was a ritual of transformation.",
    author: "Rohan Kapur",
    role: "Collector / Visionary"
  },
  {
    text: "Ananya's fine-line technique is the best I've seen. The precision and healing were both remarkable.",
    author: "Elena Petrova",
    role: "Editorial Model"
  },
  {
    text: "The studio atmosphere immediately silences the chaos outside. Absolute luxury in every sense.",
    author: "Siddharth Jain",
    role: "Artist & Designer"
  }
];

export function Testimonials() {
  const scrollRef = useRef(null);
  const { scrollXProgress } = useScroll({
    container: scrollRef
  });
  
  const scaleX = useSpring(scrollXProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  return (
    <section className="py-64 bg-white overflow-hidden relative">
      <div className="max-w-7xl mx-auto px-6 mb-32">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <span className="text-brand-accent text-[10px] uppercase tracking-[0.6em] mb-8 block font-bold">Voices</span>
            <h2 className="text-6xl md:text-8xl font-display uppercase tracking-tighter text-brand-text leading-none">
              Client <span className="font-serif italic text-brand-accent">Retrospectives</span>
            </h2>
          </motion.div>
          
          <div className="hidden md:flex flex-col gap-4 items-end">
             <span className="text-[10px] uppercase tracking-[0.3em] text-brand-muted">Scroll to Read</span>
             <div className="w-48 h-1 bg-brand-card relative rounded-full overflow-hidden">
               <motion.div style={{ scaleX }} className="absolute inset-0 bg-brand-accent origin-left" />
             </div>
          </div>
        </div>
      </div>

      <div 
        ref={scrollRef}
        className="flex gap-16 px-6 md:px-[10vw] overflow-x-auto no-scrollbar pb-32 snap-x snap-mandatory"
      >
        {testimonials.map((t, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, scale: 0.9, x: 100 }}
            whileInView={{ opacity: 1, scale: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1.5, delay: i * 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="min-w-[320px] md:min-w-[550px] bg-brand-card/50 p-16 md:p-24 rounded-sm relative group cursor-grab active:cursor-grabbing hover:shadow-[0_50px_100px_rgba(0,0,0,0.1)] transition-all duration-700 snap-center border border-brand-accent/5 backdrop-blur-sm"
          >
            <Quote className="text-brand-accent/10 absolute top-12 right-12 group-hover:text-brand-accent/30 transition-all duration-700" size={120} />
            
            <p className="text-brand-text text-2xl md:text-4xl font-light italic leading-tight mb-16 relative z-10 tracking-tight">
              "{t.text}"
            </p>
            
            <div className="flex items-center gap-6 relative z-10">
              <div className="w-12 h-px bg-brand-accent/50" />
              <div className="flex flex-col gap-1">
                <span className="text-brand-text font-display font-black tracking-[0.2em] text-[12px] uppercase">
                  {t.author}
                </span>
                <span className="text-brand-accent text-[9px] uppercase tracking-[0.4em] font-bold">
                  {t.role}
                </span>
              </div>
            </div>

            <motion.div 
               className="absolute inset-0 bg-gradient-to-tr from-brand-accent/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-1000 pointer-events-none"
            />
          </motion.div>
        ))}
      </div>
    </section>
  );
}
