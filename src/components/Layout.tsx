import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useLocation } from 'react-router-dom';

interface LayoutProps {
  children: React.ReactNode;
}

const Layout: React.FC<LayoutProps> = ({ children }) => {
  const [isFocused, setIsFocused] = useState(true);
  const location = useLocation();

  useEffect(() => {
    const handleFocus = () => setIsFocused(true);
    const handleBlur = () => setIsFocused(false);

    window.addEventListener('focus', handleFocus);
    window.addEventListener('blur', handleBlur);

    return () => {
      window.removeEventListener('focus', handleFocus);
      window.removeEventListener('blur', handleBlur);
    };
  }, []);

  return (
    <div className="relative min-h-screen w-full flex flex-col bg-vta-white overflow-hidden">
      {/* Focus Mode Overlay */}
      <AnimatePresence>
        {!isFocused && (
          <motion.div
            initial={{ opacity: 0, backdropFilter: 'blur(0px)' }}
            animate={{ opacity: 1, backdropFilter: 'blur(20px)' }}
            exit={{ opacity: 0, backdropFilter: 'blur(0px)' }}
            transition={{ duration: 0.4, ease: 'easeInOut' }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-white/30"
          >
            <motion.h2 
              initial={{ y: 10, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.1, duration: 0.4 }}
              className="text-2xl font-bold tracking-tightest text-vta-black"
            >
              Eyes on the prize, Pro.
            </motion.h2>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Main Content */}
      <main className="flex-1 relative w-full h-full">
        {children}
      </main>

      {/* Minimal Footer Signature */}
      <footer className="absolute bottom-6 w-full flex justify-center pointer-events-none z-40">
        <span className="text-signature">vishal</span>
      </footer>
    </div>
  );
};

export default Layout;
