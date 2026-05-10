import { motion } from 'framer-motion';
import Navigation from '@/components/Navigation';
import Community from '@/components/Community';
import Footer from '@/components/Footer';

const CommunityPage = () => {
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
                <Community />
            </main>
            <Footer />
        </motion.div>
    );
};

export default CommunityPage;
