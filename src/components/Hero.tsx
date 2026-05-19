import { motion } from 'framer-motion';
import { ArrowRight, Play, ChevronDown, MapPin, Star, TrendingUp, Home, Building2, Shield } from 'lucide-react';

const stats = [
  { icon: Home, label: 'Properties Sold', value: '500+' },
  { icon: TrendingUp, label: 'Happy Clients', value: '1200+' },
  { icon: Building2, label: 'Projects', value: '50+' },
  { icon: Shield, label: 'RERA Approved', value: '100%' },
];

const floatingCards = [
  {
    icon: '🏡',
    title: 'Luxury Villa',
    location: 'Gangapur Road, Nashik',
    price: '₹1.8 Cr',
    tag: 'New Launch',
  },
  {
    icon: '🏢',
    title: 'Premium 3BHK',
    location: 'Dwarka, Nashik',
    price: '₹85 L',
    tag: 'Hot Deal',
  },
];

export default function Hero() {
  const scrollToProperties = () => {
    document.querySelector('#properties')?.scrollIntoView({ behavior: 'smooth' });
  };
  const scrollToContact = () => {
    document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="home" className="relative min-h-screen overflow-hidden bg-hero pt-24">
      {/* Ambient Glow Backgrounds */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute -top-40 -right-40 w-[700px] h-[700px] rounded-full bg-blue-100/60 blur-[120px]" />
        <div className="absolute top-1/2 -left-40 w-[500px] h-[500px] rounded-full bg-blue-200/40 blur-[100px]" />
        <div className="absolute bottom-0 right-1/3 w-[400px] h-[400px] rounded-full bg-sky-100/50 blur-[80px]" />
        {/* Subtle Grid Pattern */}
        <div
          className="absolute inset-0 opacity-[0.025]"
          style={{
            backgroundImage: `linear-gradient(rgba(59,130,246,1) 1px, transparent 1px), linear-gradient(90deg, rgba(59,130,246,1) 1px, transparent 1px)`,
            backgroundSize: '60px 60px',
          }}
        />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 pb-20">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-8 items-center min-h-[85vh]">
          {/* LEFT CONTENT */}
          <div className="flex flex-col justify-center">
            {/* Badge */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="inline-flex items-center gap-2.5 px-4 py-2 rounded-full glass border border-blue-100/80 w-fit mb-8"
            >
              <div className="flex gap-0.5">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} size={10} className="fill-amber-400 text-amber-400" />
                ))}
              </div>
              <span className="text-slate-600 text-xs font-semibold inter tracking-wide">Nashik's #1 Luxury Real Estate</span>
              <div className="w-1.5 h-1.5 rounded-full bg-green-400 animate-pulse" />
            </motion.div>

            {/* Heading */}
            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.1 }}
              className="text-5xl sm:text-6xl lg:text-7xl font-bold leading-[1.08] tracking-tight text-slate-900 mb-6"
            >
              Find Your{' '}
              <span className="italic text-gradient playfair">Dream</span>
              <br />
              Property in
              <br />
              <span className="text-gradient">Nashik</span>
            </motion.h1>

            {/* Subheading */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.2 }}
              className="text-slate-500 text-lg leading-relaxed mb-10 max-w-lg inter font-light"
            >
              Premium homes, luxury villas, commercial spaces & plots crafted for modern living. Discover Nashik's finest properties with Bhagwati Estate.
            </motion.p>

            {/* CTA Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.3 }}
              className="flex flex-wrap gap-3 mb-14"
            >
              <motion.button
                whileHover={{ scale: 1.04, y: -2 }}
                whileTap={{ scale: 0.97 }}
                onClick={scrollToProperties}
                className="flex items-center gap-2.5 px-7 py-3.5 rounded-2xl bg-gradient-to-r from-blue-600 to-blue-700 text-white font-semibold text-sm shadow-xl shadow-blue-500/30 hover:shadow-blue-500/50 transition-all duration-300 inter glow-blue-hover"
              >
                Explore Properties
                <ArrowRight size={16} />
              </motion.button>

              <motion.button
                whileHover={{ scale: 1.04, y: -2 }}
                whileTap={{ scale: 0.97 }}
                onClick={scrollToContact}
                className="flex items-center gap-2.5 px-7 py-3.5 rounded-2xl glass border border-blue-100 text-blue-700 font-semibold text-sm hover:bg-blue-50/80 transition-all duration-300 inter"
              >
                <Play size={14} className="fill-blue-600 text-blue-600" />
                Book Site Visit
              </motion.button>

              <motion.a
                href="tel:+919096705566"
                whileHover={{ scale: 1.04, y: -2 }}
                whileTap={{ scale: 0.97 }}
                className="flex items-center gap-2 px-7 py-3.5 rounded-2xl border border-slate-200/80 text-slate-600 font-semibold text-sm hover:border-blue-200 hover:text-blue-600 transition-all duration-300 inter bg-white/60 backdrop-blur-sm"
              >
                Contact Us
              </motion.a>
            </motion.div>

            {/* Stats */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.4 }}
              className="grid grid-cols-4 gap-4"
            >
              {stats.map((stat, i) => (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.5 + i * 0.08 }}
                  className="text-center"
                >
                  <p className="text-2xl font-bold text-slate-900 playfair">{stat.value}</p>
                  <p className="text-slate-400 text-xs inter leading-tight mt-0.5">{stat.label}</p>
                </motion.div>
              ))}
            </motion.div>
          </div>

          {/* RIGHT CONTENT - Hero Image */}
          <div className="relative flex justify-center items-center">
            {/* Main Image */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9, x: 40 }}
              animate={{ opacity: 1, scale: 1, x: 0 }}
              transition={{ duration: 1, delay: 0.2, ease: [0.25, 0.46, 0.45, 0.94] }}
              className="relative w-full max-w-xl"
            >
              <div className="relative rounded-3xl overflow-hidden shadow-[0_40px_100px_rgba(0,0,0,0.15),0_0_0_1px_rgba(255,255,255,0.5)] aspect-[4/5] lg:aspect-[5/6]">
                <img
                  src="https://images.unsplash.com/photo-1613977257363-707ba9348227?w=900&q=85&auto=format&fit=crop"
                  alt="Luxury Property Nashik"
                  className="w-full h-full object-cover"
                />
                {/* Overlay gradient */}
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900/50 via-transparent to-transparent" />

                {/* Bottom card overlay */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.8 }}
                  className="absolute bottom-5 left-5 right-5 glass rounded-2xl p-4"
                >
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-slate-900 font-bold text-base playfair">Signature Villas</p>
                      <div className="flex items-center gap-1.5 mt-1">
                        <MapPin size={12} className="text-blue-500" />
                        <span className="text-slate-500 text-xs inter">Gangapur Road, Nashik</span>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="text-blue-600 font-bold text-lg playfair">₹2.4 Cr</p>
                      <p className="text-slate-400 text-xs inter">onwards</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2 mt-3">
                    <span className="px-2.5 py-1 rounded-lg bg-green-50 text-green-600 text-xs font-semibold inter">RERA Approved</span>
                    <span className="px-2.5 py-1 rounded-lg bg-blue-50 text-blue-600 text-xs font-semibold inter">4 BHK</span>
                    <span className="px-2.5 py-1 rounded-lg bg-purple-50 text-purple-600 text-xs font-semibold inter">3200 sq.ft</span>
                  </div>
                </motion.div>
              </div>

              {/* Floating accent blobs behind image */}
              <div className="absolute -z-10 -top-6 -right-6 w-72 h-72 rounded-full bg-blue-200/30 blur-3xl" />
              <div className="absolute -z-10 -bottom-6 -left-6 w-48 h-48 rounded-full bg-sky-200/40 blur-2xl" />
            </motion.div>

            {/* Floating Mini Cards */}
            {floatingCards.map((card, i) => (
              <motion.div
                key={card.title}
                initial={{ opacity: 0, x: i === 0 ? -40 : 40, y: i === 0 ? -20 : 20 }}
                animate={{ opacity: 1, x: 0, y: 0 }}
                transition={{ delay: 0.9 + i * 0.15 }}
                className={`absolute glass rounded-2xl p-3.5 w-52 shadow-xl shadow-slate-200/50 floating ${
                  i === 0 ? '-left-4 lg:-left-14 top-16 floating' : '-right-2 lg:-right-10 bottom-24 floating-slow'
                }`}
                style={{ animationDelay: `${i * 2}s` }}
              >
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-blue-50 to-blue-100 flex items-center justify-center text-lg">
                    {card.icon}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-slate-800 font-semibold text-xs playfair truncate">{card.title}</p>
                    <p className="text-slate-400 text-[10px] inter truncate">{card.location}</p>
                  </div>
                </div>
                <div className="flex items-center justify-between mt-2.5">
                  <span className="text-blue-600 font-bold text-sm playfair">{card.price}</span>
                  <span className="px-2 py-0.5 rounded-full bg-blue-50 text-blue-600 text-[10px] font-semibold inter">{card.tag}</span>
                </div>
              </motion.div>
            ))}

            {/* Rating Floating Badge */}
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 1.1 }}
              className="absolute top-6 right-0 lg:-right-6 glass rounded-2xl p-3 shadow-xl floating-fast"
              style={{ animationDelay: '1s' }}
            >
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-full bg-gradient-to-br from-amber-400 to-orange-400 flex items-center justify-center">
                  <Star size={14} className="fill-white text-white" />
                </div>
                <div>
                  <p className="text-slate-900 font-bold text-sm inter">4.9 / 5</p>
                  <p className="text-slate-400 text-[10px] inter">Client Rating</p>
                </div>
              </div>
            </motion.div>
          </div>
        </div>

        {/* Scroll Indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5 }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
        >
          <span className="text-slate-400 text-xs inter tracking-widest uppercase">Scroll to explore</span>
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
          >
            <ChevronDown className="text-blue-400" size={20} />
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
