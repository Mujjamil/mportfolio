import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import Navigation from '@/components/Navigation';
import Footer from '@/components/Footer';
import { MessageCircle, Target, TrendingUp, Users, CheckCircle } from 'lucide-react';

const ConsultationPage = () => {
    const services = [
        'AI strategy and roadmap development',
        'Digital transformation planning',
        'Technology assessment and recommendations',
        'Implementation guidance and support',
        'Change management consulting',
        'ROI analysis and optimization',
    ];

    const areas = [
        { title: 'AI Strategy', description: 'Develop comprehensive AI adoption strategies aligned with your institutional goals' },
        { title: 'Technology Roadmap', description: 'Create actionable plans for implementing cutting-edge educational technology' },
        { title: 'Digital Transformation', description: 'Guide your institution through complete digital transformation journeys' },
        { title: 'Implementation Support', description: 'Hands-on guidance for successful technology deployment and adoption' },
    ];

    return (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="min-h-screen bg-background">
            <Navigation />
            <main className="pt-32 pb-20">
                <div className="container-wide mb-20">
                    <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} className="text-center mb-12">
                        <div className="inline-flex items-center gap-2 px-4 py-2 bg-accent/10 border border-accent/20 mb-6">
                            <MessageCircle size={20} className="text-accent" />
                            <span className="text-sm font-semibold text-accent uppercase tracking-wider">Expert Guidance</span>
                        </div>
                        <h1 className="text-5xl font-bold mb-6">General Consultation</h1>
                        <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
                            Strategic consultation on implementing AI technologies, digital transformation, and educational innovation for your institution.
                        </p>
                    </motion.div>
                </div>

                <div className="container-wide mb-20">
                    <h2 className="text-3xl font-bold mb-8 text-center">Consultation Areas</h2>
                    <div className="grid md:grid-cols-2 gap-6">
                        {areas.map((area, index) => (
                            <motion.div
                                key={index}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                className="card-elevated group hover:shadow-2xl transition-all duration-300"
                                whileHover={{ y: -5 }}
                            >
                                <h3 className="text-xl font-bold mb-3 group-hover:text-accent transition-colors">{area.title}</h3>
                                <p className="text-muted-foreground">{area.description}</p>
                            </motion.div>
                        ))}
                    </div>
                </div>

                <div className="container-wide mb-20">
                    <h2 className="text-3xl font-bold mb-8 text-center">What You Get</h2>
                    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {services.map((service, index) => (
                            <motion.div
                                key={index}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                className="flex items-start gap-3 p-6 bg-secondary/20 hover:bg-secondary/30 transition-colors duration-300"
                            >
                                <CheckCircle size={24} className="text-accent flex-shrink-0 mt-1" />
                                <span className="text-foreground">{service}</span>
                            </motion.div>
                        ))}
                    </div>
                </div>

                <div className="container-wide">
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="card-elevated  from-accent/10 to-accent/5 text-center"
                    >
                        <h2 className="text-3xl font-bold mb-4">Ready to Transform Your Institution?</h2>
                        <p className="text-muted-foreground mb-8 max-w-2xl mx-auto">
                            Schedule a consultation session to discuss your goals and challenges
                        </p>
                        <motion.button className="btn-accent px-8 py-4 text-lg" whileHover={{ scale: 1.05, y: -2 }}>
                            Book a Session
                        </motion.button>
                    </motion.div>
                </div>
            </main>
            <Footer />
        </motion.div>
    );
};

export default ConsultationPage;
