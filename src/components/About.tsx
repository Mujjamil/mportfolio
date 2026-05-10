import { motion, useInView, useScroll, useTransform, type Variants } from 'framer-motion';
import { useRef } from 'react';
import aboutBg from '@/assets/about-bg.jpg';

const containerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15,
      delayChildren: 0.3,
    },
  },
};

const itemVariants: Variants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6 },
  },
};

const imageVariants: Variants = {
  hidden: { opacity: 0, scale: 1.05 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: { duration: 0.8 },
  },
};

const About = () => {
  const ref = useRef(null);
  const sectionRef = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  // Scroll effect for watermark
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"]
  });

  const watermarkX = useTransform(scrollYProgress, [0, 1], [200, -400]);
  const watermarkY = useTransform(scrollYProgress, [0, 1], [0, 100]);

  return (
    <section ref={sectionRef} id="about" className="min-h-screen relative overflow-hidden">
      {/* Background Image */}
      <motion.div
        className="absolute inset-0 z-0"
        variants={imageVariants}
        initial="hidden"
        animate={isInView ? 'visible' : 'hidden'}
      >
        {/* Gradient overlay - darker on right, lighter on left to show person */}
        <div className="absolute inset-0 bg-gradient-to-r from-black/30 via-black/50 to-black/70 z-10" />
        <img
          src={aboutBg}
          alt="About Background"
          className="w-full h-full object-cover"
        />
      </motion.div>


      {/* Large Watermark Text with Scroll Effect - Hidden on mobile to prevent overlap */}
      <motion.div
        className="hidden md:flex absolute bottom-0 left-0 right-0 z-10 justify-center items-end pb-8 lg:pb-12 pointer-events-none"
        style={{ x: watermarkX, y: watermarkY }}
      >
        <h3
          className="text-[8rem] lg:text-[10rem] font-bold tracking-tight leading-none whitespace-nowrap"
          style={{
            fontFamily: 'var(--font-heading)',
            color: 'transparent',
            WebkitTextStroke: '1px rgba(232, 220, 196, 0.15)',
            textTransform: 'uppercase',
          }}
        >
          MAAZ PATEL
        </h3>
      </motion.div>

      {/* Content - Positioned on Right */}
      <div className="relative z-20 min-h-screen flex flex-col items-center justify-center py-10 sm:py-20" style={{ paddingTop: '10vh' }}>
        <div className="w-full flex justify-center md:justify-end px-4 sm:px-6 md:px-12 lg:px-24">
          <motion.div
            ref={ref}
            variants={containerVariants}
            initial="hidden"
            animate={isInView ? 'visible' : 'hidden'}
            className="max-w-2xl text-center md:text-left"
          >
            <motion.h2
              variants={itemVariants}
              className="text-xl sm:text-3xl md:text-5xl lg:text-6xl font-normal mb-2 sm:mb-3 md:mb-4"
              style={{
                color: '#e8dcc4',
                fontFamily: 'var(--font-heading)',
                fontWeight: '400',
                letterSpacing: '-0.02em'
              }}
            >
              Meet Maaz Patel
            </motion.h2>

            <motion.p
              variants={itemVariants}
              className="text-sm sm:text-base md:text-lg lg:text-xl mb-3 sm:mb-4 md:mb-6"
              style={{
                color: '#e8dcc4',
                fontFamily: 'var(--font-body)',
                fontWeight: '400',
              }}
            >
              Founder & CEO at Aivalytics
            </motion.p>

            {/* Aivalytics Button & Social Media - Smaller */}
            <motion.div
              variants={itemVariants}
              className="flex flex-col sm:flex-row sm:flex-wrap items-center gap-4 mb-8"
            >
              {/* Aivalytics Button */}
              <motion.a
                href="https://www.aivalytics.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2 border transition-all duration-300 group"
                style={{
                  borderColor: '#e8dcc4',
                  color: '#e8dcc4',
                }}
                whileHover={{ scale: 1.05, borderColor: '#d4c9b3' }}
                whileTap={{ scale: 0.98 }}
                aria-label="Visit Aivalytics Website"
              >
                <div className="w-1.5 h-1.5 rounded-full bg-[#e8dcc4] animate-pulse group-hover:scale-125 transition-transform duration-300" />
                <span className="text-xs font-semibold tracking-wider group-hover:tracking-widest transition-all duration-300">
                  AIVALYTICS
                </span>
                <svg
                  className="w-2.5 h-2.5 opacity-0 group-hover:opacity-100 -ml-1 group-hover:ml-0 transition-all duration-300"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                </svg>
              </motion.a>

              {/* Social Media Links - Smaller */}
              <div className="flex flex-wrap items-center justify-center gap-2">
                <motion.a
                  href="https://www.linkedin.com/in/maaz-patel/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2 rounded-full border transition-all duration-300"
                  style={{
                    borderColor: 'rgba(232, 220, 196, 0.3)',
                    color: '#e8dcc4',
                  }}
                  whileHover={{
                    scale: 1.1,
                    y: -2,
                    borderColor: '#e8dcc4'
                  }}
                  whileTap={{ scale: 0.95 }}
                  aria-label="LinkedIn"
                >
                  <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
                  </svg>
                </motion.a>

                <motion.a
                  href="https://www.instagram.com/maazpatel7886/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2 rounded-full border transition-all duration-300"
                  style={{
                    borderColor: 'rgba(232, 220, 196, 0.3)',
                    color: '#e8dcc4',
                  }}
                  whileHover={{
                    scale: 1.1,
                    y: -2,
                    borderColor: '#e8dcc4'
                  }}
                  whileTap={{ scale: 0.95 }}
                  aria-label="Instagram"
                >
                  <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
                  </svg>
                </motion.a>

                <motion.a
                  href="mailto:ceo@aivalytics.com"
                  className="p-2 rounded-full border transition-all duration-300"
                  style={{
                    borderColor: 'rgba(232, 220, 196, 0.3)',
                    color: '#e8dcc4',
                  }}
                  whileHover={{
                    scale: 1.1,
                    y: -2,
                    borderColor: '#e8dcc4'
                  }}
                  whileTap={{ scale: 0.95 }}
                  aria-label="Email"
                >
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                  </svg>
                </motion.a>
              </div>
            </motion.div>

            <motion.p
              variants={itemVariants}
              className="text-xs md:text-sm mb-2 sm:mb-3 md:mb-4"
              style={{
                color: '#d4c9b3',
                lineHeight: '1.6',
                fontFamily: 'var(--font-body)',
                fontWeight: '300'
              }}
            >
              Maaz Patel began his professional journey by conducting aptitude and soft-skills training programs for students. Early exposure to student challenges and employability gaps led him to expand his work into entrepreneurship education, helping students understand problem-solving, innovation, and real-world thinking.
            </motion.p>

            <motion.p
              variants={itemVariants}
              className="text-xs md:text-sm mb-2 sm:mb-3 md:mb-4"
              style={{
                color: '#d4c9b3',
                lineHeight: '1.6',
                fontFamily: 'var(--font-body)',
                fontWeight: '300'
              }}
            >
              With a strong belief that artificial intelligence will become as essential as electricity, Maaz started exploring how the combination of core academic knowledge and AI skills could transform student potential. Through direct interaction with more than 10,000 students across multiple institutions, he recognized a deeper challenge — AI adoption needed to happen at the institutional level, not just through isolated student workshops.
            </motion.p>

            <motion.p
              variants={itemVariants}
              className="text-xs md:text-sm mb-2 sm:mb-3 md:mb-4"
              style={{
                color: '#d4c9b3',
                lineHeight: '1.6',
                fontFamily: 'var(--font-body)',
                fontWeight: '300'
              }}
            >
              This realization led to the creation of AIValytics, a platform focused on embedding AI into campus-wide academic systems. Maaz's vision is to help institutions use AI to improve teaching effectiveness, assessment processes, student engagement, and placement readiness.
            </motion.p>

            <motion.p
              variants={itemVariants}
              className="text-xs md:text-sm"
              style={{
                color: '#d4c9b3',
                lineHeight: '1.6',
                fontFamily: 'var(--font-body)',
                fontWeight: '300'
              }}
            >
              His long-term goal is to make every campus in India an AI-powered campus, where technology supports better learning outcomes, stronger faculty performance, and data-driven academic decision-making.
            </motion.p>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default About;


