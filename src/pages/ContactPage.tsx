import { motion } from 'framer-motion';
import Navigation from '@/components/Navigation';
import Contact from '@/components/Contact';
import Footer from '@/components/Footer';

const ContactPage = () => {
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
                <Contact />
            </main>
            <Footer />
        </motion.div>
    );
};

export default ContactPage;
