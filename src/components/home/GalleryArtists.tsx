import { motion, useScroll, useTransform, useSpring, useInView } from "motion/react";
import { useRef } from "react";

const galleryImages = [
  { url: "https://images.unsplash.com/photo-1590246144822-874530ca0930?auto=format&fit=crop&q=80&w=800", size: "tall" },
  { url: "https://images.unsplash.com/photo-1542332213-9b5a5a3fad35?auto=format&fit=crop&q=80&w=800", size: "small" },
  { url: "https://images.unsplash.com/photo-1560707303-4e980ce876ad?auto=format&fit=crop&q=80&w=800", size: "wide" },
  { url: "https://images.unsplash.com/photo-1550537687-c91072c4792d?auto=format&fit=crop&q=80&w=800", size: "small" },
  { url: "https://images.unsplash.com/photo-1598371839696-5c5bb00bdc28?auto=format&fit=crop&q=80&w=800", size: "tall" },
  { url: "https://images.unsplash.com/photo-1611501275019-9b5cda994e8d?auto=format&fit=crop&q=80&w=800", size: "wide" },
];

export function Gallery() {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"]
  });

  const smoothProgress = useSpring(scrollYProgress, { stiffness: 100, damping: 30 });
  const skew = useTransform(smoothProgress, [0, 0.5, 1], [5, 0, -5]);
  const scale = useTransform(smoothProgress, [0, 0.5, 1], [0.95, 1, 0.95]);

  return (
    <section id="gallery" ref={containerRef} className="py-64 px-6 bg-white overflow-hidden relative">
      <div className="absolute top-0 right-0 w-1/3 h-full bg-brand-accent/5 -z-10 blur-[150px]" />
      
      <div className="max-w-7xl mx-auto">
        <div className="mb-48 text-center perspective-[1000px]">
          <motion.h2
            initial={{ opacity: 0, y: 100, rotateX: -40 }}
            whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1.5, ease: [0.16, 1, 0.3, 1] }}
            className="text-7xl md:text-[12vw] font-display uppercase tracking-tighter text-brand-text leading-none"
          >
            Curated <span className="font-serif italic text-brand-accent">Canvas</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, tracking: "[0.2em]" }}
            whileInView={{ opacity: 1, tracking: "[0.8em]" }}
            viewport={{ once: true }}
            transition={{ duration: 2, delay: 0.5 }}
            className="mt-8 text-brand-muted uppercase text-[10px] tracking-[0.8em] font-black"
          >
            A vault of permanent signatures
          </motion.p>
        </div>

        <motion.div style={{ skewY: skew, scale }} className="columns-1 md:columns-2 lg:columns-3 gap-12 space-y-12 overflow-visible">
          {galleryImages.map((img, i) => (
            <GalleryItem key={i} img={img} index={i} />
          ))}
        </motion.div>
      </div>
    </section>
  );
}

function GalleryItem({ img, index }: { img: any, index: number }) {
  const itemRef = useRef(null);
  const isInView = useInView(itemRef, { once: true, margin: "-50px" });

  return (
    <motion.div
      ref={itemRef}
      initial={{ opacity: 0, y: 150, scale: 0.9 }}
      animate={isInView ? { opacity: 1, y: 0, scale: 1 } : {}}
      transition={{ duration: 1.8, delay: (index % 3) * 0.2, ease: [0.16, 1, 0.3, 1] }}
      className="relative overflow-hidden group cursor-pointer rounded-sm bg-brand-card shadow-2xl transition-all duration-1000 hover:z-10"
    >
      <img
        src={img.url}
        alt={`Gallery ${index}`}
        className="w-full h-auto object-cover transition-all duration-[2s] group-hover:scale-110 group-hover:rotate-1"
      />
      <div className="absolute inset-0 bg-brand-accent/5 opacity-0 group-hover:opacity-100 transition-opacity duration-1000 pointer-events-none" />
      
      <div className="absolute top-4 right-4 w-8 h-8 opacity-0 group-hover:opacity-100 transition-all duration-1000 translate-x-4 group-hover:translate-x-0">
        <div className="absolute top-0 right-0 w-full h-[1px] bg-brand-accent/50" />
        <div className="absolute top-0 right-0 h-full w-[1px] bg-brand-accent/50" />
      </div>
    </motion.div>
  );
}

