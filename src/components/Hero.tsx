'use client';
import { motion } from 'framer-motion';
import { ArrowLeft, MessageCircle } from 'lucide-react';

export default function Hero() {
  return (
    <section className="relative flex flex-col items-center justify-center text-center pt-8 pb-10">
      {/* Background Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-neon-orange/20 blur-[120px] rounded-full -z-10" />
      
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: 'easeOut' }}
      >
        <span className="px-4 py-2 rounded-full border border-soft-gold/30 bg-soft-gold/10 text-soft-gold text-sm font-semibold mb-6 inline-block">
          خبير الإعلانات الممولّة عبدالله عبدالنور
        </span>
        <h1 className="text-5xl md:text-7xl font-extrabold leading-tight mb-6">
          انقل عملك للمستوى التالي <br />
          <span className="text-transparent bg-clip-text bg-gradient-to-l from-soft-gold to-neon-orange">
            وضاعف أرباحك بثقة
          </span>
        </h1>
        <p className="text-xl text-gray-300 mb-10 max-w-2xl mx-auto">
          أساعد المتاجر والشركات على تحقيق أعلى عائد على الاستثمار (ROAS) من خلال حملات إعلانية مبتكرة واستهداف نفسي دقيق للعملاء.
        </p>
        
        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
          <motion.a
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            href="https://wa.me/201553717238"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 bg-gradient-to-r from-neon-orange to-soft-gold text-white px-8 py-4 rounded-full font-bold text-lg shadow-[0_0_20px_rgba(255,94,0,0.4)] transition-all"
          >
            <MessageCircle size={24} />
            تواصل معي عبر واتساب
          </motion.a>
          
          <motion.a
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            href="#strategy"
            className="flex items-center gap-2 px-8 py-4 rounded-full font-bold text-lg border border-white/20 hover:bg-white/5 transition-all text-white"
          >
            اكتشف استراتيجيتي
            <ArrowLeft size={24} />
          </motion.a>
        </div>
      </motion.div>
    </section>
  );
}
