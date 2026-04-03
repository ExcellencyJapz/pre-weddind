import { motion } from 'motion/react';
import { SiteData } from '../types';

interface StoryProps {
  data: SiteData['story'];
}

export default function Story({ data }: StoryProps) {
  return (
    <section className="py-32 px-4 bg-white overflow-hidden">
      <div className="max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 1 }}
          className="text-center mb-20"
        >
          <h2 className="text-4xl md:text-5xl font-serif text-[#5c4033] mb-6">{data.title}</h2>
          <div className="w-20 h-px bg-[#d4a373] mx-auto" />
        </motion.div>

        <div className="grid md:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50, rotate: -2 }}
            whileInView={{ opacity: 1, x: 0, rotate: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 1, ease: "easeOut" }}
            className="relative"
          >
            <div className="absolute -inset-4 border border-[#d4a373]/30 rounded-2xl -z-10 translate-x-2 translate-y-2" />
            <img
              src={data.imageUrl}
              alt="Couple Story"
              className="rounded-2xl shadow-2xl w-full aspect-[4/5] object-cover"
              referrerPolicy="no-referrer"
            />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 1, delay: 0.2, ease: "easeOut" }}
            className="space-y-8 text-[#5c4033] leading-relaxed"
          >
            <div className="space-y-6">
              {(data?.content || []).map((paragraph, idx) => (
                <p key={idx} className="text-lg md:text-xl font-light">
                  {paragraph}
                </p>
              ))}
            </div>
            
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.6, duration: 0.8 }}
              className="pt-8 border-t border-[#fdf8f5]"
            >
              <p className="text-2xl font-serif text-[#d4a373] italic leading-snug">
                "{data.quote}"
              </p>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
