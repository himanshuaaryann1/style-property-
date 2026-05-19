import { motion } from 'framer-motion';
import { Search, Calendar, FileText, CreditCard, PenLine, Key } from 'lucide-react';

const steps = [
  {
    icon: Search,
    step: '01',
    title: 'Search Property',
    desc: 'Browse our curated portfolio of premium properties across Nashik. Filter by location, budget, type, and more.',
    color: 'blue',
    duration: 'Day 1',
  },
  {
    icon: Calendar,
    step: '02',
    title: 'Schedule Site Visit',
    desc: 'Our expert consultants will arrange a personalized site visit at your convenience, including virtual tours.',
    color: 'indigo',
    duration: '2–3 Days',
  },
  {
    icon: FileText,
    step: '03',
    title: 'Documentation',
    desc: 'Our legal team handles all paperwork, due diligence, title verification, and agreement preparation.',
    color: 'violet',
    duration: '1–2 Weeks',
  },
  {
    icon: CreditCard,
    step: '04',
    title: 'Loan Approval',
    desc: 'We assist with home loan applications across leading banks and NBFCs for fast approval at best rates.',
    color: 'sky',
    duration: '2–3 Weeks',
  },
  {
    icon: PenLine,
    step: '05',
    title: 'Registration',
    desc: 'Complete the property registration with government authorities. We guide you through the entire process.',
    color: 'cyan',
    duration: '1 Week',
  },
  {
    icon: Key,
    step: '06',
    title: 'Get Keys',
    desc: 'Welcome home! Receive the keys to your dream property and begin the next chapter of your life.',
    color: 'teal',
    duration: 'Possession Day',
  },
];

const colorMap: Record<string, { bg: string; text: string; border: string; glow: string }> = {
  blue: { bg: 'bg-blue-600', text: 'text-blue-600', border: 'border-blue-100', glow: 'shadow-blue-500/25' },
  indigo: { bg: 'bg-indigo-600', text: 'text-indigo-600', border: 'border-indigo-100', glow: 'shadow-indigo-500/25' },
  violet: { bg: 'bg-violet-600', text: 'text-violet-600', border: 'border-violet-100', glow: 'shadow-violet-500/25' },
  sky: { bg: 'bg-sky-600', text: 'text-sky-600', border: 'border-sky-100', glow: 'shadow-sky-500/25' },
  cyan: { bg: 'bg-cyan-600', text: 'text-cyan-600', border: 'border-cyan-100', glow: 'shadow-cyan-500/25' },
  teal: { bg: 'bg-teal-600', text: 'text-teal-600', border: 'border-teal-100', glow: 'shadow-teal-500/25' },
};

export default function Timeline() {
  return (
    <section className="py-24 bg-luxury relative overflow-hidden">
      {/* Ambient */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 right-0 w-[500px] h-[500px] rounded-full bg-blue-100/30 blur-[120px]" />
        <div className="absolute bottom-0 left-0 w-[400px] h-[400px] rounded-full bg-sky-100/30 blur-[100px]" />
      </div>

      <div className="relative max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass-blue border border-blue-100/60 mb-4"
          >
            <Key size={12} className="text-blue-600" />
            <span className="text-blue-600 text-xs font-semibold inter tracking-widest uppercase">Buying Process</span>
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-4xl sm:text-5xl font-bold text-slate-900 playfair mb-4"
          >
            Your Journey to{' '}
            <span className="italic text-gradient">Home Ownership</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-slate-400 text-lg inter"
          >
            A seamless, transparent, and guided property buying experience
          </motion.p>
        </div>

        {/* Timeline */}
        <div className="relative">
          {/* Center Line */}
          <div className="absolute left-1/2 -translate-x-1/2 top-0 bottom-0 w-px hidden md:block">
            <motion.div
              initial={{ scaleY: 0 }}
              whileInView={{ scaleY: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 1.5, ease: 'easeInOut' }}
              className="h-full w-full origin-top"
              style={{
                background: 'linear-gradient(to bottom, #3b82f6, #60a5fa, #93c5fd, #bfdbfe, #dbeafe)',
              }}
            />
          </div>

          <div className="space-y-8">
            {steps.map((step, i) => {
              const Icon = step.icon;
              const colors = colorMap[step.color];
              const isLeft = i % 2 === 0;

              return (
                <motion.div
                  key={step.step}
                  initial={{ opacity: 0, x: isLeft ? -40 : 40 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: i * 0.08 }}
                  className={`relative flex items-center gap-6 md:gap-0 ${
                    isLeft ? 'md:flex-row' : 'md:flex-row-reverse'
                  }`}
                >
                  {/* Card */}
                  <div className={`flex-1 ${isLeft ? 'md:pr-12' : 'md:pl-12'}`}>
                    <motion.div
                      whileHover={{ y: -4, scale: 1.01 }}
                      className={`glass rounded-3xl p-6 border ${colors.border} shadow-xl ${colors.glow} card-hover`}
                    >
                      <div className="flex items-start gap-4">
                        <div className={`w-12 h-12 rounded-2xl ${colors.bg} flex items-center justify-center flex-shrink-0 shadow-lg ${colors.glow}`}>
                          <Icon size={20} className="text-white" />
                        </div>
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center justify-between gap-2 mb-1">
                            <h3 className="text-slate-900 font-bold text-lg playfair">{step.title}</h3>
                            <span className={`text-xs font-semibold inter px-2.5 py-1 rounded-full bg-slate-50 ${colors.text} flex-shrink-0`}>
                              {step.duration}
                            </span>
                          </div>
                          <p className="text-slate-500 text-sm inter leading-relaxed">{step.desc}</p>
                        </div>
                      </div>
                    </motion.div>
                  </div>

                  {/* Center Node */}
                  <div className="hidden md:flex absolute left-1/2 -translate-x-1/2 z-10 flex-col items-center">
                    <motion.div
                      initial={{ scale: 0 }}
                      whileInView={{ scale: 1 }}
                      viewport={{ once: true }}
                      transition={{ delay: 0.2 + i * 0.08, type: 'spring', stiffness: 200 }}
                      className={`w-12 h-12 rounded-full ${colors.bg} border-4 border-white shadow-xl ${colors.glow} flex items-center justify-center`}
                    >
                      <span className="text-white font-bold text-xs inter">{step.step}</span>
                    </motion.div>
                  </div>

                  {/* Empty side */}
                  <div className="hidden md:block flex-1" />
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
