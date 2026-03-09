'use client';
import { motion } from 'framer-motion';
import { Target, BarChart2, TrendingUp } from 'lucide-react';

const cards = [
  {
    icon: <BarChart2 size={32} className="text-neon-orange mb-4" />,
    title: 'تحليل دقيق للبيانات',
    desc: 'نقرأ ما وراء الأرقام لنفهم سلوك جمهورك، ونوجه ميزانيتك نحو المنصات والإعلانات التي تحقق أقصى عائد (ROAS).'
  },
  {
    icon: <Target size={32} className="text-soft-gold mb-4" />,
    title: 'استهداف نفسي عميق',
    desc: 'لا نعتمد فقط على الاهتمامات السطحية. نغوص في الدوافع النفسية لشريحتك المستهدفة لإنشاء إعلانات لا تقاوم.'
  },
  {
    icon: <TrendingUp size={32} className="text-neon-orange mb-4" />,
    title: 'توسيع ميزانيات آمن (Scaling)',
    desc: 'عندما نجد حملة ناجحة، نطبق استراتيجيات علمية لزيادة الميزانية ومضاعفة النتائج دون رفع تكلفة الاستحواذ.'
  }
];

export default function TheEdge() {
  return (
    <section id="edge" className="relative z-10">
      <div className="text-center mb-8">
        <h2 className="text-4xl md:text-5xl font-bold mb-4">ما يميز عملنا عن الآخرين</h2>
        <p className="text-lg text-gray-400">ولماذا نحن الخيار الأفضل لمضاعفة أرباحك بطرق ذكية.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {cards.map((card, i) => (
          <motion.div
            key={i}
            whileHover={{ y: -10 }}
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.5, delay: i * 0.1 }}
            className="p-8 rounded-2xl bg-white/[0.03] border border-white/10 backdrop-blur-xl hover:border-neon-orange/50 transition-colors shadow-2xl relative overflow-hidden group"
          >
            <div className="absolute inset-0 bg-gradient-to-br from-neon-orange/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
            
            {card.icon}
            <h3 className="text-2xl font-bold mb-3">{card.title}</h3>
            <p className="text-gray-400 leading-relaxed text-lg">{card.desc}</p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
