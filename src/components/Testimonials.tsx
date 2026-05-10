import { motion, useMotionValue, useAnimationFrame, useScroll, useTransform } from 'framer-motion';
import { Star } from 'lucide-react';
import { useState, useRef } from 'react';

interface Testimonial {
    id: number;
    university: string;
    studentName: string;
    feedback: string;
    rating: number;
}

const testimonials: Testimonial[] = [
    {
        id: 1,
        university: 'I2IT College of Engineering',
        studentName: 'Vishal soni',
        feedback: 'Kind hearted',
        rating: 5,
    },
    {
        id: 2,
        university: 'I2IT College of Engineering',
        studentName: 'Rihan',
        feedback: 'Would love to have him on board.',
        rating: 5,
    },
    {
        id: 3,
        university: 'I2IT College of Engineering',
        studentName: 'Aashish Vitthal Mungase ',
        feedback: 'The session was good',
        rating: 4,
    },
    {
        id: 4,
        university: 'I2IT College of Engineering',
        studentName: 'Mohit Manoj Rathi ',
        feedback: 'No faculty teach like maaz sir',
        rating: 5,
    },
    {
        id: 5,
        university: 'I2IT College of Engineering',
        studentName: 'Kunal Bari',
        feedback: 'Inspirational',
        rating: 5,
    },
    {
        id: 6,
        university: 'I2IT College of Engineering',
        studentName: 'Yasharth Srivastava',
        feedback: 'He knows how to connect with students.',
        rating: 4.5,
    },
    {
        id: 7,
        university: 'Bharati Vidyapeeth Deemed To Be University, Navi Mumbai.',
        studentName: 'Kevin Raj',
        feedback: 'Sir connects with everyone and encourages us to participate.',
        rating: 4.5,
    },
    {
        id: 8,
        university: 'M. L. Dahanukar College of Engineering',
        studentName: 'Sarvashree',
        feedback: 'Ive never been to a workshop this fun and tbh Ive learned alot by experience and memories, not theories. Loved it but wish the revenue management was taught a bit .',
        rating: 5.0,
    },
    {
        id: 9,
        university: 'M. L. Dahanukar College of Engineering',
        studentName: 'Yasharth Srivastava',
        feedback: 'Id like to have Maaz sir as my mentor to guide me for starting my business',
        rating: 5.0,
    },
    {
        id: 10,
        university: 'M. L. Dahanukar College of Engineering',
        studentName: 'Kaivalya Churi',
        feedback: 'This workshop helped me alot understand the concepts and techniques of business communication and presentation',
        rating: 5.0,
    },
    {
        id: 11,
        university: 'M. L. Dahanukar College of Engineering',
        studentName: 'Nikee',
        feedback: 'It was nice learning with him. We enjoyed his sessions.',
        rating: 4.5,
    },
    {
        id: 12,
        university: 'M. L. Dahanukar College of Engineering',
        studentName: 'Shreshtha Gupta',
        feedback: 'Absolutely loved the workshop, it was a great experience and Mr Maaz is a wonderful teacher. It was quite insightful to have conversations with him about interships, recruitment and business ideas.',
        rating: 4.5,
    },
    {
        id: 13,
        university: 'SMT KASHIBAI NAVLE SINHGAD INSTITUTE PUNE.',
        studentName: 'Pruthviraj Sunil Yerudkar',
        feedback: 'Humour and overall aura of the class was nice.',
        rating: 5.0,
    },
    {
        id: 14,
        university: 'SMT KASHIBAI NAVLE SINHGAD INSTITUTE PUNE.',
        studentName: 'Prachi Bandu Nale',
        feedback: 'Excellent,best explanation.',
        rating: 5.0,
    },
    {
        id: 15,
        university: 'SMT KASHIBAI NAVLE SINHGAD INSTITUTE PUNE.',
        studentName: 'Atharv Gaikwad ',
        feedback: 'Lecture was amazing as sir is teaching friendly.',
        rating: 5.0,
    },
    {
        id: 16,
        university: 'SMT KASHIBAI NAVLE SINHGAD INSTITUTE PUNE.',
        studentName: 'Shreyas Kobal',
        feedback: 'Very good and friendly interaction with students and Friendly environment for study .',
        rating: 5.0,
    },
    {
        id: 17,
        university: 'SMT KASHIBAI NAVLE SINHGAD INSTITUTE PUNE.',
        studentName: 'Pranav Savale',
        feedback: 'Has an actual sense of humor and too good at teaching. I would very much like to attend his lectures. This type of teachers are one of a kind and get to see once in a lifetime. Just too good bhai.',
        rating: 5.0,
    },
    {
        id: 18,
        university: 'Bharati Vidyapeeth Deemed To Be University, Navi Mumbai.',
        studentName: 'Dinesh Dorkar',
        feedback: 'His lac should be second because after his lac any lac seems boring',
        rating: 5.0,
    },
    {
        id: 19,
        university: 'Bharati Vidyapeeth Deemed To Be University, Navi Mumbai.',
        studentName: 'Sarang Nettath',
        feedback: 'Very interactive sessions keeps the energy and vibe of students to the max',
        rating: 5.0,
    },
];