const artists = [
  { 
    name: "Dharam Sahu", 
    role: "Master Artist & Founder", 
    img: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&q=80&w=800",
    desc: "Dharam specializes in sacred geometry and large-scale spiritual narratives, blending ancient wisdom with modern precision."
  },
  { 
    name: "Ananya Rao", 
    role: "Fine Line Specialist", 
    img: "https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?auto=format&fit=crop&q=80&w=800",
    desc: "Ananya is renowned for her ethereal fine-line work and botanical realism, capturing the delicate threads of nature."
  },
];

export function Artists() {
  return (
    <section id="artists" className="py-64 px-6 bg-white relative overflow-hidden">
      <div className="absolute bottom-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-brand-card to-transparent" />
      
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row gap-32">
        <div className="md:w-1/3">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1.5, ease: [0.16, 1, 0.3, 1] }}
            className="sticky top-48"
          >
            <span className="text-brand-accent text-[10px] uppercase tracking-[0.6em] mb-8 block font-bold">Our Team</span>
            <h2 className="text-6xl md:text-8xl font-display uppercase tracking-tighter mb-12 text-brand-text leading-none italic">
              Meet the <br/> visionaries
            </h2>
            <p className="text-brand-muted font-light leading-relaxed text-lg max-w-sm italic">
               "Our artists are storytellers first, crafting each piece as a unique dialogue between skin and soul."
            </p>
          </motion.div>
        </div>

        <div className="md:w-2/3 grid md:grid-cols-2 gap-24">
          {artists.map((artist, i) => (
            <ArtistCard key={artist.name} artist={artist} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}

function ArtistCard({ artist, index }: { artist: any; index: number }) {
  const cardRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: cardRef,
    offset: ["start end", "end start"]
  });

  const smoothProgress = useSpring(scrollYProgress, { stiffness: 100, damping: 30 });
  const y = useTransform(smoothProgress, [0, 1], [-80, 80]);
  const rotate = useTransform(smoothProgress, [0, 1], [-2, 2]);

  return (
    <motion.div
      ref={cardRef}
      initial={{ opacity: 0, y: 150 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 1.8, delay: index * 0.2, ease: [0.16, 1, 0.3, 1] }}
      className="group relative"
    >
      <div className="aspect-[3/4.5] overflow-hidden transition-all duration-1000 bg-brand-card relative shadow-[0_50px_100px_rgba(0,0,0,0.1)] rounded-sm">
        <motion.img
          style={{ scale: 1.25, y, rotate }}
          src={artist.img}
          alt={artist.name}
          className="w-full h-full object-cover grayscale brightness-90 contrast-110 group-hover:grayscale-0 group-hover:brightness-100 transition-all duration-1000"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent pointer-events-none" />
      </div>
      
      <div className="mt-12">
        <h3 className="text-4xl font-display uppercase tracking-tighter text-brand-text group-hover:text-brand-accent transition-colors italic leading-none">
          {artist.name}
        </h3>
        <p className="text-brand-accent text-[10px] uppercase tracking-[0.5em] mt-3 mb-8 font-black">
          {artist.role}
        </p>
        
        <p className="text-brand-muted text-xs font-light leading-relaxed mb-8 opacity-0 group-hover:opacity-100 transition-opacity duration-1000 translate-y-4 group-hover:translate-y-0">
          {artist.desc}
        </p>

        <div className="h-[2px] w-full bg-brand-card overflow-hidden">
           <motion.div 
             initial={{ x: "-100%" }}
             whileInView={{ x: "0%" }}
             viewport={{ once: true }}
             transition={{ duration: 1.5, delay: 0.8 + (index * 0.2), ease: [0.16, 1, 0.3, 1] }}
             className="h-full w-full bg-brand-accent"
           />
        </div>
      </div>
    </motion.div>
  );
}
