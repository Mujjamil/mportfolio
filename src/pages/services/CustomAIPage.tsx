import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import Navigation from '@/components/Navigation';
import Footer from '@/components/Footer';
import { Cog, Lightbulb, Target, Zap, CheckCircle } from 'lucide-react';

const CustomAIPage = () => {
    const features = [
        'Comprehensive requirement analysis',
        'Custom AI model development',
        'Integration with existing systems',
        'Scalable and secure solutions',
        'Ongoing support and maintenance',
        'Training and documentation',
    ];

    const solutions = [
        { title: 'Predictive Analytics', description: 'Student performance prediction and early intervention systems' },
        { title: 'Chatbots & Virtual Assistants', description: 'AI-powered support for students and faculty' },
        { title: 'Content Recommendation', description: 'Personalized learning path recommendations' },
        { title: 'Automated Grading', description: 'AI-powered assessment and feedback systems' },
    ];

    return (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="min-h-screen bg-background">
            <Navigation />
            <main className="pt-32 pb-20">
                <div className="container-wide mb-20">
                    <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} className="text-center mb-12">
                        <div className="inline-flex items-center gap-2 px-4 py-2 bg-accent/10 border border-accent/20 mb-6">
                            <Cog size={20} className="text-accent" />
                            <span className="text-sm font-semibold text-accent uppercase tracking-wider">Tailored Solutions</span>
                        </div>
                        <h1 className="text-5xl font-bold mb-6">Custom AI Solutions</h1>
                        <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
                            Tailored AI and analytics solutions designed specifically for your institution's unique challenges and requirements.
                        </p>
                    </motion.div>
                </div>

                <div className="container-wide mb-20">
                    <h2 className="text-3xl font-bold mb-8 text-center">Solution Examples</h2>
                    <div className="grid md:grid-cols-2 gap-6">
                        {solutions.map((solution, index) => (
                            <motion.div
                                key={index}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                className="card-elevated group hover:shadow-2xl transition-all duration-300"
                                whileHover={{ y: -5 }}
                            >
                                <h3 className="text-xl font-bold mb-3 group-hover:text-accent transition-colors">{solution.title}</h3>
                                <p className="text-muted-foreground">{solution.description}</p>
                            </motion.div>
                        ))}
                    </div>
                </div>

                <div className="container-wide mb-20">
                    <h2 className="text-3xl font-bold mb-8 text-center">What We Offer</h2>
                    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {features.map((feature, index) => (
                            <motion.div
                                key={index}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                className="flex items-start gap-3 p-6 bg-secondary/20 hover:bg-secondary/30 transition-colors duration-300"
                            >
                                <CheckCircle size={24} className="text-accent flex-shrink-0 mt-1" />
                                <span className="text-foreground">{feature}</span>
                            </motion.div>
                        ))}
                    </div>
                </div>

                <div className="container-wide">
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="card-elevated bg-gradient-to-br from-accent/10 to-accent/5 text-center"
                    >
                        <h2 className="text-3xl font-bold mb-4">Let's Build Your Custom Solution</h2>
                        <p className="text-muted-foreground mb-8 max-w-2xl mx-auto">
                            Discuss your unique requirements and let us create the perfect AI solution
                        </p>
                        <motion.button className="btn-accent px-8 py-4 text-lg" whileHover={{ scale: 1.05, y: -2 }}>
                            Start Your Project
                        </motion.button>
                    </motion.div>
                </div>
            </main>
            <Footer />
        </motion.div>
    );
};

export default CustomAIPage;
