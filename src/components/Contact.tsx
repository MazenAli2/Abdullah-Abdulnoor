'use client';
import { motion } from 'framer-motion';
import { Send } from 'lucide-react';

export default function Contact() {
  return (
    <section id="contact" className="relative py-10 mt-6">
      <div className="absolute inset-0 bg-gradient-to-t from-neon-orange/10 to-transparent rounded-3xl -z-10" />
      
      <div className="max-w-3xl mx-auto text-center px-4">
        <h2 className="text-4xl md:text-5xl font-bold mb-6">هل أنت مستعد لمضاعفة أرباحك؟</h2>
        <p className="text-xl text-gray-300 mb-6">
          دعنا نحلل حساباتك الإعلانية ونبني استراتيجية تكتسح منافسيك. احجز استشارتك الآن.
        </p>

        <form className="flex flex-col gap-6" onSubmit={(e) => e.preventDefault()}>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <input 
              type="text" 
              placeholder="الاسم" 
              className="w-full bg-white/5 border border-white/10 rounded-xl px-6 py-4 outline-none focus:border-soft-gold transition-colors text-white"
            />
            <input 
              type="email" 
              placeholder="البريد الإلكتروني" 
              className="w-full bg-white/5 border border-white/10 rounded-xl px-6 py-4 outline-none focus:border-soft-gold transition-colors text-white text-left rtl:text-right"
            />
          </div>
          <input 
            type="text" 
            placeholder="رابط متجرك أو موقعك" 
            className="w-full bg-white/5 border border-white/10 rounded-xl px-6 py-4 outline-none focus:border-soft-gold transition-colors text-white text-left rtl:text-right"
          />
          <textarea 
            placeholder="حدثنا عن هدفك الإعلاني الحالي وحجم الميزانية" 
            rows={4}
            className="w-full bg-white/5 border border-white/10 rounded-xl px-6 py-4 outline-none focus:border-soft-gold transition-colors text-white resize-none"
          />
          
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className="w-full bg-gradient-to-r from-soft-gold to-neon-orange text-white text-xl font-bold py-5 rounded-xl flex items-center justify-center gap-3 shadow-[0_0_20px_rgba(212,175,55,0.3)] hover:shadow-[0_0_30px_rgba(255,94,0,0.5)] transition-shadow"
          >
            إرسال طلب الاستشارة
            <Send size={24} />
          </motion.button>
        </form>
      </div>
    </section>
  );
}
