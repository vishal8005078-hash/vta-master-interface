import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface PreLoaderProps {
  onComplete: () => void;
}

const PreLoader: React.FC<PreLoaderProps> = ({ onComplete }) => {
  const [progress, setProgress] = useState(0);
  const [isFadingOut, setIsFadingOut] = useState(false);

  useEffect(() => {
    // Simulate fetching data with a sleek easing progress
    let start = 0;
    const duration = 2500; // 2.5s load
    const startTime = performance.now();

    const animateProgress = (currentTime: number) => {
      const elapsed = currentTime - startTime;
      const t = Math.min(elapsed / duration, 1);
      
      // Easing function: easeOutExpo
      const easedT = t === 1 ? 1 : 1 - Math.pow(2, -10 * t);
      
      setProgress(Math.floor(easedT * 100));

      if (t < 1) {
        requestAnimationFrame(animateProgress);
      } else {
        setTimeout(() => {
          setIsFadingOut(true);
          setTimeout(onComplete, 800); // Wait for exit animation
        }, 300);
      }
    };

    requestAnimationFrame(animateProgress);
  }, [onComplete]);

  return (
    <AnimatePresence>
      {!isFadingOut && (
        <motion.div
          className="fixed inset-0 z-50 flex items-center justify-center bg-vta-white text-vta-black"
          initial={{ opacity: 1 }}
          exit={{ 
            opacity: 0,
            scale: 1.05,
            filter: "blur(10px)"
          }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="flex flex-col items-center justify-center space-y-4">
            <motion.div 
              className="text-4xl font-bold tracking-tightest tabular-nums"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: "easeOut" }}
            >
              {progress}%
            </motion.div>
            <div className="w-32 h-[1px] bg-vta-black/10 overflow-hidden">
              <motion.div 
                className="h-full bg-vta-black"
                style={{ width: `${progress}%` }}
              />
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default PreLoader;
