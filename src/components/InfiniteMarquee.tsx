'use client';
import { motion } from 'framer-motion';

const stats = [
  '+10M$ مبيعات محققة',
  '+200 حملة ناجحة',
  'ROAS استثنائي',
  'استراتيجيات مبنية على الداتا',
  'تقليل تكلفة الاستحواذ (CPA)',
  'تحسين مستمر للأداء',
];

export default function InfiniteMarquee() {
  return (
    <section className="relative flex overflow-x-hidden border-y border-white/10 py-4 bg-deep-navy-light/50">
      <div className="absolute inset-y-0 left-0 w-1/4 bg-gradient-to-r from-deep-navy to-transparent z-10" />
      <div className="absolute inset-y-0 right-0 w-1/4 bg-gradient-to-l from-deep-navy to-transparent z-10" />
      
      <div className="flex animate-marquee whitespace-nowrap">
        {/* Repeat stats 3 times for a smooth infinite scroll */}
        {[...stats, ...stats, ...stats].map((stat, i) => (
          <span key={i} className="mx-8 text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-l from-white to-gray-400">
            {stat} <span className="text-neon-orange mx-4">•</span>
          </span>
        ))}
      </div>

    </section>
  );
}
