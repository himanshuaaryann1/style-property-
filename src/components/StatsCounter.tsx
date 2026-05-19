import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';

interface CounterProps {
  end: number;
  suffix?: string;
  prefix?: string;
  duration?: number;
}

function useCounter({ end, duration = 2000 }: { end: number; duration?: number }) {
  const [count, setCount] = useState(0);
  const [started, setStarted] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !started) {
          setStarted(true);
        }
      },
      { threshold: 0.5 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [started]);

  useEffect(() => {
    if (!started) return;
    let startTime: number;
    const step = (timestamp: number) => {
      if (!startTime) startTime = timestamp;
      const progress = Math.min((timestamp - startTime) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setCount(Math.floor(eased * end));
      if (progress < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }, [started, end, duration]);

  return { count, ref };
}

function Counter({ end, suffix = '', prefix = '', duration }: CounterProps) {
  const { count, ref } = useCounter({ end, duration });
  return (
    <div ref={ref} className="text-4xl sm:text-5xl font-bold playfair text-slate-900">
      {prefix}{count.toLocaleString('en-IN')}{suffix}
    </div>
  );
}

const stats = [
  { end: 15, suffix: '+', label: 'Years of Experience', sub: 'In Nashik Real Estate', color: 'blue' },
  { end: 1200, suffix: '+', label: 'Happy Families', sub: 'Served Across Nashik', color: 'indigo' },
  { end: 500, suffix: '+', label: 'Properties Sold', sub: 'Luxury & Premium', color: 'sky' },
  { end: 50, suffix: '+', label: 'Projects', sub: 'RERA Approved', color: 'violet' },
];

const bgMap: Record<string, string> = {
  blue: 'from-blue-50 to-blue-100/60',
  indigo: 'from-indigo-50 to-indigo-100/60',
  sky: 'from-sky-50 to-sky-100/60',
  violet: 'from-violet-50 to-violet-100/60',
};
const textMap: Record<string, string> = {
  blue: 'text-blue-600',
  indigo: 'text-indigo-600',
  sky: 'text-sky-600',
  violet: 'text-violet-600',
};

export default function StatsCounter() {
  return (
    <section className="py-20 bg-white relative overflow-hidden">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute inset-0 bg-gradient-to-r from-blue-50/30 via-white to-sky-50/30" />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-5">
          {stats.map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.1 }}
              className={`relative glass rounded-3xl p-6 sm:p-8 text-center overflow-hidden border border-white/80 card-hover premium-shadow bg-gradient-to-br ${bgMap[stat.color]}`}
            >
              {/* Decorative circle */}
              <div className={`absolute -top-6 -right-6 w-24 h-24 rounded-full ${bgMap[stat.color]} opacity-40`} />

              <Counter end={stat.end} suffix={stat.suffix} />
              <p className={`font-bold text-base inter mt-2 ${textMap[stat.color]}`}>{stat.label}</p>
              <p className="text-slate-400 text-xs inter mt-1">{stat.sub}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
