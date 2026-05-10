import { motion, useAnimationFrame, useMotionValue } from 'framer-motion';
import { useState } from 'react';
import dpuLogo from '@/assets/institutions/dpu.jpg';
import pvpitLogo from '@/assets/institutions/pvpit.jpg';
import vcwLogo from '@/assets/institutions/vcw.jpg';
import dypatilLogo from '@/assets/institutions/dypatil.jpg';
import jimLogo from '@/assets/institutions/jim.jpg';
import bharatiLogo from '@/assets/institutions/bharati vidyapeeth.jpg';
import bmsLogo from '@/assets/institutions/bms.jpg';
import dkteLogo from '@/assets/institutions/dkte.jpg';
import iitLogo from '@/assets/institutions/iit.jpg';
import kitLogo from '@/assets/institutions/kit.jpg';
import ritLogo from '@/assets/institutions/rit.jpg';
import rvLogo from '@/assets/institutions/rv.jpg';
import sanghaLogo from '@/assets/institutions/sangha.jpg';
import sguLogo from '@/assets/institutions/sgu.jpg';
import sinhagadLogo from '@/assets/institutions/sinhagad.jpg';
import sitLogo from '@/assets/institutions/sit.jpg';
import ssecLogo from '@/assets/institutions/ssec tumkur.jpg';
import svpmLogo from '@/assets/institutions/svpm.jpg';
import tjohnLogo from '@/assets/institutions/tjohn.jpg';
import cplcLogo from '@/assets/institutions/cplc.jpeg';
import gcbmmLogo from '@/assets/institutions/gcbmm.jpeg';


interface Institution {
    name: string;
    logo: string;
}

const institutions: Institution[] = [
    { name: 'Dr. D. Y. Patil Vidyapeeth', logo: dpuLogo },
    { name: 'PVPIT', logo: pvpitLogo },
    { name: 'VCW College', logo: vcwLogo },
    { name: 'DY Patil College of Engineering', logo: dypatilLogo },
    { name: "St. Joseph's Institute of Management", logo: jimLogo },
    { name: 'Bharati Vidyapeeth', logo: bharatiLogo },
    { name: 'BMS College', logo: bmsLogo },
    { name: 'DKTE', logo: dkteLogo },
    { name: 'IIT', logo: iitLogo },
    { name: 'KIT', logo: kitLogo },
    { name: 'RIT', logo: ritLogo },
    { name: 'RV College', logo: rvLogo },
    { name: 'Sangha Institute', logo: sanghaLogo },
    { name: 'SGU', logo: sguLogo },
    { name: 'Sinhagad College', logo: sinhagadLogo },
    { name: 'SIT', logo: sitLogo },
    { name: 'SSEC Tumkur', logo: ssecLogo },
    { name: 'SVPM', logo: svpmLogo },
    { name: 'T John College', logo: tjohnLogo },
    { name: 'Christ University', logo: cplcLogo },
    { name: 'Gcbmm', logo: gcbmmLogo },
];

// Duplicate for infinite loop
const duplicatedInstitutions = [...institutions, ...institutions, ...institutions];

const TrustedInstitutions = () => {
    const baseVelocity = 0.5; // Positive for left-to-right
    const baseX = useMotionValue(0);
    const [isDragging, setIsDragging] = useState(false);

    useAnimationFrame((t, delta) => {
        if (!isDragging) {
            let moveBy = baseVelocity * (delta / 16.67);
            let newX = baseX.get() + moveBy;

            // Reset position for infinite loop
            if (newX > 0) {
                newX = -(institutions.length * 300);
            }

            baseX.set(newX);
        }
    });

    return (
        <section className="section-padding bg-secondary/20 overflow-hidden">
            <div className="container-wide">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                    className="text-center mb-16"
                >
                    <p className="body-sm uppercase tracking-[0.3em] text-muted-foreground mb-4">
                        Trusted Partners
                    </p>
                    <h2 className="heading-lg mb-6">Trusted by Leading Institutions</h2>
                    <p className="body-lg text-muted-foreground max-w-2xl mx-auto">
                        I've had the privilege of conducting sessions at premier educational institutions across India
                    </p>
                </motion.div>

                {/* Continuous Scrolling Logos */}
                <div className="relative">
                    <div className="overflow-hidden">
                        <motion.div
                            className="flex gap-16"
                            style={{ x: baseX }}
                            drag="x"
                            dragConstraints={{ left: -2000, right: 0 }}
                            dragElastic={0.1}
                            onDragStart={() => setIsDragging(true)}
                            onDragEnd={() => setIsDragging(false)}
                        >
                            {duplicatedInstitutions.map((institution, index) => (
                                <div
                                    key={`${institution.name}-${index}`}
                                    className="flex-shrink-0 w-[200px] md:w-[280px]"
                                >
                                    <motion.div
                                        className="bg-card border border-border rounded-lg p-4 md:p-8 h-[120px] md:h-[160px] flex items-center justify-center transition-all duration-300 hover:shadow-xl cursor-pointer group"
                                        whileHover={{ scale: 1.05, y: -5 }}
                                    >
                                        <img
                                            src={institution.logo}
                                            alt={institution.name}
                                            className="max-w-full max-h-full object-contain grayscale group-hover:grayscale-0 transition-all duration-500"
                                        />
                                    </motion.div>
                                </div>
                            ))}
                        </motion.div>
                    </div>

                    {/* Gradient Overlays */}
                    <div className="absolute top-0 left-0 bottom-0 w-16 md:w-32 bg-gradient-to-r from-secondary/20 to-transparent pointer-events-none z-10" />
                    <div className="absolute top-0 right-0 bottom-0 w-16 md:w-32 bg-gradient-to-l from-secondary/20 to-transparent pointer-events-none z-10" />
                </div>

                {/* Instruction Text */}
                <p className="text-center text-sm text-muted-foreground mt-8">
                    Hover to see in color • Drag to explore
                </p>
            </div>
        </section>
    );
};

export default TrustedInstitutions;
