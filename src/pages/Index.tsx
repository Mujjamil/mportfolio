import { AnimatePresence, motion } from 'framer-motion';
import Navigation from '@/components/Navigation';
import About from '@/components/About';
import Services from '@/components/Services';
import Testimonials from '@/components/Testimonials';
import VideoTestimonials from '@/components/VideoTestimonials';
import TrustedInstitutions from '@/components/TrustedInstitutions';
import Footer from '@/components/Footer';

const Index = () => {
  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.5 }}
        className="min-h-screen bg-background"
      >
        <Navigation />
        <main>
          <About />
          <Services />
          <Testimonials />
          <VideoTestimonials />
          <TrustedInstitutions />
        </main>
        <Footer />
      </motion.div>
    </AnimatePresence>
  );
};

export default Index;

