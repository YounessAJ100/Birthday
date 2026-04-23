import { motion } from 'framer-motion';

export default function MemoryCard({ title, date, text }) {
  return (
    <motion.div 
      whileHover={{ scale: 1.05, translateY: -5 }}
      whileTap={{ scale: 0.95 }}
      className="glass-card p-6 w-full flex flex-col gap-2 max-w-sm mx-auto shadow-2xl shadow-pink-500/10 cursor-default"
      onClick={(e) => e.stopPropagation()} // Prevent card click from skipping the step
    >
      <div className="text-pink-400 text-sm font-semibold tracking-wider font-sans uppercase">{date}</div>
      <h3 className="text-xl md:text-2xl font-medium font-serif leading-snug">{title}</h3>
      <p className="text-white/80 mt-2 text-sm md:text-base leading-relaxed">{text}</p>
    </motion.div>
  );
}
