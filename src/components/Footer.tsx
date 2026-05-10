import { motion } from 'framer-motion';
import { Linkedin, Instagram, Mail, ArrowUp } from 'lucide-react';

const Footer = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const currentYear = new Date().getFullYear();

  return (
    <footer className="section-padding bg-primary text-primary-foreground">
      <div className="container-narrow">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-12 mb-16">
          <div>
            <h3 className="heading-lg mb-4">Maaz Patel</h3>
            <p className="body-sm text-primary-foreground/70 max-w-md">
              AI Platform Architect & EdTech Strategist. Transforming institutions through intelligent solutions.
            </p>
          </div>

          <div className="flex items-center gap-6">
            {[
              { icon: Linkedin, href: 'https://www.linkedin.com/in/maaz-patel/', label: 'LinkedIn' },
              { icon: Instagram, href: 'https://www.instagram.com/maazpatel7886/', label: 'Instagram' },
              { icon: Mail, href: 'mailto:ceo@aivalytics.com', label: 'Email' },
            ].map((social) => (
              <motion.a
                key={social.label}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                className="p-3 border border-primary-foreground/30 rounded-full text-primary-foreground/70 hover:text-primary-foreground hover:border-primary-foreground transition-all duration-300"
                whileHover={{ scale: 1.1, y: -3 }}
                whileTap={{ scale: 0.95 }}
                aria-label={social.label}
              >
                <social.icon size={20} />
              </motion.a>
            ))}
          </div>
        </div>

        <div className="flex flex-col md:flex-row justify-between items-center gap-6 pt-8 border-t border-primary-foreground/20">
          <p className="body-sm text-primary-foreground/50">
            © {currentYear} Maaz Patel. All rights reserved.
          </p>

          <motion.button
            onClick={scrollToTop}
            className="flex items-center gap-2 body-sm text-primary-foreground/70 hover:text-primary-foreground transition-colors duration-300"
            whileHover={{ y: -3 }}
          >
            <span>Back to top</span>
            <ArrowUp size={16} />
          </motion.button>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
