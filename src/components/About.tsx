import { motion } from 'framer-motion';
import { Shield, Award, Users, TrendingUp, CheckCircle2, Star } from 'lucide-react';

const achievements = [
  { icon: Shield, title: 'RERA Certified', desc: 'All projects RERA registered', color: 'blue' },
  { icon: Award, title: 'Award Winning', desc: 'Best Real Estate Brand 2024', color: 'amber' },
  { icon: Users, title: 'Expert Team', desc: '50+ property consultants', color: 'green' },
  { icon: TrendingUp, title: 'Market Leaders', desc: 'Top brand in Nashik', color: 'purple' },
];

const features = [
  'Transparent dealings with zero hidden costs',
  'End-to-end legal documentation support',
  'Home loan assistance with leading banks',
  'Post-sale customer relationship management',
  'Virtual property tours available',
  'Dedicated property management services',
];

export default function About() {
  return (
    <section id="about" className="py-24 bg-luxury relative overflow-hidden">
      {/* Ambient */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-20 left-0 w-[400px] h-[400px] rounded-full bg-blue-100/40 blur-[100px]" />
        <div className="absolute bottom-20 right-0 w-[500px] h-[500px] rounded-full bg-sky-100/40 blur-[100px]" />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left - Image Collage */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            {/* Main Image */}
            <div className="relative rounded-3xl overflow-hidden shadow-[0_30px_80px_rgba(0,0,0,0.12)] aspect-[4/5]">
              <img
                src="https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=700&q=80&auto=format&fit=crop"
                alt="Premium Luxury Interior"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-900/30 to-transparent" />
            </div>

            {/* Floating Small Image */}
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.4 }}
              className="absolute -bottom-6 -right-6 w-48 h-36 rounded-2xl overflow-hidden shadow-2xl border-4 border-white floating"
            >
              <img
                src="https://images.unsplash.com/photo-1580587771525-78b9dba3b914?w=400&q=80&auto=format&fit=crop"
                alt="Luxury Villa"
                className="w-full h-full object-cover"
              />
            </motion.div>

            {/* Stats Card */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.5 }}
              className="absolute -top-6 -right-6 glass rounded-2xl p-5 shadow-xl border border-white/90 floating-slow"
            >
              <div className="flex items-center gap-3 mb-3">
                <div className="w-10 h-10 rounded-xl bg-blue-600 flex items-center justify-center">
                  <Star size={16} className="text-white fill-white" />
                </div>
                <div>
                  <p className="text-2xl font-bold text-slate-900 playfair">15+</p>
                  <p className="text-slate-400 text-xs inter">Years of Excellence</p>
                </div>
              </div>
              <div className="flex gap-1">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} size={12} className="fill-amber-400 text-amber-400" />
                ))}
              </div>
            </motion.div>

            {/* Gradient Shape */}
            <div className="absolute -z-10 top-10 left-10 w-64 h-64 rounded-full bg-blue-200/30 blur-3xl" />
          </motion.div>

          {/* Right - Content */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            {/* Badge */}
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass-blue border border-blue-100/60 mb-6">
              <div className="w-1.5 h-1.5 rounded-full bg-blue-500 animate-pulse" />
              <span className="text-blue-600 text-xs font-semibold inter tracking-widest uppercase">About Bhagwati Estate</span>
            </div>

            <h2 className="text-4xl sm:text-5xl font-bold text-slate-900 playfair leading-tight mb-6">
              Building Dreams,{' '}
              <span className="italic text-gradient">One Property</span>{' '}
              at a Time
            </h2>

            <p className="text-slate-500 text-lg inter leading-relaxed mb-6">
              Bhagwati Estate is Nashik's premier luxury real estate brand, dedicated to helping families and investors find their perfect property. With over 15 years of market expertise, we bring transparency, trust, and excellence to every transaction.
            </p>

            <p className="text-slate-400 text-base inter leading-relaxed mb-8">
              From premium apartments in the city's most sought-after neighborhoods to sprawling farmhouses and commercial spaces, our portfolio reflects the finest real estate Nashik has to offer.
            </p>

            {/* Features List */}
            <div className="grid sm:grid-cols-2 gap-3 mb-10">
              {features.map((feature, i) => (
                <motion.div
                  key={feature}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.06 }}
                  className="flex items-start gap-2.5"
                >
                  <CheckCircle2 size={16} className="text-blue-500 flex-shrink-0 mt-0.5" />
                  <span className="text-slate-600 text-sm inter">{feature}</span>
                </motion.div>
              ))}
            </div>

            {/* Achievement Cards */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              {achievements.map((item, i) => {
                const Icon = item.icon;
                const colorMap: Record<string, string> = {
                  blue: 'bg-blue-50 text-blue-600',
                  amber: 'bg-amber-50 text-amber-600',
                  green: 'bg-green-50 text-green-600',
                  purple: 'bg-purple-50 text-purple-600',
                };
                return (
                  <motion.div
                    key={item.title}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.1 + i * 0.08 }}
                    className="glass rounded-2xl p-4 text-center border border-white/90 card-hover premium-shadow"
                  >
                    <div className={`w-10 h-10 rounded-xl ${colorMap[item.color]} flex items-center justify-center mx-auto mb-2`}>
                      <Icon size={18} />
                    </div>
                    <p className="text-slate-800 font-bold text-xs playfair leading-tight">{item.title}</p>
                    <p className="text-slate-400 text-[10px] inter mt-0.5 leading-tight">{item.desc}</p>
                  </motion.div>
                );
              })}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
