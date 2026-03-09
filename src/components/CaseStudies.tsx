'use client';
import { motion } from 'framer-motion';

const cases = [
  {
    niche: 'متجر عبايات خليجية',
    roas: '7.5x',
    cpa: '-40%',
    desc: 'حققنا مبيعات بقيمة 150 ألف ريال من حملة ترويجية بتكلفة 20 ألف ريال فقط على سناب شات.',
  },
  {
    niche: 'عيادة تجميل في دبي',
    roas: '5.2x',
    cpa: '-55%',
    desc: 'زيادة حجوزات الجلسات بنسبة 300% من خلال قمع تسويقي متكامل على إنستجرام وفيسبوك.',
  },
  {
    niche: 'منصة دورات أونلاين',
    roas: '10x',
    cpa: '-60%',
    desc: 'توظيف إعلانات جوجل لاستهداف الطلاب المهتمين بالدورات التقنية وتحقيق مبيعات قياسية.',
  },
  {
    niche: 'موقع عطور سعودي',
    roas: '8x',
    cpa: '-30%',
    desc: 'مبيعات يومية تتخطى الـ 10 آلاف ريال باستخدام إعلانات تيك توك الديناميكية.',
  }
];

export default function CaseStudies() {
  return (
    <section id="results" className="relative py-8">
      <div className="text-center mb-10">
        <h2 className="text-4xl md:text-5xl font-bold mb-4">قصص نجاح (Case Studies)</h2>
        <p className="text-lg text-gray-400">الأرقام تتحدث نيابة عنا. استثمر بحكمة واضمن نتائج مبهرة.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {cases.map((study, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.5, delay: i * 0.1 }}
            className="group relative overflow-hidden rounded-3xl bg-deep-navy-light/40 border border-white/10 p-8 cursor-pointer hover:border-neon-orange/50 transition-colors"
          >
            <div className="absolute inset-0 bg-gradient-to-br from-soft-gold/10 via-transparent to-neon-orange/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
            
            <div className="flex justify-between items-start mb-6">
              <h3 className="text-2xl font-bold text-white">{study.niche}</h3>
              <div className="flex flex-col items-end">
                <span className="text-neon-orange font-black text-3xl">{study.roas}</span>
                <span className="text-sm text-gray-400">عائد الاستثمار (ROAS)</span>
              </div>
            </div>
            
            <p className="text-gray-300 text-lg mb-6 leading-relaxed">
              {study.desc}
            </p>
            
            <div className="inline-flex items-center gap-2 bg-green-500/20 text-green-400 px-4 py-2 rounded-full font-bold">
              <span>تقليل الـ CPA:</span>
              <span dir="ltr">{study.cpa}</span>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
