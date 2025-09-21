import { useEffect } from 'react';
import AOS from 'aos';
import Hero from './sections/Hero';
import About from './sections/About';
import ChefSpecial from './sections/ChefSpecial';
import MenuPreview from './sections/MenuPreview';
import Gallery from './sections/Gallery';
import WhyChooseUs from './sections/WhyChooseUs';
import SpecialOffers from './sections/SpecialOffers';
import Testimonials from './sections/Testimonials';
import Partners from './sections/Partners';
import FAQ from './sections/FAQ';
import Contact from './sections/Contact';
import CTA from './sections/CTA';
import Footer from './sections/Footer';
import ErrorBoundary from './components/ErrorBoundary';

function App() {
  useEffect(() => {
    AOS.init({
      duration: 800,
      easing: 'ease-in-out',
      once: true,
      mirror: false,
      offset: 50,
      delay: 0,
      disable: false,
      startEvent: 'DOMContentLoaded',
      initClassName: 'aos-init',
      animatedClassName: 'aos-animate',
      useClassNames: false,
      disableMutationObserver: false,
      debounceDelay: 50,
      throttleDelay: 99,
    });
  }, []);

  return (
    <div className="min-h-screen">
      <Hero />
      <About />
      <ChefSpecial />
      <MenuPreview />
      <Gallery />
      <ErrorBoundary>
        <WhyChooseUs />
      </ErrorBoundary>
      <SpecialOffers />
      <Testimonials />
      <Partners />
      <FAQ />
      <Contact />
      <CTA />
      <Footer />
    </div>
  );
}

export default App;