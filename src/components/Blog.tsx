import { motion, useInView, type Variants } from 'framer-motion';
import { useRef } from 'react';

const posts = [
    {
        content: "Technology should empower educators, not replace them. The best AI systems amplify human capability.",
        category: "On Education",
    },
    {
        content: "Data without context is noise. Analytics must serve understanding, not just measurement.",
        category: "On Analytics",
    },
    {
        content: "The institutions that thrive will be those that embrace AI as a partner in the learning journey.",
        category: "On Innovation",
    },
    {
        content: "Every college has unique challenges. Cookie-cutter solutions don't transform—custom approaches do.",
        category: "On Solutions",
    },
];

const containerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: {
        opacity: 1,
        transition: {
            staggerChildren: 0.3,
        },
    },
};

const postVariants: Variants = {
    hidden: { opacity: 0, y: 40 },
    visible: {
        opacity: 1,
        y: 0,
        transition: { duration: 0.8 },
    },
};

const Blog = () => {
    const ref = useRef(null);
    const isInView = useInView(ref, { once: true, margin: '-100px' });

    return (
        <section id="blog" className="section-padding">
            <div className="container-narrow">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={isInView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.6 }}
                    className="text-center mb-16"
                >
                    <p className="body-sm uppercase tracking-[0.3em] text-muted-foreground mb-4">
                        Insights
                    </p>
                    <h2 className="heading-lg">
                        Blog & Insights
                    </h2>
                </motion.div>

                <motion.div
                    ref={ref}
                    variants={containerVariants}
                    initial="hidden"
                    animate={isInView ? 'visible' : 'hidden'}
                    className="space-y-16"
                >
                    {posts.map((post, index) => (
                        <motion.div
                            key={index}
                            variants={postVariants}
                            className="relative pl-8 border-l-2 border-accent"
                        >
                            <motion.p
                                className="heading-md italic text-foreground/90 mb-4"
                                initial={{ opacity: 0 }}
                                animate={isInView ? { opacity: 1 } : {}}
                                transition={{ delay: index * 0.2 + 0.3, duration: 0.6 }}
                            >
                                "{post.content}"
                            </motion.p>
                            <motion.div
                                className="body-sm text-muted-foreground not-italic uppercase tracking-widest"
                                initial={{ opacity: 0 }}
                                animate={isInView ? { opacity: 1 } : {}}
                                transition={{ delay: index * 0.2 + 0.5, duration: 0.6 }}
                            >
                                — {post.category}
                            </motion.div>
                        </motion.div>
                    ))}
                </motion.div>
            </div>
        </section>
    );
};

export default Blog;
