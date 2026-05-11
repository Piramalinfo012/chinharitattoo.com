import { motion, useScroll, useTransform, useSpring } from "motion/react";
import { useRef } from "react";

export default function VideoSection() {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"]
  });

  const springProgress = useSpring(scrollYProgress, { stiffness: 100, damping: 30 });

  const videos = [
    {
      id: "3JSi6_a34Kw",
      y: useTransform(springProgress, [0, 1], [0, -120]),
    },
    {
      id: "wSGTs9aD6Yw",
      y: useTransform(springProgress, [0, 1], [0, 180]),
    },
    {
      id: "WCIi4b4BRQA",
      y: useTransform(springProgress, [0, 1], [0, -100]),
    }
  ];

  return (
    <section id="process" ref={containerRef} className="py-64 bg-white overflow-hidden relative">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 md:gap-16">
          {videos.map((vid, i) => (
            <motion.div
              key={i}
              style={{ y: vid.y }}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 1.8, delay: i * 0.3, ease: [0.16, 1, 0.3, 1] }}
              className="relative aspect-[9/16] bg-brand-card rounded-sm shadow-[0_60px_120px_rgba(0,0,0,0.25)] overflow-hidden"
            >
              {/* Background Video Embed Optimized for Cinematic Background Play */}
              <iframe
                src={`https://www.youtube.com/embed/${vid.id}?autoplay=1&mute=1&loop=1&playlist=${vid.id}&controls=0&showinfo=0&rel=0&modestbranding=1&iv_load_policy=3&disablekb=1&fs=0`}
                className="absolute inset-0 w-full h-[120%] border-0 scale-[1.5] brightness-[0.95] contrast-[1.05] pointer-events-none"
                allow="autoplay; encrypted-media"
                title={`Cinematic Process ${i + 1}`}
              ></iframe>
              
              {/* Subtle Film Grade Overlay */}
              <div className="absolute inset-0 bg-gradient-to-b from-black/10 via-transparent to-black/30 pointer-events-none" />
              
              {/* Decorative Film Grain Texture */}
              <div className="absolute inset-0 opacity-[0.04] pointer-events-none mix-blend-overlay bg-[url('https://www.transparenttextures.com/patterns/film-grain.png')]" />
            </motion.div>
          ))}
        </div>
      </div>
      
      {/* Floating Grain/Texture (Global) */}
      <div className="absolute inset-0 opacity-[0.02] pointer-events-none bg-[url('https://www.transparenttextures.com/patterns/p-6.png')]" />
    </section>
  );
}
