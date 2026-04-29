import React, { useEffect } from 'react';
import { motion, useAnimation } from 'framer-motion';

interface TimerBarProps {
  duration: number; // in seconds
  onComplete: () => void;
  isRunning: boolean;
}

const TimerBar: React.FC<TimerBarProps> = ({ duration, onComplete, isRunning }) => {
  const controls = useAnimation();

  useEffect(() => {
    if (isRunning) {
      controls.start({
        width: '0%',
        transition: { duration, ease: 'linear' }
      }).then(() => {
        if (isRunning) onComplete();
      });
    } else {
      controls.stop();
      controls.set({ width: '100%' });
    }
  }, [isRunning, duration, controls, onComplete]);

  return (
    <div className="fixed top-0 left-0 right-0 h-[2px] bg-vta-black/10 z-40">
      <motion.div
        className="h-full bg-vta-black origin-left"
        initial={{ width: '100%' }}
        animate={controls}
      />
    </div>
  );
};

export default TimerBar;
