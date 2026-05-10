import { motion, type Variants } from 'framer-motion';
import { ArrowDown, Linkedin, Mail, Instagram } from 'lucide-react';
import heroImage from '@/assets/hero-profile.png';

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
  hidden: { opacity: 0, scale: 1.1 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: { duration: 0.8 },
  },
};

const socialLinks = [
  { icon: Linkedin, href: 'https://www.linkedin.com/in/maaz-patel/', label: 'LinkedIn' },
  { icon: Instagram, href: 'https://www.instagram.com/maazpatel7886/', label: 'Instagram' },
  { icon: Mail, href: 'mailto:ceo@aivalytics.com', label: 'Email' },
];

const Hero = () => {
  const scrollToAbout = () => {
    const aboutSection = document.getElementById('about');
    if (aboutSection) {
      aboutSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section className="min-h-screen relative overflow-hidden">
      <div className="grid lg:grid-cols-2 min-h-screen">
        {/* Image Section */}
        <motion.div
          className="relative h-[50vh] lg:h-screen order-1 lg:order-none group"
          variants={imageVariants}
          initial="hidden"
          animate="visible"
        >
          <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-background/20 lg:to-transparent z-10 pointer-events-none" />
          <img
            src={heroImage}
            alt="Maaz Patel - AI & Analytics Expert"
            className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700"
            style={{ objectPosition: '50% 30%' }}
          />
        </motion.div>

        {/* Content Section */}
        <div className="flex items-center justify-center px-6 md:px-12 lg:px-16 py-16 lg:py-0 order-2 lg:order-none">
          <motion.div
            className="max-w-xl"
            variants={containerVariants}
            initial="hidden"
            animate="visible"
          >
            <motion.div
              variants={itemVariants}
              className="mb-6"
            >

            </motion.div>

            <motion.p
              variants={itemVariants}
              className="body-sm uppercase tracking-[0.3em] text-muted-foreground mb-6"
            >
              || Innovation Through Intelligence ||
            </motion.p>

            <motion.h1
              variants={itemVariants}
              className="text-5xl md:text-6xl lg:text-7xl xl:text-8xl font-medium tracking-tight leading-none mb-2"
            >
              Maaz
            </motion.h1>

            <motion.h1
              variants={itemVariants}
              className="heading-xl italic text-muted-foreground mb-8"
            >
              Patel
            </motion.h1>

            <motion.p
              variants={itemVariants}
              className="body-lg text-muted-foreground mb-8"
            >
              Founder & CEO at Aivalytics
            </motion.p>


            <motion.a
              href="https://www.aivalytics.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 px-4 py-2 rounded-full bg-gradient-to-r from-primary/20 via-primary/10 to-transparent border border-primary/30 backdrop-blur-sm cursor-pointer group transition-all duration-300 hover:from-primary/30 hover:via-primary/20 hover:to-primary/10 hover:border-primary/50 hover:shadow-lg hover:shadow-primary/20 w-fit mb-6"
              whileHover={{ scale: 1.05, y: -2 }}
              whileTap={{ scale: 0.98 }}
              aria-label="Visit Aivalytics Website"
              variants={itemVariants}
            >
              <div className="w-2 h-2 rounded-full bg-primary animate-pulse group-hover:scale-125 transition-transform duration-300" />
              <span className="body-sm font-semibold text-primary tracking-wider group-hover:tracking-widest transition-all duration-300">
                AIVALYTICS
              </span>
              <svg
                className="w-3 h-3 text-primary opacity-0 group-hover:opacity-100 -ml-1 group-hover:ml-0 transition-all duration-300"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
              </svg>
            </motion.a>
            <motion.p
              variants={itemVariants}
              className="body-base text-muted-foreground/90 mb-8"
            >
              Take a demo of How we are building an AI-powered campus
            </motion.p>

            <motion.div
              variants={itemVariants}
              className="flex items-center gap-6 mb-12"
            >
              {socialLinks.map((social) => (
                <motion.a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-3 border border-border rounded-full text-muted-foreground hover:text-foreground hover:border-foreground transition-all duration-300"
                  whileHover={{ scale: 1.1, y: -3 }}
                  whileTap={{ scale: 0.95 }}
                  aria-label={social.label}
                >
                  <social.icon size={20} />
                </motion.a>
              ))}
            </motion.div>

            <motion.button
              variants={itemVariants}
              onClick={scrollToAbout}
              className="flex items-center gap-3 body-sm uppercase tracking-[0.2em] text-muted-foreground hover:text-foreground transition-colors duration-300 group"
            >
              <span>Scroll to Explore</span>
              <motion.span
                animate={{ y: [0, 5, 0] }}
                transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
              >
                <ArrowDown size={16} />
              </motion.span>
            </motion.button>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
