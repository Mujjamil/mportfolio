import { Moon, Sun } from 'lucide-react';
import { useTheme } from 'next-themes';
import { motion } from 'framer-motion';
import { useEffect, useState } from 'react';

const ThemeToggle = () => {
    const { theme, setTheme } = useTheme();
    const [mounted, setMounted] = useState(false);

    // Avoid hydration mismatch
    useEffect(() => {
        setMounted(true);
    }, []);

    if (!mounted) {
        return (
            <div className="w-10 h-10 rounded-full border border-border flex items-center justify-center">
                <Sun size={18} className="text-muted-foreground" />
            </div>
        );
    }

    const isDark = theme === 'dark';

    return (
        <motion.button
            onClick={() => setTheme(isDark ? 'light' : 'dark')}
            className="relative w-10 h-10 rounded-full border flex items-center justify-center transition-all duration-300"
            style={{
                borderColor: 'rgba(232, 220, 196, 0.3)',
                color: '#e8dcc4',
            }}
            whileHover={{
                scale: 1.05,
                borderColor: '#e8dcc4',
                backgroundColor: 'rgba(232, 220, 196, 0.1)'
            }}
            whileTap={{ scale: 0.95 }}
            aria-label="Toggle theme"
        >
            <motion.div
                initial={false}
                animate={{
                    rotate: isDark ? 180 : 0,
                    scale: isDark ? 0 : 1,
                }}
                transition={{ duration: 0.3 }}
                className="absolute"
            >
                <Sun size={18} />
            </motion.div>
            <motion.div
                initial={false}
                animate={{
                    rotate: isDark ? 0 : -180,
                    scale: isDark ? 1 : 0,
                }}
                transition={{ duration: 0.3 }}
                className="absolute"
            >
                <Moon size={18} />
            </motion.div>
        </motion.button>
    );
}; 

export default ThemeToggle;
