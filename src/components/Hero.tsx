import { motion, useScroll, useTransform } from 'motion/react';
import { Heart } from 'lucide-react';
import { SiteData } from '../types';

interface HeroProps {
  data: SiteData['couple'];
}

export default function Hero({ data }: HeroProps) {
  const { scrollY } = useScroll();
  const y1 = useTransform(scrollY, [0, 500], [0, 200]);
  const opacity = useTransform(scrollY, [0, 300], [1, 0]);

  return (
    <section className="relative h-screen flex items-center justify-center overflow-hidden bg-[#fdf8f5]">
      <motion.div style={{ y: y1 }} className="absolute inset-0 z-0">
        <img
          src={data.heroImageUrl}
          alt="Wedding Background"
          className="w-full h-full object-cover opacity-40"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-white/20 to-[#fdf8f5]" />
      </motion.div>

      <motion.div
        style={{ opacity }}
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1.2, ease: "easeOut" }}
        className="relative z-10 text-center px-4"
      >
        <motion.div
          initial={{ scale: 0, rotate: -10 }}
          animate={{ scale: 1, rotate: 0 }}
          transition={{ delay: 0.5, type: "spring", stiffness: 260, damping: 20 }}
          className="flex justify-center mb-6"
        >
          <Heart className="text-[#d4a373] w-12 h-12 fill-[#d4a373]/20" />
        </motion.div>
        
        <h1 className="text-5xl md:text-8xl font-serif text-[#5c4033] mb-4 tracking-tight">
          {data.groom} & {data.bride}
        </h1>
        
        <div className="w-24 h-px bg-[#d4a373] mx-auto mb-6" />
        
        <p className="text-xl md:text-3xl text-[#8b5e3c] font-light italic mb-8">
          {data.tagline}
        </p>
        
        <p className="text-lg md:text-xl text-[#5c4033] font-medium tracking-[0.3em] uppercase">
          {data.date}
        </p>
      </motion.div>
      
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5, duration: 1 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2"
      >
        <div className="animate-bounce flex flex-col items-center gap-2">
          <span className="text-[10px] uppercase tracking-widest text-[#d4a373]">Scroll</span>
          <div className="w-px h-12 bg-[#d4a373]" />
        </div>
      </motion.div>
    </section>
  );
}
