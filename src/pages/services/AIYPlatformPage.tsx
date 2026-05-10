import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import Navigation from '@/components/Navigation';
import Footer from '@/components/Footer';
import { Brain, BarChart3, Users, Calendar, FileCheck, CheckCircle } from 'lucide-react';
import aiyImage from '@/assets/services/aiy-platform.png';

const AIYPlatformPage = () => {
    const features = [
        'MCQ automation with AI-powered question generation',
        'Intelligent attendance tracking and analytics',
        'Comprehensive evaluation and grading analytics',
        'Student performance insights and predictions',
        'Seamless LMS/ERP integration',
        'Real-time dashboards and reporting',
    ];

    const modules = [
        {
            icon: FileCheck,
            title: 'MCQ Automation',
            description: 'AI-powered question bank generation, automatic grading, and detailed analytics'
        },
        {
            icon: Calendar,
            title: 'Attendance Management',
            description: 'Smart attendance tracking with facial recognition and automated reporting'
        },
        {
            icon: BarChart3,
            title: 'Analytics Dashboard',
            description: 'Comprehensive insights into student performance, trends, and predictions'
        },
        {
            icon: Users,
            title: 'Student Insights',
            description: 'Individual and cohort-level analytics for personalized interventions'
        },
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
                                <Brain size={20} className="text-accent" />
                                <span className="text-sm font-semibold text-accent uppercase tracking-wider">
                                    Enterprise Platform
                                </span>
                            </div>
                            <h1 className="text-5xl font-bold mb-6"> Aivalytics Platform</h1>
                            <p className="text-base md:text-lg lg:text-xl text-muted-foreground leading-relaxed">
                                Enterprise-grade AI platform for educational institutions offering MCQ automation,
                                attendance tracking, evaluation analytics, and comprehensive student insights.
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
                                    src={aiyImage}
                                    alt="Aivalytics Platform"
                                    className="w-full h-auto object-cover transition-transform duration-500 group-hover:scale-105"
                                />
                            </div>
                        </motion.div>
                    </div>
                </div>

                {/* Platform Modules */}
                <div className="container-wide mb-12 md:mb-20">
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6 }}
                        className="text-center mb-12"
                    >
                        <h2 className="text-2xl md:text-3xl font-bold mb-4">Platform Modules</h2>
                        <p className="text-muted-foreground max-w-2xl mx-auto">
                            Comprehensive suite of tools for modern educational institutions
                        </p>
                    </motion.div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6">
                        {modules.map((module, index) => (
                            <motion.div
                                key={index}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.4, delay: index * 0.1 }}
                                className="card-elevated group hover:shadow-2xl transition-all duration-300"
                                whileHover={{ y: -5 }}
                            >
                                <div className="w-12 h-12 rounded-full bg-accent/10 flex items-center justify-center mb-4 group-hover:bg-accent/20 transition-colors">
                                    <module.icon size={24} className="text-accent" />
                                </div>
                                <h3 className="text-xl font-bold mb-3 group-hover:text-accent transition-colors">
                                    {module.title}
                                </h3>
                                <p className="text-muted-foreground">
                                    {module.description}
                                </p>
                            </motion.div>
                        ))}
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
                        <h2 className="text-2xl md:text-3xl font-bold mb-4">Key Features</h2>
                        <p className="text-muted-foreground max-w-2xl mx-auto">
                            Everything you need to transform your institution's operations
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

                {/* CTA Section */}
                <div className="container-wide">
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6 }}
                        className="card-elevated  from-accent/10 to-accent/5 text-center"
                    >
                        <h2 className="text-2xl md:text-3xl font-bold mb-4">Ready to Transform Your Institution?</h2>
                        <p className="text-muted-foreground mb-8 max-w-2xl mx-auto">
                            Schedule a demo to see how AIY Platform can revolutionize your operations
                        </p>
                        <motion.button
                            className="flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-primary/20 via-primary/10 to-transparent border border-primary/30 backdrop-blur-sm cursor-pointer group transition-all duration-300 hover:from-primary/30 hover:via-primary/20 hover:to-primary/10 hover:border-primary/50 hover:shadow-lg hover:shadow-primary/20 mx-auto"
                            whileHover={{ scale: 1.05, y: -2 }}
                            whileTap={{ scale: 0.98 }}
                        >
                            <div className="w-2 h-2 bg-primary animate-pulse group-hover:scale-125 transition-transform duration-300" />
                            <span className="text-sm font-semibold text-primary tracking-wider group-hover:tracking-widest transition-all duration-300">
                                Give the Demo
                            </span>
                            <svg className="w-3 h-3 text-primary opacity-0 group-hover:opacity-100 -ml-1 group-hover:ml-0 transition-all duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                            </svg>
                        </motion.button>
                    </motion.div>
                </div>
            </main>
            <Footer />
        </motion.div>
    );
};

export default AIYPlatformPage;
