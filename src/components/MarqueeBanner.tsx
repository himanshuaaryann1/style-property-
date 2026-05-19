import { motion } from 'framer-motion';

const brands = [
  'RERA Approved', 'MahaRERA Certified', 'HDFC Home Loans', 'SBI Partner',
  'ICICI Bank', 'Axis Bank', 'LIC Housing Finance', 'Bajaj Finance',
  'ISO 9001:2015', 'Award Winner 2024', 'CREDAI Member', 'NAR India',
];

export default function MarqueeBanner() {
  return (
    <div className="bg-gradient-to-r from-blue-600 via-blue-700 to-blue-800 py-3.5 overflow-hidden relative">
      {/* Fade edges */}
      <div className="absolute left-0 top-0 bottom-0 w-24 z-10 bg-gradient-to-r from-blue-600 to-transparent pointer-events-none" />
      <div className="absolute right-0 top-0 bottom-0 w-24 z-10 bg-gradient-to-l from-blue-800 to-transparent pointer-events-none" />

      <motion.div
        animate={{ x: [0, -2000] }}
        transition={{
          duration: 30,
          repeat: Infinity,
          ease: 'linear',
          repeatType: 'loop',
        }}
        className="flex items-center gap-0 whitespace-nowrap"
      >
        {[...brands, ...brands, ...brands].map((brand, i) => (
          <span key={i} className="inline-flex items-center gap-4">
            <span className="text-white/90 text-xs font-semibold inter tracking-wider uppercase px-6">
              {brand}
            </span>
            <span className="text-blue-300/60 text-lg">◆</span>
          </span>
        ))}
      </motion.div>
    </div>
  );
}
