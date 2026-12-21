import { useState, useEffect } from 'react';
import { Link } from 'react-router';
import { motion, AnimatePresence } from 'motion/react';
import { MessageCircle } from 'lucide-react';

export function FloatingTalkButton() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsVisible(window.scrollY > 400);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ scale: 0, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          exit={{ scale: 0, opacity: 0 }}
          transition={{ duration: 0.3, type: 'spring', damping: 20 }}
          className="fixed bottom-6 right-6 z-40 lg:hidden"
        >
          <Link to="/contact">
            <motion.div
              whileHover={{ scale: 1.07 }}
              whileTap={{ scale: 0.93 }}
              className="flex items-center space-x-2 px-5 py-3.5 rounded-full shadow-2xl font-medium text-sm"
              style={{
                background: 'var(--cta-bg)',
                color: 'var(--cta-text)',
                boxShadow: '0 8px 30px rgba(99, 102, 241, 0.35)',
              }}
            >
              <MessageCircle className="w-4 h-4" />
              <span>Let's Talk</span>
            </motion.div>
          </Link>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
