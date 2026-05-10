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
        title: 'AI Revolution 2026: What Every Student Must Know to Stay Ahead',
        excerpt: 'The AI landscape is evolving faster than ever. Students who understand these technologies today will lead tomorrow. This comprehensive guide covers everything from ChatGPT to machine learning fundamentals, preparing you for the future of work and innovation.',
        image: aiEducationImg,
        author: 'Maaz Patel',
        category: 'AI News',
        date: 'January 15, 2026',
    },
    {
        id: 2,
        title: 'From Classroom to Career: Navigating Your Tech Journey',
        excerpt: 'The path from student to professional has transformed. Technology careers now demand more than just degrees — they require practical skills, portfolio projects, and continuous learning. Discover how to build a career roadmap that actually works in today\'s competitive landscape.',
        image: teachingStrategiesImg,
        author: 'Maaz Patel',
        category: 'Career Guidance',
        date: 'January 12, 2026',
    },
    {
        id: 3,
        title: 'Python Mastery: The Complete Student\'s Blueprint for 2026',
        excerpt: 'Python isn\'t just a programming language — it\'s your gateway to AI, data science, and automation. This in-depth guide takes you from beginner to job-ready, with real projects, best practices, and industry insights that universities don\'t teach.',
        image: edtechToolsImg,
        author: 'Maaz Patel',
        category: 'Weekly Blog',
        date: 'January 8, 2026',
    },
    {
        id: 4,
        title: 'Study Smarter, Not Harder: Science-Backed Learning Techniques',
        excerpt: 'Traditional study methods are outdated. Modern neuroscience reveals how our brains actually learn best. Discover evidence-based techniques for memory retention, focus optimization, and exam preparation that top students use to excel without burning out.',
        image: aiEducationImg,
        author: 'Maaz Patel',
        category: 'Learning Tips',
        date: 'January 5, 2026',
    },
    {
        id: 5,
        title: 'Building a Portfolio That Gets You Hired: A Student\'s Guide',
        excerpt: 'Your portfolio is your professional identity. Learn how to showcase projects that demonstrate real skills, not just coursework. From GitHub repositories to personal websites, discover what recruiters actually look for and how to stand out in a crowded job market.',
        image: teachingStrategiesImg,
        author: 'Maaz Patel',
        category: 'Career Guidance',
        date: 'January 1, 2026',
    },
    {
        id: 6,
        title: 'Success Stories: Students Who Turned Skills Into Careers',
        excerpt: 'Real stories from students who leveraged AI, coding, and continuous learning to land dream jobs at top tech companies. Learn from their journeys, mistakes, and the exact strategies they used to go from classroom to career in record time.',
        image: edtechToolsImg,
        author: 'Maaz Patel',
        category: 'Community',
        date: 'December 28, 2025',
    },
];

const StudentCommunityPage = () => {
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
                        <h1 className="text-5xl font-bold mb-4">Student Community</h1>
                        <p className="text-xl text-muted-foreground">
                            Daily tech news, weekly blogs, and career resources for students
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

export default StudentCommunityPage;
