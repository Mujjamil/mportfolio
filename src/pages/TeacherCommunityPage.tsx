import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import Navigation from '@/components/Navigation';
import Footer from '@/components/Footer';
import aiEducationImg from '@/assets/community/ai-education.png';
import teachingStrategiesImg from '@/assets/community/teaching-strategies.png';
import edtechToolsImg from '@/assets/community/edtech-tools.png';
import heroProfileImg from '@/assets/hero-profile.png';

const posts = [
    {
        id: 1,
        title: 'The World Is Re-Rating Risk. AI in Education Shows Why Innovation Still Thrives.',
        excerpt: 'The world is re-rating risk — yet education keeps evolving with precision. AI and EdTech data make it clear: innovation, adaptation, and trust are all flowing toward transformative teaching. Educators aren\'t chasing trends; they\'re choosing methodologies they can rely on.',
        image: aiEducationImg,
        author: 'Maaz Patel',
        category: 'AI News',
        date: 'January 15, 2026',
    },
    {
        id: 2,
        title: 'Teaching Has Changed — And So Has the World\'s Perception of It',
        excerpt: 'In recent educational conferences, insights into evolving teaching methods highlight the surge in digital adoption, tightening resources, and the rise of technology equity as key drivers. With a shift in mindset, teaching is no longer just instruction but a long-term transformation for students and educators alike.',
        image: teachingStrategiesImg,
        author: 'Maaz Patel',
        category: 'Weekly Blog',
        date: 'January 10, 2026',
    },
    {
        id: 3,
        title: 'The Six Dimensions of EdTech Mastery — How the Next Era of Teaching Will Be Won',
        excerpt: 'This thought-leadership piece outlines the six key dimensions every educator must master in 2025 — from AI adoption to leadership — to stay relevant, trusted, and dominant in an evolving educational landscape. It emphasizes that adaptability, data, and ecosystem-driven excellence will define the next generation of teaching success.',
        image: edtechToolsImg,
        author: 'Maaz Patel',
        category: 'Resources',
        date: 'January 8, 2026',
    },
    {
        id: 4,
        title: 'The Real Cost of Educational Gaps — and the Opportunity Hidden Behind Them',
        excerpt: 'This article explains how growing learning disparities reflect education\'s expansion and presents a unique opportunity in EdTech. As gaps widen, personalized learning is becoming the new standard. With smarter AI tools and hybrid teaching trends, educational demand will be driven by outcomes — and savvy educators will be ahead of the curve.',
        image: aiEducationImg,
        author: 'Maaz Patel',
        category: 'AI News',
        date: 'January 3, 2026',
    },
    {
        id: 5,
        title: 'The 7 Laws I Used to Build India\'s Most Technologically Advanced EdTech Practice',
        excerpt: 'I built my educational practice into one of India\'s most technologically advanced ecosystems by following seven core laws — principles that shaped every decision, every system, and every educator I developed. In this article, I share the exact blueprint I used to scale trust, technology, and people into an empire built to last.',
        image: teachingStrategiesImg,
        author: 'Maaz Patel',
        category: 'Weekly Blog',
        date: 'December 28, 2025',
    },
    {
        id: 6,
        title: 'Faculty Development: The One Parameter That Separates Excellence from Average',
        excerpt: 'The article highlights continuous professional development as one of the most crucial yet overlooked markers of true educational excellence. Unlike credentials or experience alone, ongoing learning is permanent and directly impacts teaching quality, student outcomes, and long-term institutional value.',
        image: edtechToolsImg,
        author: 'Maaz Patel',
        category: 'Resources',
        date: 'December 20, 2025',
    },
];

const TeacherCommunityPage = () => {
    return (
        <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5 }}
            className="min-h-screen bg-background"
        >
            <Navigation />
            <main className="pt-32 pb-20">
                <div className="max-w-5xl mx-auto px-6">
                    {/* Header */}
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6 }}
                        className="mb-16"
                    >
                        <h1 className="text-5xl font-bold mb-4">Teacher Community</h1>
                        <p className="text-xl text-muted-foreground">
                            Daily AI news, weekly blogs, and resources for educators
                        </p>
                    </motion.div>

                    {/* Blog Posts */}
                    <div className="space-y-16">
                        {posts.map((post, index) => (
                            <motion.article
                                key={post.id}
                                initial={{ opacity: 0, y: 40 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.6, delay: index * 0.1 }}
                                className="group cursor-pointer"
                            >
                                <div className="grid md:grid-cols-2 gap-8 items-start">
                                    {/* Image with Title Overlay */}
                                    <div className="relative overflow-hidden bg-black aspect-[4/3]">
                                        <img
                                            src={post.image}
                                            alt={post.title}
                                            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                                        />
                                        {/* Dark Overlay */}
                                        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent" />

                                        {/* Author Badge with Profile Picture */}
                                        <div className="absolute top-4 left-4 flex items-center gap-2">
                                            <div className="w-8 h-8 rounded-full bg-white/20 backdrop-blur-sm border border-white/30 overflow-hidden">
                                                <img
                                                    src={heroProfileImg}
                                                    alt={post.author}
                                                    className="w-full h-full object-cover"
                                                />
                                            </div>
                                            <span className="text-white text-sm font-medium">
                                                {post.author}
                                            </span>
                                        </div>

                                        {/* Title on Image */}
                                        <div className="absolute bottom-16 left-4 right-4">
                                            <h2 className="text-2xl md:text-3xl font-bold text-white leading-tight group-hover:text-accent transition-colors">
                                                {post.title}
                                            </h2>
                                        </div>

                                        {/* Read More Button */}
                                        <div className="absolute bottom-4 left-4">
                                            <Link to={`/blog/${post.id}`}>
                                                <motion.button
                                                    className="flex items-center gap-2 text-white text-sm font-medium group/btn"
                                                    whileHover={{ x: 5 }}
                                                    transition={{ duration: 0.3 }}
                                                >
                                                    <span>Read More</span>
                                                    <div className="w-8 h-8 rounded-full border-2 border-white flex items-center justify-center group-hover/btn:bg-white transition-colors duration-300">
                                                        <svg
                                                            width="12"
                                                            height="12"
                                                            viewBox="0 0 12 12"
                                                            fill="none"
                                                            xmlns="http://www.w3.org/2000/svg"
                                                            className="group-hover/btn:stroke-black stroke-white transition-colors duration-300"
                                                        >
                                                            <path d="M3 6H9M9 6L6 3M9 6L6 9" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                                                        </svg>
                                                    </div>
                                                </motion.button>
                                            </Link>
                                        </div>
                                    </div>

                                    {/* Content */}
                                    <div className="flex flex-col justify-center">
                                        <div className="text-sm text-muted-foreground mb-3">
                                            {post.category}
                                        </div>
                                        <h2 className="text-3xl font-bold mb-4 group-hover:text-accent transition-colors">
                                            {post.title}
                                        </h2>
                                        <p className="text-muted-foreground leading-relaxed mb-4">
                                            {post.excerpt}
                                        </p>
                                        <div className="text-sm text-muted-foreground">
                                            {post.date}
                                        </div>
                                    </div>
                                </div>
                            </motion.article>
                        ))}
                    </div>
                </div>
            </main>
            <Footer />
        </motion.div>
    );
};

export default TeacherCommunityPage;
