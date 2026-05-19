import { motion } from 'framer-motion';
import { Home, Building2, TreePine, TrendingUp, CreditCard, Shield, ArrowRight } from 'lucide-react';

const services = [
  {
    icon: Home,
    title: 'Residential Sales',
    desc: 'Premium apartments, luxury villas, penthouses and row houses across Nashik\'s finest locations.',
    color: 'blue',
    features: ['BHK from 1 to 5+', 'RERA Approved', 'Bank Loan Ready'],
  },
  {
    icon: Building2,
    title: 'Commercial Properties',
    desc: 'Office spaces, retail shops, showrooms, and IT park spaces for businesses and investors.',
    color: 'indigo',
    features: ['Ambad MIDC', 'Ready Possession', 'High ROI'],
  },
  {
    icon: TreePine,
    title: 'Farmhouses & Plots',
    desc: 'Scenic farmhouses and residential/agricultural plots in Nashik\'s premium countryside.',
    color: 'emerald',
    features: ['Igatpuri', 'Trimbakeshwar', 'Legal Clear'],
  },
  {
    icon: TrendingUp,
    title: 'Investment Advisory',
    desc: 'Expert property investment guidance for NRIs and domestic investors seeking high returns.',
    color: 'violet',
    features: ['NRI Friendly', 'High Growth', 'Portfolio Mgmt'],
  },
  {
    icon: CreditCard,
    title: 'Home Loan Assistance',
    desc: 'End-to-end loan facilitation with 15+ banking partners at the best interest rates.',
    color: 'sky',
    features: ['15+ Banks', 'Best Rates', 'Fast Approval'],
  },
  {
    icon: Shield,
    title: 'Legal & Documentation',
    desc: 'Complete legal due diligence, title verification, agreement drafting and registration support.',
    color: 'teal',
    features: ['Title Verify', 'Agreement', 'Registration'],
  },
];

const colorMap: Record<string, { icon: string; badge: string; border: string; text: string }> = {
  blue: { icon: 'bg-blue-50 text-blue-600', badge: 'bg-blue-50 text-blue-500', border: 'hover:border-blue-100', text: 'text-blue-600' },
  indigo: { icon: 'bg-indigo-50 text-indigo-600', badge: 'bg-indigo-50 text-indigo-500', border: 'hover:border-indigo-100', text: 'text-indigo-600' },
  emerald: { icon: 'bg-emerald-50 text-emerald-600', badge: 'bg-emerald-50 text-emerald-500', border: 'hover:border-emerald-100', text: 'text-emerald-600' },
  violet: { icon: 'bg-violet-50 text-violet-600', badge: 'bg-violet-50 text-violet-500', border: 'hover:border-violet-100', text: 'text-violet-600' },
  sky: { icon: 'bg-sky-50 text-sky-600', badge: 'bg-sky-50 text-sky-500', border: 'hover:border-sky-100', text: 'text-sky-600' },
  teal: { icon: 'bg-teal-50 text-teal-600', badge: 'bg-teal-50 text-teal-500', border: 'hover:border-teal-100', text: 'text-teal-600' },
};

export default function Services() {
  return (
    <section className="py-24 bg-white relative overflow-hidden">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] rounded-full bg-blue-50/50 blur-[150px]" />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-14">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass-blue border border-blue-100/60 mb-4"
          >
            <div className="w-1.5 h-1.5 rounded-full bg-blue-500 animate-pulse" />
            <span className="text-blue-600 text-xs font-semibold inter tracking-widest uppercase">What We Offer</span>
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-4xl sm:text-5xl font-bold text-slate-900 playfair mb-4"
          >
            Premium <span className="italic text-gradient">Services</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-slate-400 text-lg inter max-w-xl mx-auto"
          >
            Comprehensive real estate solutions tailored to your needs
          </motion.p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {services.map((service, i) => {
            const Icon = service.icon;
            const colors = colorMap[service.color];
            return (
              <motion.div
                key={service.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.08 }}
                whileHover={{ y: -6 }}
                className={`glass rounded-3xl p-6 border border-white/80 ${colors.border} card-hover cursor-pointer group premium-shadow transition-all duration-300`}
                onClick={() => document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' })}
              >
                <div className={`w-14 h-14 rounded-2xl ${colors.icon} flex items-center justify-center mb-5 group-hover:scale-110 transition-transform duration-300`}>
                  <Icon size={24} />
                </div>

                <h3 className="text-slate-900 font-bold text-xl playfair mb-2">{service.title}</h3>
                <p className="text-slate-500 text-sm inter leading-relaxed mb-5">{service.desc}</p>

                <div className="flex flex-wrap gap-2 mb-5">
                  {service.features.map((f) => (
                    <span key={f} className={`px-2.5 py-1 rounded-lg text-xs font-semibold inter ${colors.badge}`}>
                      {f}
                    </span>
                  ))}
                </div>

                <div className={`flex items-center gap-1.5 ${colors.text} text-sm font-semibold inter`}>
                  <span>Learn More</span>
                  <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
