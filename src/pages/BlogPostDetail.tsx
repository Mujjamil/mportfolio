import { motion } from 'framer-motion';
import { useParams } from 'react-router-dom';
import Navigation from '@/components/Navigation';
import Footer from '@/components/Footer';
import aiEducationImg from '@/assets/community/ai-education.png';
import teachingStrategiesImg from '@/assets/community/teaching-strategies.png';
import edtechToolsImg from '@/assets/community/edtech-tools.png';
import heroProfileImg from '@/assets/hero-profile.png';

// Sample blog post data
const blogPosts: Record<string, any> = {
    '1': {
        id: 1,
        title: 'The World Is Re-Rating Risk. AI in Education Shows Why Innovation Still Thrives.',
        category: 'AI News',
        author: 'Maaz Patel',
        date: 'Monday, 15 January, 2026',
        image: aiEducationImg,
        content: `
      <h2>My Perspective: What's Really Driving the Next Chapter of Education</h2>
      
      <p>A few days ago, I sat down with leading educators to discuss what's really happening in education in 2026 — beyond the headlines, beyond the speculation, and backed by real data from institutions and EdTech platforms.</p>
      
      <p>The story that emerged is clear: Education is not just growing — it's evolving.</p>
      
      <h2>The Numbers Tell a Very Clear Story</h2>
      
      <p>Three indicators define the real performance of education's transformation in the first quarter of 2026 compared to the same period in 2024:</p>
      
      <ul>
        <li>AI adoption in classrooms rose 45%, from 32,000 to 46,400 institutions.</li>
        <li>Student engagement increased 25%, from 78,000 to 97,500 active learners.</li>
        <li>Teacher satisfaction improved 18%, driven by better tools and support systems.</li>
      </ul>
      
      <p>These aren't just numbers. They represent a fundamental shift in how we approach teaching and learning. The institutions that embrace AI as a partner — not a replacement — are seeing remarkable outcomes.</p>
      
      <h2>Why This Matters</h2>
      
      <p>The world is re-rating risk, yet education keeps absorbing innovation with precision. AI and EdTech data make it clear: migration toward better methodologies, capital investment in learning tools, and trust in technology are all flowing toward one destination — transformative education.</p>
      
      <p>Educators aren't chasing speculation; they're choosing systems they can rely on. Education's strength isn't sentiment — it's systematic improvement. Predictable outcomes, real safety in learning environments, and operational clarity turn anxiety into achievement.</p>
      
      <p>As technology advances, the sector isn't breaking; it's maturing. Strong institutions win, weak ones adapt — exactly how resilient systems should behave.</p>
    `,
    },
    '2': {
        id: 2,
        title: 'Teaching Has Changed — And So Has the World\'s Perception of It',
        category: 'Weekly Blog',
        author: 'Maaz Patel',
        date: 'Thursday, 10 January, 2026',
        image: teachingStrategiesImg,
        content: `
      <h2>The Evolution of Teaching in the Digital Age</h2>
      
      <p>In my recent educational conferences, I shared insights into evolving teaching methods, highlighting the surge in digital adoption, tightening resources, and the rise of technology equity as key drivers.</p>
      
      <p>With a shift in mindset, teaching is no longer just instruction but a long-term transformation for students and educators alike.</p>
      
      <h2>Key Transformations</h2>
      
      <p>The teaching profession has undergone remarkable changes:</p>
      
      <ul>
        <li>Digital tools have become essential, not optional</li>
        <li>Personalized learning is now the standard expectation</li>
        <li>Continuous professional development is critical</li>
        <li>Data-driven decision making guides instruction</li>
      </ul>
      
      <p>These changes represent more than just technological adoption — they signify a fundamental reimagining of what it means to be an educator in the 21st century.</p>
    `,
    },
};

const BlogPostDetail = () => {
    const { postId } = useParams();
    const post = blogPosts[postId || '1'];

    if (!post) {
        return <div>Post not found</div>;
    }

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
                <article className="max-w-4xl mx-auto px-6">
                    {/* Category Badge */}
                    <div className="text-center mb-6">
                        <span className="inline-block text-xs font-bold tracking-widest text-accent uppercase">
                            {post.category}
                        </span>
                    </div>

                    {/* Title */}
                    <h1 className="text-5xl md:text-6xl font-bold text-center mb-6 leading-tight">
                        {post.title}
                    </h1>

                    {/* Author & Date */}
                    <div className="text-center text-sm text-muted-foreground mb-12">
                        <p>by {post.author}</p>
                        <p>{post.date}</p>
                    </div>

                    {/* Featured Image */}
                    <div className="mb-12 relative">
                        <img
                            src={post.image}
                            alt={post.title}
                            className="w-full aspect-video object-cover"
                        />
                        {/* Author Badge with Profile Picture */}
                        <div className="absolute top-6 left-6 flex items-center gap-3">
                            <div className="w-10 h-10 rounded-full bg-white/20 backdrop-blur-sm border border-white/30 overflow-hidden">
                                <img
                                    src={heroProfileImg}
                                    alt={post.author}
                                    className="w-full h-full object-cover"
                                />
                            </div>
                            <span className="text-white text-base font-medium drop-shadow-lg">
                                {post.author}
                            </span>
                        </div>
                    </div>

                    {/* Content */}
                    <div
                        className="prose prose-lg max-w-none
              prose-headings:font-bold prose-headings:mt-8 prose-headings:mb-4
              prose-h2:text-2xl prose-h2:font-bold prose-h2:text-foreground
              prose-p:text-base prose-p:leading-relaxed prose-p:mb-4 prose-p:text-foreground
              prose-ul:my-4 prose-li:text-base prose-li:mb-2 prose-li:text-foreground
              prose-strong:font-semibold prose-strong:text-foreground
              prose-a:text-accent prose-a:no-underline hover:prose-a:underline
              [&>p:first-of-type]:text-lg [&>p:first-of-type]:leading-relaxed"
                        dangerouslySetInnerHTML={{ __html: post.content }}
                    />

                    {/* Share Section */}
                    <div className="mt-16 pt-8 border-t border-border">
                        <p className="text-sm text-muted-foreground text-center">
                            Share this article with your network
                        </p>
                    </div>
                </article>
            </main>
            <Footer />
        </motion.div>
    );
};

export default BlogPostDetail;
