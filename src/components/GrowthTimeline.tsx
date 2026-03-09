'use client';
import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';

const steps = [
  { title: 'البحث والتحليل', desc: 'دراسة السوق والمنافسين بعمق، وتحديد شرائح الجمهور المستهدف بناءً على داتا حقيقية.' },
  { title: 'إطلاق الاختبارات (Testing)', desc: 'تجربة زوايا إعلانية مختلفة، نصوص، وتصاميم لمعرفة ما يلقى صدى أكبر لدى الجمهور.' },
  { title: 'تحسين الأداء (Optimization)', desc: 'إيقاف الإعلانات الخاسرة وتوجيه الميزانية بالكامل للإعلانات الرابحة لتقليل تكلفة التحويل (CPA).' },
  { title: 'التوسع والمضاعفة (Scaling)', desc: 'زيادة الميزانيات بحذر وبشكل علمي لمضاعفة المبيعات مع الحفاظ على عائد ضخم على الاستثمار.' },
];

export default function GrowthTimeline() {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start center", "end center"]
  });

  const lineHeight = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);

  return (
    <section ref={containerRef} id="timeline" className="relative py-8">
      <div className="text-center mb-10">
        <h2 className="text-4xl md:text-5xl font-bold mb-4">منهجية العمل (Growth Timeline)</h2>
        <p className="text-lg text-gray-400">كيف نحول ميزانيتك الإعلانية إلى ماكينة طباعة أرباح مبرمجة.</p>
      </div>

      <div className="relative max-w-4xl mx-auto">
        <div className="absolute right-8 md:right-1/2 top-0 bottom-0 w-1 bg-white/10 rounded-full" />
        <motion.div 
          style={{ height: lineHeight }} 
          className="absolute right-8 md:right-1/2 top-0 w-1 bg-gradient-to-b from-soft-gold to-neon-orange rounded-full origin-top"
        />

        <div className="flex flex-col gap-16">
          {steps.map((step, i) => (
            <div key={i} className={`relative flex items-center justify-between md:justify-normal w-full ${i % 2 === 0 ? 'md:flex-row-reverse' : ''}`}>
              <div className="hidden md:block w-5/12" />
              
              <div className="absolute right-6 md:right-1/2 w-5 h-5 rounded-full bg-deep-navy border-4 border-soft-gold z-10 translate-x-[9px] md:translate-x-2.5 shadow-[0_0_10px_rgba(212,175,55,0.8)]" />

              <motion.div 
                initial={{ opacity: 0, x: i % 2 === 0 ? -50 : 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.5 }}
                className="w-full md:w-5/12 pr-16 md:pr-0 pl-0 md:pl-0 p-6 bg-white/[0.02] border border-white/10 rounded-2xl hover:border-soft-gold/50 transition-colors"
              >
                <div className="text-neon-orange font-bold text-xl mb-2">المرحلة {i + 1}</div>
                <h3 className="text-2xl font-bold mb-3">{step.title}</h3>
                <p className="text-gray-400 text-lg leading-relaxed">{step.desc}</p>
              </motion.div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
