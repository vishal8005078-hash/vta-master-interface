import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';

interface SlotMachineTextProps {
  percentile: number;
}

const SlotMachineText: React.FC<SlotMachineTextProps> = ({ percentile }) => {
  const [displayValue, setDisplayValue] = useState(0);

  useEffect(() => {
    let start = 0;
    const duration = 2000;
    const startTime = performance.now();

    const animate = (currentTime: number) => {
      const elapsed = currentTime - startTime;
      const t = Math.min(elapsed / duration, 1);
      
      // Easing function for slot machine slow down
      const easedT = 1 - Math.pow(1 - t, 4);
      
      setDisplayValue(Math.floor(easedT * percentile));

      if (t < 1) {
        requestAnimationFrame(animate);
      }
    };

    requestAnimationFrame(animate);
  }, [percentile]);

  return (
    <div className="flex items-center justify-center space-x-2 text-4xl font-bold tracking-tightest">
      <span className="text-vta-black/50">Global Standing:</span>
      <div className="relative overflow-hidden h-[1.2em]">
        <motion.div
          key={displayValue}
          initial={{ y: '100%', opacity: 0 }}
          animate={{ y: '0%', opacity: 1 }}
          exit={{ y: '-100%', opacity: 0 }}
          transition={{ type: 'spring', stiffness: 300, damping: 30 }}
          className="text-vta-black"
        >
          Top {displayValue}%
        </motion.div>
      </div>
    </div>
  );
};

export default SlotMachineText;
