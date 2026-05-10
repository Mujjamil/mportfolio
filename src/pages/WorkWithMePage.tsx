import { motion } from 'framer-motion';
import { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import Navigation from '@/components/Navigation';
import Footer from '@/components/Footer';
import { Send, User, Building2, Mail, Phone, MessageSquare, CheckCircle, AlertCircle } from 'lucide-react';

const WorkWithMePage = () => {
    const [searchParams] = useSearchParams();
    const [formData, setFormData] = useState({
        name: '',
        institution: '',
        email: '',
        phone: '',
        service: '',
        details: '',
    });

    const [errors, setErrors] = useState<Record<string, string>>({});
    const [isSubmitted, setIsSubmitted] = useState(false);
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [submitError, setSubmitError] = useState('');

    const services = [
        'Faculty Development Program (FDP)',
        'Student Development Program (SDP)',
        'AIY Analytics Platform',
        'Custom AI Solutions',
        'General Consultation',
    ];

    // Pre-select service from URL parameter
    useEffect(() => {
        const serviceParam = searchParams.get('service');
        if (serviceParam && services.includes(serviceParam)) {
            setFormData(prev => ({ ...prev, service: serviceParam }));
        }
    }, [searchParams]);

    const validateForm = () => {
        const newErrors: Record<string, string> = {};

        if (!formData.name.trim()) newErrors.name = 'Name is required';
        if (!formData.institution.trim()) newErrors.institution = 'Institution name is required';
        if (!formData.email.trim()) {
            newErrors.email = 'Email is required';
        } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
            newErrors.email = 'Please enter a valid email';
        }
        if (!formData.phone.trim()) {
            newErrors.phone = 'Phone number is required';
        } else if (!/^[\d\s\-\+\(\)]+$/.test(formData.phone)) {
            newErrors.phone = 'Please enter a valid phone number';
        }
        if (!formData.service) newErrors.service = 'Please select a service';

        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setSubmitError('');

        if (!validateForm()) return;

        setIsSubmitting(true);

        try {
            const response = await fetch('/.netlify/functions/contact', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(formData),
            });

            const data = await response.json();

            if (!response.ok) {
                throw new Error(data.error || 'Failed to send message');
            }

            // Success!
            setIsSubmitted(true);

            // Reset form after 5 seconds
            setTimeout(() => {
                setFormData({
                    name: '',
                    institution: '',
                    email: '',
                    phone: '',
                    service: '',
                    details: '',
                });
                setIsSubmitted(false);
            }, 5000);

        } catch (error) {
            console.error('Form submission failed:', error);
            setSubmitError(
                error instanceof Error
                    ? error.message
                    : 'Failed to send message. Please try again or email directly to ceo@aivalytics.com'
            );
        } finally {
            setIsSubmitting(false);
        }
    };

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
        // Clear error when user starts typing
        if (errors[name]) {
            setErrors(prev => ({ ...prev, [name]: '' }));
        }
    };

    return (
        <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5 }}
            className="min-h-screen bg-background"
        >
            <Navigation />
            <main className="pt-24 md:pt-32 pb-12 md:pb-20">
                <div className="container-wide max-w-4xl">
                    {/* Header */}
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6 }}
                        className="text-center mb-12"
                    >
                        <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4 md:mb-6">Work With Me</h1>
                        <p className="text-base md:text-lg lg:text-xl text-muted-foreground max-w-2xl mx-auto">
                            Let's collaborate to transform education with AI. Fill out the form below and I'll get back to you .
                        </p>
                    </motion.div>

                    {/* Form */}
                    <motion.div
                        initial={{ opacity: 0, y: 40 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, delay: 0.2 }}
                        className="card-elevated"
                    >
                        {isSubmitted ? (
                            <motion.div
                                initial={{ opacity: 0, scale: 0.9 }}
                                animate={{ opacity: 1, scale: 1 }}
                                className="text-center py-12"
                            >
                                <CheckCircle size={64} className="text-green-500 mx-auto mb-6" />
                                <h2 className="text-3xl font-bold mb-4">Thank You!</h2>
                                <p className="text-muted-foreground text-lg">
                                    Your message has been received. I'll get back to you soon!
                                </p>
                            </motion.div>
                        ) : (
                            <form onSubmit={handleSubmit} className="space-y-6">
                                {/* Name */}
                                <div>
                                    <label htmlFor="name" className="flex items-center gap-2 text-sm font-semibold mb-2">
                                        <User size={18} className="text-accent" />
                                        Your Name *
                                    </label>
                                    <input
                                        type="text"
                                        id="name"
                                        name="name"
                                        value={formData.name}
                                        onChange={handleChange}
                                        className={`w-full px-4 py-3 bg-secondary/20 border ${errors.name ? 'border-red-500' : 'border-border'} focus:border-primary focus:outline-none transition-colors`}
                                        placeholder="Enter your full name"
                                    />
                                    {errors.name && <p className="text-red-500 text-sm mt-1">{errors.name}</p>}
                                </div>

                                {/* Institution */}
                                <div>
                                    <label htmlFor="institution" className="flex items-center gap-2 text-sm font-semibold mb-2">
                                        <Building2 size={18} className="text-accent" />
                                        Institution Name *
                                    </label>
                                    <input
                                        type="text"
                                        id="institution"
                                        name="institution"
                                        value={formData.institution}
                                        onChange={handleChange}
                                        className={`w-full px-4 py-3 bg-secondary/20 border ${errors.institution ? 'border-red-500' : 'border-border'} focus:border-primary focus:outline-none transition-colors`}
                                        placeholder="Enter your institution or organization"
                                    />
                                    {errors.institution && <p className="text-red-500 text-sm mt-1">{errors.institution}</p>}
                                </div>

                                {/* Email & Phone Grid */}
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6">
                                    {/* Email */}
                                    <div>
                                        <label htmlFor="email" className="flex items-center gap-2 text-sm font-semibold mb-2">
                                            <Mail size={18} className="text-accent" />
                                            Email Address *
                                        </label>
                                        <input
                                            type="email"
                                            id="email"
                                            name="email"
                                            value={formData.email}
                                            onChange={handleChange}
                                            className={`w-full px-4 py-3 bg-secondary/20 border ${errors.email ? 'border-red-500' : 'border-border'} focus:border-primary focus:outline-none transition-colors`}
                                            placeholder="your@email.com"
                                        />
                                        {errors.email && <p className="text-red-500 text-sm mt-1">{errors.email}</p>}
                                    </div>

                                    {/* Phone */}
                                    <div>
                                        <label htmlFor="phone" className="flex items-center gap-2 text-sm font-semibold mb-2">
                                            <Phone size={18} className="text-accent" />
                                            Phone Number *
                                        </label>
                                        <input
                                            type="tel"
                                            id="phone"
                                            name="phone"
                                            value={formData.phone}
                                            onChange={handleChange}
                                            className={`w-full px-4 py-3 bg-secondary/20 border ${errors.phone ? 'border-red-500' : 'border-border'} focus:border-primary focus:outline-none transition-colors`}
                                            placeholder="+1 (555) 123-4567"
                                        />
                                        {errors.phone && <p className="text-red-500 text-sm mt-1">{errors.phone}</p>}
                                    </div>
                                </div>

                                {/* Service Selection */}
                                <div>
                                    <label htmlFor="service" className="flex items-center gap-2 text-sm font-semibold mb-2">
                                        <MessageSquare size={18} className="text-accent" />
                                        I'm Interested In *
                                    </label>
                                    <select
                                        id="service"
                                        name="service"
                                        value={formData.service}
                                        onChange={handleChange}
                                        className={`w-full px-4 py-3 bg-secondary/20 border ${errors.service ? 'border-red-500' : 'border-border'} focus:border-primary focus:outline-none transition-colors cursor-pointer`}
                                    >
                                        <option value="">Select a service...</option>
                                        {services.map((service) => (
                                            <option key={service} value={service}>
                                                {service}
                                            </option>
                                        ))}
                                    </select>
                                    {errors.service && <p className="text-red-500 text-sm mt-1">{errors.service}</p>}
                                </div>

                                {/* Additional Details */}
                                <div>
                                    <label htmlFor="details" className="flex items-center gap-2 text-sm font-semibold mb-2">
                                        <MessageSquare size={18} className="text-accent" />
                                        Additional Details (Optional)
                                    </label>
                                    <textarea
                                        id="details"
                                        name="details"
                                        value={formData.details}
                                        onChange={handleChange}
                                        rows={5}
                                        className="w-full px-4 py-3 bg-secondary/20 border border-border focus:border-primary focus:outline-none transition-colors resize-none"
                                        placeholder="Tell me more about your requirements, goals, or any specific questions you have..."
                                    />
                                </div>

                                {/* Error Message */}
                                {submitError && (
                                    <div className="flex items-center gap-2 p-4 bg-red-500/10 border border-red-500/30 text-red-500">
                                        <AlertCircle size={20} />
                                        <p className="text-sm">{submitError}</p>
                                    </div>
                                )}

                                {/* Submit Button */}
                                <motion.button
                                    type="submit"
                                    disabled={isSubmitting}
                                    className={`flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-primary/20 via-primary/10 to-transparent border border-primary/30 backdrop-blur-sm cursor-pointer group transition-all duration-300 hover:from-primary/30 hover:via-primary/20 hover:to-primary/10 hover:border-primary/50 hover:shadow-lg hover:shadow-primary/20 mx-auto ${isSubmitting ? 'opacity-50 cursor-not-allowed' : ''}`}
                                    whileHover={!isSubmitting ? { scale: 1.05, y: -2 } : {}}
                                    whileTap={!isSubmitting ? { scale: 0.98 } : {}}
                                >
                                    <div className="w-2 h-2 bg-primary animate-pulse group-hover:scale-125 transition-transform duration-300" />
                                    <span className="text-sm font-semibold text-primary tracking-wider group-hover:tracking-widest transition-all duration-300">
                                        {isSubmitting ? 'SENDING...' : 'SEND MESSAGE'}
                                    </span>
                                    <Send size={16} className="text-primary opacity-0 group-hover:opacity-100 -ml-1 group-hover:ml-0 transition-all duration-300" />
                                </motion.button>
                            </form>
                        )}
                    </motion.div>
                </div>
            </main>
            <Footer />
        </motion.div>
    );
};

export default WorkWithMePage;
