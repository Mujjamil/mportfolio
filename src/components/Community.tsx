import { motion } from 'framer-motion';
import { Users, GraduationCap, BookOpen, TrendingUp } from 'lucide-react';

const communities = [
    {
        id: 'teacher',
        title: 'Join Our Teacher Community',
        description: 'Connect with educators, share best practices, and stay updated with the latest in EdTech and AI-powered teaching methodologies.',
        icon: GraduationCap,
        features: [
            'Daily AI News & Updates',
            'Weekly Educational Blogs',
            'Teaching Resources & Tools',
            'Collaborative Learning Network',
            'Professional Development Sessions',
        ],
        buttonText: 'Join Teacher Community',
        buttonLink: '#teacher-community',
        gradient: 'from-blue-500/10 to-purple-500/10',
        iconColor: 'text-blue-600',
    },
    {
        id: 'student',
        title: 'Join Our Student Community',
        description: 'Be part of a vibrant learning community, access exclusive content, and stay ahead with cutting-edge AI and technology insights.',
        icon: Users,
        features: [
            'Daily Tech & AI News',
            'Weekly Learning Blogs',
            'Career Guidance & Tips',
            'Peer Learning Network',
            'Skill Development Resources',
        ],
        buttonText: 'Join Student Community',
        buttonLink: '#student-community',
        gradient: 'from-green-500/10 to-teal-500/10',
        iconColor: 'text-green-600',
    },
];

const Community = () => {
    return (
        <section id="community" className="section-padding">
            <div className="container-narrow">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                    className="text-center mb-16"
                >
                    <p className="body-sm uppercase tracking-[0.3em] text-muted-foreground mb-4">
                        Join Us
                    </p>
                    <h2 className="heading-lg mb-6">Community</h2>
                    <p className="body-lg text-muted-foreground max-w-2xl mx-auto">
                        Connect, learn, and grow with our vibrant communities. Get daily AI news, weekly blogs, and exclusive resources.
                    </p>
                </motion.div>

                <div className="grid md:grid-cols-2 gap-8">
                    {communities.map((community, index) => (
                        <motion.div
                            key={community.id}
                            initial={{ opacity: 0, y: 40 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.6, delay: index * 0.2 }}
                            className="relative"
                        >
                            <div className={`card-elevated bg-gradient-to-br ${community.gradient} h-full`}>
                                <div className="flex flex-col h-full">
                                    {/* Icon */}
                                    <div className={`w-16 h-16 rounded-full bg-card border-2 border-border flex items-center justify-center mb-6 ${community.iconColor}`}>
                                        <community.icon size={32} />
                                    </div>

                                    {/* Title & Description */}
                                    <h3 className="heading-md mb-4">{community.title}</h3>
                                    <p className="body-sm text-muted-foreground mb-6">
                                        {community.description}
                                    </p>

                                    {/* Features */}
                                    <div className="flex-grow mb-6">
                                        <ul className="space-y-3">
                                            {community.features.map((feature, idx) => (
                                                <li key={idx} className="flex items-start gap-3">
                                                    <div className="w-5 h-5 rounded-full bg-accent/20 flex items-center justify-center flex-shrink-0 mt-0.5">
                                                        <div className="w-2 h-2 rounded-full bg-accent" />
                                                    </div>
                                                    <span className="body-sm text-foreground">{feature}</span>
                                                </li>
                                            ))}
                                        </ul>
                                    </div>

                                    {/* CTA Button */}
                                    <motion.a
                                        href={community.buttonLink}
                                        className="btn-accent w-full text-center"
                                        whileHover={{ scale: 1.02, y: -2 }}
                                        whileTap={{ scale: 0.98 }}
                                    >
                                        {community.buttonText}
                                    </motion.a>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>

                {/* Additional Info */}
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6, delay: 0.4 }}
                    className="mt-12 text-center"
                >
                    <div className="inline-flex items-center gap-2 px-6 py-3 bg-secondary/50 rounded-full">
                        <TrendingUp size={20} className="text-accent" />
                        <span className="body-sm font-medium">
                            Join thousands of educators and students in our growing community
                        </span>
                    </div>
                </motion.div>
            </div>
        </section>
    );
};

export default Community;
