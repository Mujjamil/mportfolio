import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, ChevronDown } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';
import ThemeToggle from './ThemeToggle';
import signatureImg from '@/assets/signature.png';


const navItems = [
  { label: 'About', href: '/about' },
  {
    label: 'Services',
    href: '/services',
    submenu: [
      { label: 'Faculty Development (FDP)', href: '/services/faculty-development-program' },
      { label: 'Student Development (SDP)', href: '/services/student-development-program' },
      { label: 'Aivalytics Platform', href: '/services/aivalytics-platform' },
      { label: 'Custom AI Solutions', href: '/services/custom-ai' },
      { label: 'General Consultation', href: '/services/consultation' },
    ]
  },
  {
    label: 'Community',
    href: '/community/teacher',
    submenu: [
      { label: 'Teacher Community', href: '/community/teacher' },
      { label: 'Student Community', href: '/community/student' },
    ]
  },
];

const Navigation = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [hoveredItem, setHoveredItem] = useState<string | null>(null);
  const location = useLocation();

  // Pages with light backgrounds that need dark text
  const lightBackgroundPages = ['/services', '/community', '/work-with-me'];
  const isLightBackground = lightBackgroundPages.some(page =>
    location.pathname.startsWith(page)
  );

  // Use dark colors if scrolled OR on a light background page
  const useDarkColors = isScrolled || isLightBackground;

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavClick = () => {
    setIsMobileMenuOpen(false);
    setHoveredItem(null);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <>
      <motion.nav
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.6, ease: 'easeOut' }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${isScrolled
          ? 'bg-background/90 backdrop-blur-md shadow-sm'
          : 'bg-transparent'
          }`}
      >
        <div className="container-wide">
          <div className="flex items-center justify-between h-16 md:h-20">
            {/* Logo with Signature */}
            <Link to="/">
              <motion.div
                className="flex items-center cursor-pointer"
                whileHover={{ scale: 1.02 }}
              >
                {/* Signature Image */}
                <img
                  src={signatureImg}
                  alt="Maaz Patel Signature"
                  className="h-12 md:h-16 w-auto object-contain"
                  style={{ filter: 'brightness(0) saturate(100%) invert(1)' }}
                />
              </motion.div>
            </Link>

            {/* Desktop Navigation */}
            <div className="hidden md:flex items-center gap-8 lg:gap-20">
              {navItems.map((item) => (
                <div
                  key={item.label}
                  className="relative"
                >
                  {item.submenu ? (
                    <div onClick={() => setHoveredItem(hoveredItem === item.label ? null : item.label)}>
                      <motion.div
                        className={`body-sm uppercase tracking-wider transition-colors duration-300 link-underline whitespace-nowrap cursor-pointer flex items-center gap-1 ${location.pathname === item.href || location.pathname.startsWith(item.href)
                          ? (useDarkColors ? 'text-foreground' : 'text-[#e8dcc4]')
                          : (useDarkColors ? 'text-muted-foreground hover:text-foreground' : 'text-[#d4c9b3] hover:text-[#e8dcc4]')
                          }`}
                        whileHover={{ y: -2 }}
                        transition={{ duration: 0.2 }}
                      >
                        {item.label}
                        <ChevronDown size={16} />
                      </motion.div>
                    </div>
                  ) : (
                    <Link to={item.href} onClick={handleNavClick}>
                      <motion.div
                        className={`body-sm uppercase tracking-wider transition-colors duration-300 link-underline whitespace-nowrap cursor-pointer flex items-center gap-1 ${location.pathname === item.href || location.pathname.startsWith(item.href)
                          ? (useDarkColors ? 'text-foreground' : 'text-[#e8dcc4]')
                          : (useDarkColors ? 'text-muted-foreground hover:text-foreground' : 'text-[#d4c9b3] hover:text-[#e8dcc4]')
                          }`}
                        whileHover={{ y: -2 }}
                        transition={{ duration: 0.2 }}
                      >
                        {item.label}
                      </motion.div>
                    </Link>
                  )}

                  {/* Dropdown Submenu */}
                  {item.submenu && hoveredItem === item.label && (
                    <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 10 }}
                      className="absolute top-full left-0 mt-2 w-56 border rounded-lg shadow-xl overflow-hidden"
                      style={{
                        backgroundColor: useDarkColors ? 'rgba(255, 255, 255, 0.9)' : 'rgba(0, 0, 0, 0.8)',
                        backdropFilter: 'blur(12px)',
                        borderColor: useDarkColors ? 'rgba(0, 0, 0, 0.1)' : 'rgba(232, 220, 196, 0.2)',
                      }}
                    >
                      {item.submenu.map((subItem) => (
                        <Link
                          key={subItem.label}
                          to={subItem.href}
                          onClick={handleNavClick}
                        >
                          <motion.div
                            className="px-4 py-3 text-sm transition-colors cursor-pointer"
                            style={{
                              color: useDarkColors ? '#666' : '#d4c9b3',
                            }}
                            whileHover={{
                              x: 4,
                              backgroundColor: useDarkColors ? 'rgba(0, 0, 0, 0.05)' : 'rgba(232, 220, 196, 0.1)',
                              color: useDarkColors ? '#000' : '#e8dcc4',
                            }}
                          >
                            {subItem.label}
                          </motion.div>
                        </Link>
                      ))}
                    </motion.div>
                  )}
                </div>
              ))}
            </div>

            {/* Right Side Actions */}
            <div className="flex items-center gap-4">
              {/* Theme Toggle */}
              <ThemeToggle />

              {/* CTA Button */}
              <Link to="/work-with-me" onClick={handleNavClick}>
                <motion.div
                  className="hidden md:inline-flex items-center justify-center px-5 py-2 border-[1.5px] font-medium text-sm tracking-wide rounded-sm transition-all duration-300 cursor-pointer"
                  style={{
                    borderColor: useDarkColors ? '#000' : '#e8dcc4',
                    color: useDarkColors ? '#000' : '#e8dcc4',
                  }}
                  whileHover={{
                    scale: 1.05,
                    y: -2,
                    backgroundColor: useDarkColors ? '#000' : '#e8dcc4',
                    color: useDarkColors ? '#fff' : '#000'
                  }}
                  whileTap={{ scale: 0.98 }}
                >
                  Work With Me
                </motion.div>
              </Link>

              {/* Mobile Menu Toggle */}
              <button
                className="md:hidden p-2"
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                aria-label="Toggle menu"
              >
                {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
              </button>
            </div>
          </div>
        </div>
      </motion.nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-40 pt-20 px-6 md:hidden overflow-y-auto"
            style={{ backgroundColor: 'hsl(220, 15%, 10%)' }}
          >
            <div className="flex flex-col gap-6">
              {navItems.map((item, index) => (
                <div key={item.label}>
                  <Link to={item.href} onClick={handleNavClick}>
                    <motion.div
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: index * 0.1 }}
                      className="text-left text-2xl font-bold cursor-pointer"
                    >
                      {item.label}
                    </motion.div>
                  </Link>
                  {/* Mobile Submenu */}
                  {item.submenu && (
                    <div className="ml-4 mt-3 flex flex-col gap-2">
                      {item.submenu.map((subItem) => (
                        <Link key={subItem.label} to={subItem.href} onClick={handleNavClick}>
                          <div className="text-sm text-muted-foreground hover:text-foreground transition-colors py-1">
                            {subItem.label}
                          </div>
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
              ))}
              <Link to="/work-with-me" onClick={handleNavClick}>
                <motion.div
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: navItems.length * 0.1 }}
                  className="btn-accent mt-4 w-full cursor-pointer"
                >
                  Work With Me
                </motion.div>
              </Link>
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: (navItems.length + 1) * 0.1 }}
                className="flex justify-center mt-4 pb-8"
              >
                <ThemeToggle />
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Navigation;
