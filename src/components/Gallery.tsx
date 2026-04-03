import { motion } from 'motion/react';
import { SiteData } from '../types';

interface GalleryProps {
  data: SiteData['gallery'];
}

export default function Gallery({ data }: GalleryProps) {
  return (
    <section className="py-32 px-4 bg-[#fdf8f5]">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1 }}
          className="text-center mb-20"
        >
          <h2 className="text-4xl md:text-5xl font-serif text-[#5c4033] mb-6">Gallery</h2>
          <div className="w-20 h-px bg-[#d4a373] mx-auto" />
        </motion.div>

        <div className="columns-1 sm:columns-2 lg:columns-3 gap-6 space-y-6">
          {(data?.images || []).map((src, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: (index % 3) * 0.2 }}
              whileHover={{ y: -10 }}
              className="relative overflow-hidden rounded-3xl shadow-xl cursor-pointer group"
            >
              <div className="absolute inset-0 bg-[#5c4033]/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500 z-10" />
              <img
                src={src}
                alt={`Gallery ${index + 1}`}
                className="w-full h-auto object-cover transition-transform duration-700 group-hover:scale-110"
                referrerPolicy="no-referrer"
              />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
