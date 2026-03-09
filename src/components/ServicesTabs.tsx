'use client';
import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { CheckCircle2 } from 'lucide-react';

const tabs = [
  { id: 'meta', label: 'Meta (FB/IG)' },
  { id: 'tiktok', label: 'TikTok' },
  { id: 'google', label: 'Google Ads' },
  { id: 'snapchat', label: 'Snapchat' },
];

const content: Record<string, { title: string; points: string[] }> = {
  meta: {
    title: 'إعلانات فيسبوك وانستجرام',
    points: ['بناء قمع بيعي (Funnel) محكم.', 'إعادة استهداف ذكية لزوار المتجر.', 'استغلال الذكاء الاصطناعي الخاص بـ Meta.', 'اختبار A/B مستمر للخلفيات والنصوص.']
  },
  tiktok: {
    title: 'إعلانات تيك توك المربحة',
    points: ['صناعة محتوى إعلاني (Creative) يندمج مع المنصة.', 'استغلال الترندات لزيادة التخفيض في الـ CPC.', 'تحقيق أعلى انتشار بتكاليف بسيطة.', 'تحويل المشاهدات إلى مبيعات فورية.']
  },
  google: {
    title: 'إعلانات جوجل وشبكة البحث',
    points: ['اصطياد العملاء أصحاب النية الشرائية العالية.', 'تصدر نتائج البحث بكلمات مفتاحية مدروسة.', 'إعلانات Performance Max لنتائج جبارة.', 'تتبع التحويلات بدقة متناهية.']
  },
  snapchat: {
    title: 'إعلانات سناب شات',
    points: ['الوصول إلى الجمهور الخليجي بكفاءة عالية.', 'إعلانات الكتالوجات (Dynamic Ads).', 'استهداف جيوغرافي دقيق.', 'توليد مبيعات سريعة للمتاجر الإلكترونية.']
  }
};

export default function ServicesTabs() {
  const [activeTab, setActiveTab] = useState(tabs[0].id);

  return (
    <section id="services" className="relative">
      <div className="text-center mb-8">
        <h2 className="text-4xl md:text-5xl font-bold mb-4">خدماتنا على جميع المنصات</h2>
        <p className="text-lg text-gray-400">إدارة احترافية لحملاتك على أبرز قنوات التسويق العالمية.</p>
      </div>

      <div className="flex justify-center gap-2 mb-8 flex-wrap">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`px-6 py-3 rounded-full text-lg font-bold transition-all relative ${
              activeTab === tab.id ? 'text-white' : 'text-gray-400 hover:text-white'
            }`}
          >
            {activeTab === tab.id && (
              <motion.div
                layoutId="active-tab"
                className="absolute inset-0 bg-gradient-to-r from-neon-orange to-soft-gold rounded-full -z-10"
                transition={{ type: 'spring', stiffness: 300, damping: 30 }}
              />
            )}
            {tab.label}
          </button>
        ))}
      </div>

      <div className="max-w-3xl mx-auto min-h-[300px] p-8 rounded-3xl bg-white/[0.02] border border-white/10 backdrop-blur-md">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 20 }}
            transition={{ duration: 0.3 }}
          >
            <h3 className="text-3xl font-bold mb-6 text-soft-gold">{content[activeTab].title}</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {content[activeTab].points.map((point, i) => (
                <div key={i} className="flex items-start gap-3">
                  <CheckCircle2 className="text-neon-orange shrink-0 mt-1" size={24} />
                  <span className="text-xl text-gray-200">{point}</span>
                </div>
              ))}
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
