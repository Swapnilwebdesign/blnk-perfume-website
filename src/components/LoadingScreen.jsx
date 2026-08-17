import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const LoadingScreen = ({ onComplete }) => {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(timer);
          setTimeout(() => {
            if (onComplete) onComplete();
          }, 600);
          return 100;
        }
        return prev + 2;
      });
    }, 30);

    return () => clearInterval(timer);
  }, [onComplete]);

  return (
    <motion.div
      className="fixed inset-0 z-[9999] flex flex-col items-center justify-center bg-[#0b2b2f] text-white"
      initial={{ opacity: 1 }}
      exit={{ opacity: 0, y: '-100%' }}
      transition={{ duration: 0.8, ease: [0.76, 0, 0.24, 1] }}
    >
      <div className="text-center px-4 max-w-lg">
        {/* Subtitle */}
        <motion.p
          className="text-[#c5a880] tracking-[0.4em] text-xs md:text-sm uppercase mb-4 font-sans font-light"
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.2 }}
        >
         <div className="overflow-hidden mb-6">
          <motion.h1 
            className="text-4xl md:text-6xl font-serif font-light tracking-[0.2em] text-[#f5f0e6]"
          >
            BLNK
          </motion.h1>
        </div>
        </motion.p>

        {/* Brand Name */}
        <motion.h1
          className="text-4xl md:text-6xl tracking-[0.25em] font-serif font-light mb-6 text-[#f5f0e6]"
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.2, delay: 0.4 }}
        >
          MAISON D'AURA
        </motion.h1>

        {/* Brand Line */}
        <motion.div
          className="h-[1px] bg-[#c5a880]/30 w-48 md:w-64 mx-auto mb-8 relative overflow-hidden"
          initial={{ width: 0 }}
          animate={{ width: '16rem' }}
          transition={{ duration: 1.5, delay: 0.3 }}
        >
          <motion.div
            className="absolute left-0 top-0 h-full bg-[#14b8a6]"
            style={{ width: `${progress}%` }}
          />
        </motion.div>

        {/* Counter */}
        <motion.p
          className="text-[#b3aa9d] tracking-widest text-xs font-sans font-light"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.6 }}
        >
          {Math.min(100, Math.floor(progress))}%
        </motion.p>
      </div>

      {/* Decorative luxury arches/circles in background */}
      <div className="absolute inset-0 border-[1px] border-[#c5a880]/5 rounded-full pointer-events-none scale-75 md:scale-90 animate-[spin_120s_linear_infinite]" />
      <div className="absolute inset-0 border-[1px] border-[#14b8a6]/5 rounded-full pointer-events-none scale-50 animate-[spin_60s_linear_infinite_reverse]" />
    </motion.div>
  );
};

export default LoadingScreen;
