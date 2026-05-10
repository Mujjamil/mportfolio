import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import Navigation from '@/components/Navigation';
import Footer from '@/components/Footer';
import { Users, Rocket, Code, Briefcase, CheckCircle } from 'lucide-react';
import sdpImage from '@/assets/services/sdp.png';

const SDPServicePage = () => {
    const features = [
        'Interactive hands-on workshops',
        'Project-based learning approach',
        'Career-focused skill development',
        'Real-world AI applications',
        'Industry-relevant tools and technologies',
        'Portfolio-building opportunities',
    ];

    const topics = [
        { title: 'AI Fundamentals', description: 'Introduction to artificial intelligence, machine learning, and neural networks' },
        { title: 'Python Programming', description: 'Hands-on coding experience with Python for AI and data science' },
        { title: 'Data Science Basics', description: 'Data analysis, visualization, and interpretation skills' },
        { title: 'Career Readiness', description: 'Resume building, interview prep, and industry insights' },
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
                                <Rocket size={20} className="text-accent" />
                                <span className="text-sm font-semibold text-accent uppercase tracking-wider">
                                    Student Excellence
                                </span>
                            </div>
                            <h1 className="text-5xl font-bold mb-6">Student Development Program (SDP)</h1>
                            <p className="text-xl text-muted-foreground leading-relaxed">
                                Engaging workshops designed to prepare students for the AI-driven future with hands-on projects,
                                real-world applications, and career-focused training.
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
                                    src={sdpImage}
                                    alt="Student Development Program"
                                    className="w-full h-auto object-cover transition-transform duration-500 group-hover:scale-105"
                                />
                            </div>
                        </motion.div>
                    </div>
                </div>

                {/* Features Section */}
                <div className="container-wide mb-20">
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6 }}
                        className="text-center mb-12"
                    >
                        <h2 className="text-3xl font-bold mb-4">Program Features</h2>
                        <p className="text-muted-foreground max-w-2xl mx-auto">
                            Designed to maximize student engagement and skill development
                        </p>
                    </motion.div>

                    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {features.map((feature, index) => (
                            <motion.div
                                key={index}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.4, delay: index * 0.1 }}
                                className="flex items-start gap-3 p-6 bg-secondary/20 hover:bg-secondary/30 transition-colors duration-300"
                            >
                                <CheckCircle size={24} className="text-accent flex-shrink-0 mt-1" />
                                <span className="text-foreground">{feature}</span>
                            </motion.div>
                        ))}
                    </div>
                </div>

                {/* Topics Covered */}
                <div className="container-wide mb-20">
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6 }}
                        className="text-center mb-12"
                    >
                        <h2 className="text-3xl font-bold mb-4">What Students Learn</h2>
                        <p className="text-muted-foreground max-w-2xl mx-auto">
                            Comprehensive curriculum preparing students for tomorrow's challenges
                        </p>
                    </motion.div>

                    <div className="grid md:grid-cols-2 gap-6">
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
                        className="card-elevated from-accent/10 to-accent/5 text-center"
                    >
                        <h2 className="text-3xl font-bold mb-4">Prepare Your Students for the Future</h2>
                        <p className="text-muted-foreground mb-8 max-w-2xl mx-auto">
                            Let's discuss how our Student Development Program can empower your students
                        </p>
                        <Link to="/work-with-me?service=Student Development Program (SDP)">
                            <motion.button
                                className="flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-primary/20 via-primary/10 to-transparent border border-primary/30 backdrop-blur-sm cursor-pointer group transition-all duration-300 hover:from-primary/30 hover:via-primary/20 hover:to-primary/10 hover:border-primary/50 hover:shadow-lg hover:shadow-primary/20 mx-auto"
                                whileHover={{ scale: 1.05, y: -2 }}
                                whileTap={{ scale: 0.98 }}
                            >
                                <div className="w-2 h-2 bg-primary animate-pulse group-hover:scale-125 transition-transform duration-300" />
                                <span className="text-sm font-semibold text-primary tracking-wider group-hover:tracking-widest transition-all duration-300">
                                    SCHEDULE A CONSULTATION
                                </span>
                                <svg className="w-3 h-3 text-primary opacity-0 group-hover:opacity-100 -ml-1 group-hover:ml-0 transition-all duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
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

export default SDPServicePage;
