import { motion, useInView, type Variants } from 'framer-motion';
import { useRef } from 'react';
import { Link } from 'react-router-dom';

// Import service images
import fdpImage from '@/assets/services/fdp.png';
import sdpImage from '@/assets/services/sdp.png';
import aiyImage from '@/assets/services/aiy-platform.png';
import customAiImage from '@/assets/services/custom-ai.png';
import consultationImage from '@/assets/services/consultation.png';

const services = [
  {
    title: 'Faculty Development Program (FDP)',
    description: 'Comprehensive training programs for faculty on AI, teaching methodologies, research automation, and Industry 4.0 technologies.',
    image: fdpImage,
    link: '/services/faculty-development-program',
  },
  {
    title: 'Student Development Program (SDP)',
    description: 'Engaging workshops designed to prepare students for the AI-driven future with hands-on projects and real-world applications.',
    image: sdpImage,
    link: '/services/student-development-program',
  },
  {
    title: 'AIY / Aivalytics Platform',
    description: 'Enterprise-grade AI platform for institutions offering MCQ automation, attendance tracking, evaluation analytics, and more.',
    image: aiyImage,
    link: '/services/aivalytics-platform',
  },
  {
    title: 'Custom AI Solutions',
    description: 'Tailored AI and analytics solutions designed specifically for your institution\'s unique challenges and requirements.',
    image: customAiImage,
    link: '/services/custom-ai',
  },
  {
    title: 'General Consultation',
    description: 'Strategic consultation on implementing AI technologies, digital transformation, and educational innovation.',
    image: consultationImage,
    link: '/services/consultation',
  },
];

const containerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15,
    },
  },
};

const cardVariants: Variants = {
  hidden: { opacity: 0, y: 40 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6 },
  },
};

const Services = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section id="services" className="section-padding">
      <div className="container-wide">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <p className="body-sm uppercase tracking-[0.3em] text-muted-foreground mb-4">
            Services
          </p>
          <h2 className="heading-lg">
            Programs & Solutions
          </h2>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? 'visible' : 'hidden'}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6"
        >
          {services.map((service) => (
            <Link key={service.title} to={service.link}>
              <motion.div
                variants={cardVariants}
                className="relative h-[350px] md:h-[400px] overflow-hidden group cursor-pointer"
                whileHover={{ y: -8 }}
              >
                {/* Background Image */}
                <div
                  className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-110"
                  style={{ backgroundImage: `url(${service.image})` }}
                />

                {/* Gradient Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/50 to-black/20" />

                {/* Content Container */}
                <div className="absolute inset-0 flex flex-col justify-end p-4 md:p-6">
                  {/* Title - Always Visible */}
                  <h3 className="text-xl md:text-2xl font-bold text-white mb-3 md:mb-4 transition-all duration-300 group-hover:mb-4 md:group-hover:mb-6">
                    {service.title}
                  </h3>

                  {/* Description & Link - Revealed on Hover */}
                  <div className="transform translate-y-full opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-500 ease-out">
                    <p className="text-white/90 text-sm mb-4 leading-relaxed">
                      {service.description}
                    </p>

                    {/* Inquire Now Link */}
                    <div className="flex items-center gap-2 text-sm font-semibold tracking-wide">
                      <span className="text-[#e8dcc4]">Inquire Now</span>
                      <svg
                        className="w-5 h-5 text-[#e8dcc4] transition-transform duration-300 group-hover:translate-x-1"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth={2.5}
                      >
                        <path strokeLinecap="round" strokeLinejoin="round" d="M13 7l5 5m0 0l-5 5m5-5H6" />
                      </svg>
                    </div>
                  </div>
                </div>
              </motion.div>
            </Link>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default Services;

