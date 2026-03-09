'use client';
import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown } from 'lucide-react';

const faqs = [
  { q: 'ما هو الحد الأدنى للميزانية الإعلانية التي تقبلونها؟', a: 'ننصح أن لا تقل ميزانيتك الإعلانية وتكلفة الإعلانات اليومية عن ما يكفي لاختبار كافة المنصات الأساسية، لضمان الحصول على بيانات كافية لبناء قمع قوي. تواصل معنا لمناقشة التفاصيل.' },
  { q: 'هل تضمنون تحقيق أرباح محددة؟', a: 'لا يوجد مسوق صادق يمكنه ضمان رقم مبيعات محدد. لكننا نضمن تطبيق أفضل الاستراتيجيات المبنية على البيانات لتقليل تكلفة الاستحواذ لأقصى حد وزيادة العائد (ROAS) بشكل ملحوظ.' },
  { q: 'متى سأبدأ بملاحظة النتائج الإيجابية؟', a: 'في العادة يمكن رؤية مؤشرات أولية خلال الأسبوع الأول من الاختبار، ولكن التحسين الحقيقي والنتائج المستقرة (Optimization & Scaling) تبدأ بعد 14-30 يوم من جمع البيانات.' },
  { q: 'هل تقومون بإنشاء التصاميم وكتابة المحتوى (Copywriting)؟', a: 'نعم، نوفر لك خبراتنا في صياغة الرسائل التسويقية وإنشاء محتوى إعلاني (Creative) يخاطب سيكولوجية العميل ويحفزه على الشراء.' },
];

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section id="faq" className="relative py-8 max-w-4xl mx-auto w-full">
      <div className="text-center mb-10">
        <h2 className="text-4xl md:text-5xl font-bold mb-4">الأسئلة الشائعة</h2>
        <p className="text-lg text-gray-400">إجابات شفافة وواضحة لاستفساراتك.</p>
      </div>

      <div className="flex flex-col gap-4">
        {faqs.map((faq, i) => (
          <div key={i} className="bg-white/[0.02] border border-white/10 rounded-2xl overflow-hidden">
            <button
              onClick={() => setOpenIndex(openIndex === i ? null : i)}
              className="w-full flex items-center justify-between p-6 text-right focus:outline-none"
            >
              <span className="text-xl font-bold">{faq.q}</span>
              <motion.div
                animate={{ rotate: openIndex === i ? 180 : 0 }}
                transition={{ duration: 0.2 }}
              >
                <ChevronDown className={openIndex === i ? 'text-neon-orange' : 'text-gray-400'} size={24} />
              </motion.div>
            </button>
            <AnimatePresence>
              {openIndex === i && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.3 }}
                >
                  <p className="px-6 pb-6 text-gray-400 text-lg leading-relaxed border-t border-white/5 pt-4">
                    {faq.a}
                  </p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        ))}
      </div>
    </section>
  );
}
