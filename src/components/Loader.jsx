import { motion } from 'framer-motion';

const Loader = () => {
  return (
    <motion.div
      className="fixed inset-0 z-[9999] flex flex-col items-center justify-center bg-[#050505] text-white"
      initial={{ y: 0, opacity: 1 }}
      exit={{
        y: '-100vh',
        opacity: 0,
        transition: { duration: 1.2, ease: [0.6, 0.05, 0.2, 0.9] }
      }}
    >
      <div className="flex flex-col items-center">
        {/* Rotating Perfume Bottle */}
        <motion.div
          className="mb-8"
          animate={{ rotateY: 360 }}
          transition={{ repeat: Infinity, duration: 2.5, ease: "linear" }}
        >
          <svg
            width="64"
            height="80"
            viewBox="0 0 24 30"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            {/* Cap */}
            <path d="M8 2H16V6H8V2Z" fill="#c5a880" />
            <path d="M10 2V6M14 2V6" stroke="#0b2b2f" strokeWidth="0.5" />
            {/* Neck */}
            <path d="M10 6H14V9H10V6Z" fill="#8b8070" />
            {/* Body */}
            <path d="M5 12C5 10.3431 6.34315 9 8 9H16C17.6569 9 19 10.3431 19 12V26C19 27.6569 17.6569 29 16 29H8C6.34315 29 5 27.6569 5 26V12Z" stroke="#c5a880" strokeWidth="1.5" />
            {/* Liquid */}
            <path d="M6 17H18V26C18 27.1046 17.1046 28 16 28H8C6.89543 28 6 27.1046 6 26V17Z" fill="#c5a880" fillOpacity="0.4" />
            {/* Label */}
            <rect x="9" y="19" width="6" height="5" fill="#f5f0e6" />
            <line x1="10" y1="21.5" x2="14" y2="21.5" stroke="#0b2b2f" strokeWidth="0.5" />
          </svg>
        </motion.div>

        {/* Brand Name */}
        <motion.h1
          className="text-3xl md:text-4xl font-serif font-bold tracking-[0.2em] text-[#f5f0e6]"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          BLNK
        </motion.h1>

        {/* Tagline */}
        <motion.p
          className="text-[#c5a880] text-[10px] md:text-xs uppercase tracking-[0.5em] font-sans mt-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.6 }}
        >
          The Royal Essence of India
        </motion.p>
      </div>
    </motion.div>
  );
};

export default Loader;
