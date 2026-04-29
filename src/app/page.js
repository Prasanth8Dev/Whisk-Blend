import Navbar        from '@/components/Navbar';
import Hero          from '@/components/Hero';
import PreOrderBanner from '@/components/PreOrderBanner';
import About         from '@/components/About';
import Menu          from '@/components/Menu';
import Testimonials  from '@/components/Testimonials';
import PreOrderForm  from '@/components/PreOrderForm';
import Contact       from '@/components/Contact';
import Footer        from '@/components/Footer';

export default function Home() {
  return (
    <main className="min-h-screen bg-cream overflow-x-hidden">
      <Navbar />
      <Hero />
      <PreOrderBanner />
      <About />
      <Menu />
      <Testimonials />
      <PreOrderForm />
      <Contact />
      <Footer />
    </main>
  );
}