// Duplicate testimonials for infinite loop effect
const duplicatedTestimonials = [...testimonials, ...testimonials, ...testimonials];

const Testimonials = () => {
    const baseVelocity = -0.5;
    const baseX = useMotionValue(0);
    const [isDragging, setIsDragging] = useState(false);
    const sectionRef = useRef(null);

    // Parallax scroll effect for heading
    const { scrollYProgress } = useScroll({
        target: sectionRef,
        offset: ["start end", "end start"]
    });

    // Transform scroll progress to horizontal movement
    const headingX = useTransform(scrollYProgress, [0, 1], [-100, 100]);

    useAnimationFrame((t, delta) => {
        if (!isDragging) {
            let moveBy = baseVelocity * (delta / 16.67);
            baseX.set(baseX.get() + moveBy);
        }
    });

    const renderStars = (rating: number) => {
        return (
            <div className="flex gap-1">
                {[...Array(5)].map((_, index) => (
                    <Star
                        key={index}
                        size={16}
                        className={`${index < rating
                            ? 'fill-accent text-accent'
                            : 'fill-none text-muted-foreground'
                            }`}
                    />
                ))}
            </div>
        );
    };

    return (
        <section ref={sectionRef} id="testimonials" className="section-padding bg-secondary/30 overflow-hidden">
            <div className="container-wide">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                    className="text-center mb-16"
                >
                    <p className="body-sm uppercase tracking-[0.3em] text-muted-foreground mb-4">
                        Student Feedback
                    </p>
                    <motion.h2
                        className="heading-lg mb-6"
                        style={{ x: headingX }}
                    >
                        What Students Say
                    </motion.h2>
                    <p className="body-lg text-muted-foreground max-w-2xl mx-auto">
                        Hear from students across top universities about their experience
                    </p>
                </motion.div>

                {/* Continuous Scrolling Testimonials with Drag */}
                <div className="relative cursor-grab active:cursor-grabbing">
                    <div className="overflow-hidden">
                        <motion.div
                            className="flex gap-6"
                            style={{ x: baseX }}
                            drag="x"
                            dragConstraints={{ left: -2000, right: 0 }}
                            dragElastic={0.1}
                            onDragStart={() => setIsDragging(true)}
                            onDragEnd={() => setIsDragging(false)}
                        >
                            {duplicatedTestimonials.map((testimonial, index) => (
                                <div
                                    key={`${testimonial.id}-${index}`}
                                    className="flex-shrink-0 w-[280px] md:w-[350px]"
                                >
                                    <div className="bg-card border border-border rounded-lg p-4 md:p-6 h-full transition-all duration-300 hover:shadow-xl hover:scale-105">
                                        <div className="flex flex-col gap-4 h-full">
                                            {/* University Badge */}
                                            <div className="inline-flex items-center gap-2 px-3 py-1.5 bg-primary/5 border border-primary/10 rounded-full w-fit">
                                                <div className="w-1.5 h-1.5 rounded-full bg-accent" />
                                                <span className="text-xs font-semibold text-primary">
                                                    {testimonial.university}
                                                </span>
                                            </div>

                                            {/* Feedback */}
                                            <p className="text-sm text-foreground leading-relaxed flex-grow">
                                                "{testimonial.feedback}"
                                            </p>

                                            {/* Student Info & Rating */}
                                            <div className="flex items-center justify-between pt-4 border-t border-border">
                                                <div>
                                                    <p className="text-sm font-semibold text-foreground">
                                                        {testimonial.studentName}
                                                    </p>
                                                    <p className="text-xs text-muted-foreground">
                                                        Student
                                                    </p>
                                                </div>
                                                {renderStars(testimonial.rating)}
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </motion.div>
                    </div>

                    {/* Gradient Overlays for smooth edges */}
                    <div className="absolute top-0 left-0 bottom-0 w-12 md:w-20 bg-gradient-to-r from-secondary/30 to-transparent pointer-events-none z-10" />
                    <div className="absolute top-0 right-0 bottom-0 w-12 md:w-20 bg-gradient-to-l from-secondary/30 to-transparent pointer-events-none z-10" />
                </div>

                {/* Instruction Text */}
                <p className="text-center text-sm text-muted-foreground mt-8">
                    Drag to explore more testimonials
                </p>
            </div>
        </section>
    );
};

export default Testimonials;
