import { motion } from 'motion/react';
import { MapPin, Clock, Calendar } from 'lucide-react';
import { SiteData } from '../types';
import { getGoogleMapsEmbedUrl } from '../lib/utils';

interface DetailsProps {
  data: SiteData['details'];
}

export default function Details({ data }: DetailsProps) {
  const embedUrl = getGoogleMapsEmbedUrl(data.mapUrl);

  return (
    <section className="py-32 px-4 bg-white">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1 }}
          className="text-center mb-20"
        >
          <h2 className="text-4xl md:text-5xl font-serif text-[#5c4033] mb-6">Wedding Details</h2>
          <div className="w-20 h-px bg-[#d4a373] mx-auto" />
        </motion.div>

        <div className="grid md:grid-cols-3 gap-10">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="p-10 bg-[#fdf8f5] rounded-[2.5rem] text-center shadow-sm hover:shadow-xl transition-all hover:-translate-y-2"
          >
            <div className="w-16 h-16 bg-white rounded-2xl flex items-center justify-center mx-auto mb-8 shadow-sm rotate-3 group-hover:rotate-0 transition-transform">
              <Calendar className="text-[#d4a373] w-8 h-8" />
            </div>
            <h3 className="text-2xl font-serif text-[#5c4033] mb-4">When</h3>
            <div className="space-y-1 text-lg text-[#8b5e3c]">
              <p>{data.date}</p>
              <p className="font-medium">{data.time}</p>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="p-10 bg-[#fdf8f5] rounded-[2.5rem] text-center shadow-sm hover:shadow-xl transition-all hover:-translate-y-2"
          >
            <div className="w-16 h-16 bg-white rounded-2xl flex items-center justify-center mx-auto mb-8 shadow-sm -rotate-3 group-hover:rotate-0 transition-transform">
              <MapPin className="text-[#d4a373] w-8 h-8" />
            </div>
            <h3 className="text-2xl font-serif text-[#5c4033] mb-4">Where</h3>
            <div className="space-y-1 text-lg text-[#8b5e3c]">
              <p className="font-medium">{data.venue}</p>
              <p>{data.address}</p>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="p-10 bg-[#fdf8f5] rounded-[2.5rem] text-center shadow-sm hover:shadow-xl transition-all hover:-translate-y-2"
          >
            <div className="w-16 h-16 bg-white rounded-2xl flex items-center justify-center mx-auto mb-8 shadow-sm rotate-6 group-hover:rotate-0 transition-transform">
              <Clock className="text-[#d4a373] w-8 h-8" />
            </div>
            <h3 className="text-2xl font-serif text-[#5c4033] mb-4">Dress Code</h3>
            <div className="space-y-1 text-lg text-[#8b5e3c]">
              <p>{data.dressStyle}</p>
              <p className="font-medium">Theme: {data.dressTheme}</p>
            </div>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.98 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1.2, delay: 0.4 }}
          className="mt-20 rounded-[3rem] overflow-hidden shadow-2xl h-[500px] relative border-8 border-white"
        >
          <iframe
            src={embedUrl}
            width="100%"
            height="100%"
            style={{ border: 0 }}
            allowFullScreen
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </motion.div>
      </div>
    </section>
  );
}
