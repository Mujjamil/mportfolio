import { useState, useRef } from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { Send, CheckCircle, AlertCircle, Loader2 } from 'lucide-react';
import { z } from 'zod';

const contactSchema = z.object({
  name: z.string().trim().min(1, 'Name is required').max(100, 'Name must be less than 100 characters'),
  email: z.string().trim().email('Invalid email address').max(255, 'Email must be less than 255 characters'),
  institution: z.string().trim().max(200, 'Institution name must be less than 200 characters').optional(),
  designation: z.string().trim().max(100, 'Designation must be less than 100 characters').optional(),
  message: z.string().trim().min(1, 'Message is required').max(2000, 'Message must be less than 2000 characters'),
});

type ContactFormData = z.infer<typeof contactSchema>;
type FormErrors = Partial<Record<keyof ContactFormData, string>>;

const Contact = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });
  
  const [formData, setFormData] = useState<ContactFormData>({
    name: '',
    email: '',
    institution: '',
    designation: '',
    message: '',
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');

  const validateField = (field: keyof ContactFormData, value: string) => {
    try {
      contactSchema.shape[field].parse(value);
      setErrors(prev => ({ ...prev, [field]: undefined }));
    } catch (err) {
      if (err instanceof z.ZodError) {
        setErrors(prev => ({ ...prev, [field]: err.errors[0]?.message }));
      }
    }
  };

  const handleChange = (field: keyof ContactFormData, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    if (errors[field]) {
      validateField(field, value);
    }
  };

  const handleBlur = (field: keyof ContactFormData) => {
    validateField(field, formData[field] || '');
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('loading');

    try {
      const validatedData = contactSchema.parse(formData);
      
      // Simulate API call - in production, this would call your backend
      await new Promise(resolve => setTimeout(resolve, 1500));
      
      console.log('Form submitted:', validatedData);
      setStatus('success');
      setFormData({ name: '', email: '', institution: '', designation: '', message: '' });
      
      setTimeout(() => setStatus('idle'), 5000);
    } catch (err) {
      if (err instanceof z.ZodError) {
        const fieldErrors: FormErrors = {};
        err.errors.forEach(error => {
          const field = error.path[0] as keyof ContactFormData;
          fieldErrors[field] = error.message;
        });
        setErrors(fieldErrors);
      }
      setStatus('error');
      setTimeout(() => setStatus('idle'), 3000);
    }
  };

  const inputClasses = (field: keyof ContactFormData) => `
    w-full px-4 py-4 bg-transparent border-b-2 transition-all duration-300
    focus:outline-none focus:border-accent
    ${errors[field] ? 'border-destructive' : 'border-border'}
  `;

  return (
    <section id="contact" className="section-padding bg-secondary/30">
      <div className="container-narrow">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <p className="body-sm uppercase tracking-[0.3em] text-muted-foreground mb-4">
            Contact
          </p>
          <h2 className="heading-lg mb-6">
            Let's Work Together
          </h2>
          <p className="body-lg text-muted-foreground max-w-2xl mx-auto">
            Ready to transform your institution with AI? Share your requirements and let's discuss 
            how we can collaborate on Faculty Development Programs, Student Training, or custom AI solutions.
          </p>
        </motion.div>

        <motion.form
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.2 }}
          onSubmit={handleSubmit}
          className="max-w-2xl mx-auto space-y-8"
        >
          <div className="grid md:grid-cols-2 gap-8">
            <div>
              <input
                type="text"
                placeholder="Your Name *"
                value={formData.name}
                onChange={(e) => handleChange('name', e.target.value)}
                onBlur={() => handleBlur('name')}
                className={inputClasses('name')}
                disabled={status === 'loading'}
              />
              {errors.name && (
                <motion.p
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="text-destructive text-sm mt-2"
                >
                  {errors.name}
                </motion.p>
              )}
            </div>

            <div>
              <input
                type="email"
                placeholder="Your Email *"
                value={formData.email}
                onChange={(e) => handleChange('email', e.target.value)}
                onBlur={() => handleBlur('email')}
                className={inputClasses('email')}
                disabled={status === 'loading'}
              />
              {errors.email && (
                <motion.p
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="text-destructive text-sm mt-2"
                >
                  {errors.email}
                </motion.p>
              )}
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            <div>
              <input
                type="text"
                placeholder="Institution Name"
                value={formData.institution}
                onChange={(e) => handleChange('institution', e.target.value)}
                onBlur={() => handleBlur('institution')}
                className={inputClasses('institution')}
                disabled={status === 'loading'}
              />
            </div>

            <div>
              <input
                type="text"
                placeholder="Your Designation"
                value={formData.designation}
                onChange={(e) => handleChange('designation', e.target.value)}
                onBlur={() => handleBlur('designation')}
                className={inputClasses('designation')}
                disabled={status === 'loading'}
              />
            </div>
          </div>

          <div>
            <textarea
              placeholder="Tell us about your requirements... *"
              value={formData.message}
              onChange={(e) => handleChange('message', e.target.value)}
              onBlur={() => handleBlur('message')}
              rows={5}
              className={`${inputClasses('message')} resize-none`}
              disabled={status === 'loading'}
            />
            {errors.message && (
              <motion.p
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                className="text-destructive text-sm mt-2"
              >
                {errors.message}
              </motion.p>
            )}
          </div>

          <div className="flex flex-col items-center gap-6">
            <motion.button
              type="submit"
              disabled={status === 'loading'}
              className="btn-accent flex items-center gap-3 min-w-[200px] justify-center disabled:opacity-50"
              whileHover={{ scale: status === 'loading' ? 1 : 1.02 }}
              whileTap={{ scale: status === 'loading' ? 1 : 0.98 }}
            >
              {status === 'loading' ? (
                <>
                  <Loader2 size={20} className="animate-spin" />
                  Sending...
                </>
              ) : (
                <>
                  <Send size={20} />
                  Send Message
                </>
              )}
            </motion.button>

            {status === 'success' && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="flex items-center gap-2 text-green-600"
              >
                <CheckCircle size={20} />
                <span>Message sent successfully! We'll get back to you soon.</span>
              </motion.div>
            )}

            {status === 'error' && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="flex items-center gap-2 text-destructive"
              >
                <AlertCircle size={20} />
                <span>Something went wrong. Please try again.</span>
              </motion.div>
            )}
          </div>
        </motion.form>
      </div>
    </section>
  );
};

export default Contact;
