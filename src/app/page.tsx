import Hero from '@/components/Hero';
import InfiniteMarquee from '@/components/InfiniteMarquee';
import TheEdge from '@/components/TheEdge';
import ServicesTabs from '@/components/ServicesTabs';
import GrowthTimeline from '@/components/GrowthTimeline';
import CaseStudies from '@/components/CaseStudies';
import FAQ from '@/components/FAQ';
import Contact from '@/components/Contact';
import Footer from '@/components/Footer';
import FloatingWhatsApp from '@/components/FloatingWhatsApp';

export default function Home() {
  return (
    <main className="flex flex-col gap-8 pt-8 pb-4 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto w-full overflow-hidden">
      <Hero />
      <InfiniteMarquee />
      <TheEdge />
      <ServicesTabs />
      <GrowthTimeline />
      <CaseStudies />
      <FAQ />
      <Contact />
      <Footer />
      <FloatingWhatsApp />
    </main>
  );
}
