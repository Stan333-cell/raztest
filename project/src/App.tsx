import Navigation from './components/Navigation';
import Hero from './components/Hero';
import HowItWorks from './components/HowItWorks';
import Services from './components/Services';
import BeforeAfter from './components/BeforeAfter';
import WhyChooseUs from './components/WhyChooseUs';
import Pricing from './components/Pricing';
import Testimonials from './components/Testimonials';
import FAQ from './components/FAQ';
import Footer from './components/Footer';

function App() {
  const SectionDivider = () => (
    <div className="relative my-16">
      <div className="section-divider" />
    </div>
  );

  return (
    <div className="bg-[#0b0b0b]">
      <Navigation />
      <Hero />
      <HowItWorks />
      <SectionDivider />
      <Services />
      <SectionDivider />
      <BeforeAfter />
      <SectionDivider />
      <WhyChooseUs />
      <SectionDivider />
      <Pricing />
      <SectionDivider />
      <Testimonials />
      <SectionDivider />
      <FAQ />
      <SectionDivider />
      <Footer />
    </div>
  );
}

export default App;
