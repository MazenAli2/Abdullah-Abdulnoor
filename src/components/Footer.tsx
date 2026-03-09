import { Disc3 } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="border-t border-white/10 pt-8 pb-2 mt-8 text-center text-gray-400">
      <div className="flex justify-center items-center gap-2 mb-6 text-2xl font-bold text-white">
        <Disc3 className="text-neon-orange animate-spin-slow" />
        عبدالله عبدالنور
      </div>
      <p className="mb-2">كل الحقوق محفوظة &copy; {new Date().getFullYear()} - خبير الإعلانات الممولّة</p>
      <p className="text-sm">Built with Next.js, Tailwind v4, and Framer Motion</p>
    </footer>
  );
}
