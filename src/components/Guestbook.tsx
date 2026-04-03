import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Send, User, MessageSquare } from 'lucide-react';
import { format } from 'date-fns';

interface Wish {
  id: string;
  name: string;
  message: string;
  timestamp: number;
}

export default function Guestbook() {
  const [name, setName] = useState('');
  const [message, setMessage] = useState('');
  const [wishes, setWishes] = useState<Wish[]>([]);
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    const savedWishes = localStorage.getItem('wedding_wishes');
    if (savedWishes) {
      setWishes(JSON.parse(savedWishes));
    }
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !message.trim()) return;

    setIsSubmitting(true);
    
    // Simulate network delay
    setTimeout(() => {
      const newWish: Wish = {
        id: Date.now().toString(),
        name: name.trim(),
        message: message.trim(),
        timestamp: Date.now(),
      };

      const updatedWishes = [newWish, ...wishes];
      setWishes(updatedWishes);
      localStorage.setItem('wedding_wishes', JSON.stringify(updatedWishes));
      
      setName('');
      setMessage('');
      setIsSubmitting(false);
    }, 800);
  };

  return (
    <section className="py-24 px-4 bg-[#fdf8f5]">
      <div className="max-w-3xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl font-serif text-[#5c4033] mb-4">Guestbook</h2>
          <p className="text-[#8b5e3c] italic">Leave your well wishes for the happy couple</p>
          <div className="w-16 h-px bg-[#d4a373] mx-auto mt-4" />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="bg-white p-8 rounded-2xl shadow-lg mb-12"
        >
          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label htmlFor="name" className="block text-sm font-medium text-[#5c4033] mb-2 flex items-center gap-2">
                <User size={16} /> Name
              </label>
              <input
                type="text"
                id="name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full px-4 py-3 rounded-xl border border-[#e5e7eb] focus:ring-2 focus:ring-[#d4a373] focus:border-transparent transition-all outline-none"
                placeholder="Your name"
                required
              />
            </div>
            <div>
              <label htmlFor="message" className="block text-sm font-medium text-[#5c4033] mb-2 flex items-center gap-2">
                <MessageSquare size={16} /> Well Wishes
              </label>
              <textarea
                id="message"
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                className="w-full px-4 py-3 rounded-xl border border-[#e5e7eb] focus:ring-2 focus:ring-[#d4a373] focus:border-transparent transition-all outline-none min-h-[120px] resize-none"
                placeholder="Write your message here..."
                required
              />
            </div>
            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full bg-[#d4a373] hover:bg-[#c39262] text-white font-medium py-3 rounded-xl transition-all flex items-center justify-center gap-2 disabled:opacity-70"
            >
              {isSubmitting ? (
                <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
              ) : (
                <>
                  <Send size={18} /> Send Wishes
                </>
              )}
            </button>
          </form>
        </motion.div>

        <div className="space-y-6">
          <AnimatePresence mode="popLayout">
            {wishes.map((wish) => (
              <motion.div
                key={wish.id}
                initial={{ opacity: 0, scale: 0.95, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95, y: -20 }}
                layout
                className="bg-white p-6 rounded-2xl shadow-sm border border-[#f3f4f6]"
              >
                <div className="flex justify-between items-start mb-3">
                  <h4 className="font-serif text-lg text-[#5c4033]">{wish.name}</h4>
                  <span className="text-xs text-[#9ca3af]">
                    {format(wish.timestamp, 'MMM d, yyyy HH:mm')}
                  </span>
                </div>
                <p className="text-[#8b5e3c] leading-relaxed">{wish.message}</p>
              </motion.div>
            ))}
          </AnimatePresence>
          
          {wishes.length === 0 && (
            <p className="text-center text-[#9ca3af] italic py-8">No messages yet. Be the first to wish them well!</p>
          )}
        </div>
      </div>
    </section>
  );
}
