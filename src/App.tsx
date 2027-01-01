import { Navbar } from '@/components/Navbar';
import { Hero } from '@/components/Hero';
import { Services } from '@/components/Services';
import { HowItWorks } from '@/components/HowItWorks';
import { WhyUs } from '@/components/WhyUs';
import { Gallery } from '@/components/Gallery';
import { Reviews } from '@/components/Reviews';
import { About } from '@/components/About';
import { CTA } from '@/components/CTA';
import { Footer } from '@/components/Footer';

function App() {
  return (
    <div className="min-h-screen bg-cream-50 text-ink-900">
      <Navbar />
      <main>
        <Hero />
        <Services />
        <HowItWorks />
        <WhyUs />
        <Gallery />
        <Reviews />
        <About />
        <CTA />
      </main>
      <Footer />
    </div>
  );
}

export default App;
