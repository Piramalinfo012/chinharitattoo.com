import { motion, useScroll, useTransform, useSpring } from "motion/react";

export default function FloatingInk() {
  const { scrollYProgress } = useScroll();
  const smoothScroll = useSpring(scrollYProgress, { stiffness: 100, damping: 30 });
  
  const elements = [
    { 
      img: "https://images.unsplash.com/photo-1560707303-4e980ce876ad?auto=format&fit=crop&q=80&w=600",
      top: "10%", left: "5%", size: "w-64 h-64", opacity: "opacity-[0.03]",
      speed: 1.2, rot: 45
    },
    { 
      img: "https://images.unsplash.com/photo-1590246144822-874530ca0930?auto=format&fit=crop&q=80&w=600",
      bottom: "15%", right: "8%", size: "w-96 h-96", opacity: "opacity-[0.02]",
      speed: 0.8, rot: -20
    },
    { 
      img: "https://images.unsplash.com/photo-1550537687-c91072c4792d?auto=format&fit=crop&q=80&w=400",
      top: "40%", right: "20%", size: "w-48 h-48", opacity: "opacity-[0.04]",
      speed: 1.5, rot: 15
    },
    { 
      img: "https://images.unsplash.com/photo-1611501275019-9b5cda994e8d?auto=format&fit=crop&q=80&w=400",
      bottom: "10%", left: "15%", size: "w-72 h-72", opacity: "opacity-[0.025]",
      speed: 1.1, rot: -10
    }
  ];

  return (
    <div className="fixed inset-0 pointer-events-none z-[5] overflow-hidden">
      {elements.map((el, i) => (
        <motion.div
          key={i}
          style={{ 
            y: useTransform(smoothScroll, [0, 1], [0, -500 * el.speed]),
            rotate: useTransform(smoothScroll, [0, 1], [0, el.rot]),
            top: el.top,
            left: el.left,
            right: el.right,
            bottom: el.bottom,
          }}
          className={`absolute ${el.size} ${el.opacity} contrast-150 blur-[2px]`}
        >
          <img src={el.img} alt="" className="w-full h-full object-contain" />
        </motion.div>
      ))}
    </div>
  );
}
