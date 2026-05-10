import { motion } from 'framer-motion';
import Navigation from '@/components/Navigation';
import Services from '@/components/Services';
import Testimonials from '@/components/Testimonials';
import Footer from '@/components/Footer';

const ServicesPage = () => {
    return (
        <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5 }}
            className="min-h-screen bg-background"
        >
            <Navigation />
            <main className="pt-20">
                <Services />
                <Testimonials />
            </main>
            <Footer />
        </motion.div>
    );
};

export default ServicesPage;
