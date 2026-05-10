import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import Navigation from '@/components/Navigation';
import Footer from '@/components/Footer';
import { GraduationCap, Clock, Users, Award, CheckCircle } from 'lucide-react';
import fdpImage from '@/assets/services/fdp.png';

const FDPServicePage = () => {
    const features = [
        'Half-day to multi-day comprehensive sessions',
        'Online, Offline, and Hybrid delivery modes',
        'Custom curriculum design tailored to your institution',
        'Hands-on workshops with real-world applications',
        'Certificate of completion for all participants',
        'Post-training support and resources',
    ];

    const topics = [
        { title: 'AI in Education', description: 'Leveraging artificial intelligence for enhanced teaching and learning outcomes' },
        { title: 'Modern Teaching Methodologies', description: 'Active learning, flipped classrooms, and student-centered approaches' },
        { title: 'Research Automation', description: 'Tools and techniques for efficient academic research and publication' },
        { title: 'Industry 4.0 Technologies', description: 'Preparing students for the future with emerging technologies' },
    ];

    return (
        <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5 }}
            className="min-h-screen bg-background"
        >
            <Navigation />
            <main className="pt-24 md:pt-32 pb-12 md:pb-20">
                {/* Hero Section */}
                <div className="container-wide mb-12 md:mb-20">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12 items-center">
                        <motion.div
                            initial={{ opacity: 0, x: -50 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ duration: 0.6 }}
                        >
                            <div className="inline-flex items-center gap-2 px-4 py-2 bg-accent/10 border border-accent/20 mb-6">
                                <GraduationCap size={20} className="text-accent" />
                                <span className="text-sm font-semibold text-accent uppercase tracking-wider">
                                    Professional Development
                                </span>
                            </div>
                            <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4 md:mb-6">Faculty Development Program (FDP)</h1>
                            <p className="text-base md:text-lg lg:text-xl text-muted-foreground leading-relaxed">
                                Comprehensive training programs designed to empower faculty with cutting-edge AI knowledge,
                                modern teaching methodologies, and Industry 4.0 technologies.
                            </p>
                        </motion.div>

                        <motion.div
                            initial={{ opacity: 0, x: 50 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ duration: 0.6, delay: 0.2 }}
                            className="relative group"
                        >
                            <div className="overflow-hidden">
                                <img
                                    src={fdpImage}
                                    alt="Faculty Development Program"
                                    className="w-full h-auto object-cover transition-transform duration-500 group-hover:scale-105"
                                />
                            </div>
                        </motion.div>
                    </div>
                </div>

                {/* Features Section */}
                <div className="container-wide mb-12 md:mb-20">
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6 }}
                        className="text-center mb-12"
                    >
                        <h2 className="text-2xl md:text-3xl font-bold mb-4">Program Features</h2>
                        <p className="text-muted-foreground max-w-2xl mx-auto">
                            Our FDP sessions are designed with flexibility and impact in mind
                        </p>
                    </motion.div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
                        {features.map((feature, index) => (
                            <motion.div
                                key={index}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.4, delay: index * 0.1 }}
                                className="flex items-start gap-3 p-4 md:p-6 bg-secondary/20 hover:bg-secondary/30 transition-colors duration-300"
                            >
                                <CheckCircle size={24} className="text-accent flex-shrink-0 mt-1" />
                                <span className="text-foreground">{feature}</span>
                            </motion.div>
                        ))}
                    </div>
                </div>

                {/* Topics Covered */}
                <div className="container-wide mb-12 md:mb-20">
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6 }}
                        className="text-center mb-12"
                    >
                        <h2 className="text-2xl md:text-3xl font-bold mb-4">Topics Covered</h2>
                        <p className="text-muted-foreground max-w-2xl mx-auto">
                            Comprehensive curriculum covering essential areas for modern educators
                        </p>
                    </motion.div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6">
                        {topics.map((topic, index) => (
                            <motion.div
                                key={index}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.4, delay: index * 0.1 }}
                                className="card-elevated group hover:shadow-2xl transition-all duration-300"
                                whileHover={{ y: -5 }}
                            >
                                <h3 className="text-xl font-bold mb-3 group-hover:text-accent transition-colors">
                                    {topic.title}
                                </h3>
                                <p className="text-muted-foreground">
                                    {topic.description}
                                </p>
                            </motion.div>
                        ))}
                    </div>
                </div>

                {/* CTA Section */}
                <div className="container-wide">
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6 }}
                        className="card-elevated  from-accent/10 to-accent/5 text-center"
                    >
                        <h2 className="text-2xl md:text-3xl font-bold mb-4">Ready to Empower Your Faculty?</h2>
                        <p className="text-muted-foreground mb-8 max-w-2xl mx-auto">
                            Let's discuss how our Faculty Development Program can transform teaching at your institution
                        </p>
                        <Link to="/work-with-me?service=Faculty Development Program (FDP)">
                            <motion.button
                                className="flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-primary/20 via-primary/10 to-transparent border border-primary/30 backdrop-blur-sm cursor-pointer group transition-all duration-300 hover:from-primary/30 hover:via-primary/20 hover:to-primary/10 hover:border-primary/50 hover:shadow-lg hover:shadow-primary/20 mx-auto"
                                whileHover={{ scale: 1.05, y: -2 }}
                                whileTap={{ scale: 0.98 }}
                            >
                                <div className="w-2 h-2 bg-primary animate-pulse group-hover:scale-125 transition-transform duration-300" />
                                <span className="text-sm font-semibold text-primary tracking-wider group-hover:tracking-widest transition-all duration-300">
                                    SCHEDULE A CONSULTATION
                                </span>
                                <svg
                                    className="w-3 h-3 text-primary opacity-0 group-hover:opacity-100 -ml-1 group-hover:ml-0 transition-all duration-300"
                                    fill="none"
                                    stroke="currentColor"
                                    viewBox="0 0 24 24"
                                >
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                                </svg>
                            </motion.button>
                        </Link>
                    </motion.div>
                </div>
            </main>
            <Footer />
        </motion.div>
    );
};

export default FDPServicePage;
