import React, { useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Services from './components/Services';
import WhyUs from './components/WhyUs';
import Process from './components/Process';
import Portfolio from './components/Portfolio';
import Pricing from './components/Pricing';
import Testimonials from './components/Testimonials';
import CTA from './components/CTA';
import Footer from './components/Footer';
import ContactModal from './components/ContactModal';

const App: React.FC = () => {
  const [isContactOpen, setIsContactOpen] = useState(false);

  const openContact = () => setIsContactOpen(true);
  const closeContact = () => setIsContactOpen(false);

  return (
    <div className="font-sans text-slate-200 bg-navy-900 overflow-x-hidden selection:bg-electric-500 selection:text-white relative">
      <Navbar onOpenContact={openContact} />
      <ContactModal isOpen={isContactOpen} onClose={closeContact} />
      <main>
        <Hero onOpenContact={openContact} />
        <About />
        <Services />
        <WhyUs />
        <Process />
        <Portfolio />
        <Pricing />
        <Testimonials />
        <CTA />
      </main>
      <Footer />
    </div>
  );
};

export default App;