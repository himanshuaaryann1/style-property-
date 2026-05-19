import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Star, Quote, ChevronLeft, ChevronRight, MessageSquare } from 'lucide-react';

const testimonials = [
  {
    id: 1,
    name: 'Rajesh Kulkarni',
    role: 'IT Professional, Pune',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&q=80&auto=format&fit=crop&crop=face',
    review: 'Bhagwati Estate made our dream home a reality. The team was exceptionally professional, transparent and guided us through every step of buying our 3BHK in Dwarka. Truly a premium experience!',
    rating: 5,
    property: '3 BHK Apartment, Dwarka',
    date: 'March 2024',
  },
  {
    id: 2,
    name: 'Priya Sharma',
    role: 'Business Owner, Nashik',
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&q=80&auto=format&fit=crop&crop=face',
    review: 'Absolutely fantastic service! From the first site visit to getting the keys, Bhagwati Estate handled everything seamlessly. Their knowledge of the Nashik real estate market is unmatched. Highly recommended!',
    rating: 5,
    property: 'Luxury Villa, Gangapur Road',
    date: 'January 2024',
  },
  {
    id: 3,
    name: 'Amit Desai',
    role: 'NRI Investor, Dubai',
    avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&q=80&auto=format&fit=crop&crop=face',
    review: 'As an NRI, I was skeptical about investing remotely, but Bhagwati Estate gave me complete confidence. Their virtual tours, legal transparency, and prompt communication made the entire process stress-free.',
    rating: 5,
    property: 'Commercial Space, Ambad',
    date: 'November 2023',
  },
  {
    id: 4,
    name: 'Sneha Patil',
    role: 'Doctor, Nashik',
    avatar: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?w=100&q=80&auto=format&fit=crop&crop=face',
    review: 'I found my perfect farmhouse through Bhagwati Estate. The team understood my requirements perfectly and showed only the most relevant properties. The loan assistance they provided saved me a lot of time!',
    rating: 5,
    property: 'Farmhouse, Igatpuri',
    date: 'September 2023',
  },
  {
    id: 5,
    name: 'Vikram Mehta',
    role: 'Entrepreneur, Mumbai',
    avatar: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=100&q=80&auto=format&fit=crop&crop=face',
    review: 'Premium service matching the premium properties they offer. Bought a penthouse and I couldn\'t be happier. The glassmorphism of their brand matches the elegance of the property itself. Truly world-class!',
    rating: 5,
    property: 'Sky Penthouse, College Road',
    date: 'July 2023',
  },
  {
    id: 6,
    name: 'Kavita Joshi',
    role: 'Teacher, Nashik',
    avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&q=80&auto=format&fit=crop&crop=face',
    review: 'We were first-time homebuyers and Bhagwati Estate made the experience wonderful. They explained every step patiently and helped us get the best deal within our budget. Forever grateful!',
    rating: 5,
    property: '2 BHK Apartment, Satpur',
    date: 'May 2023',
  },
];

export default function Testimonials() {
  const [current, setCurrent] = useState(0);
  const [direction, setDirection] = useState(1);

  const paginate = (newDir: number) => {
    setDirection(newDir);
    setCurrent((prev) => (prev + newDir + testimonials.length) % testimonials.length);
  };

  const visibleCount = 3;
  const visible = Array.from({ length: visibleCount }, (_, i) =>
    testimonials[(current + i) % testimonials.length]
  );

  return (
    <section id="testimonials" className="py-24 bg-luxury relative overflow-hidden">
      {/* Ambient */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-20 right-0 w-[500px] h-[500px] rounded-full bg-blue-100/30 blur-[120px]" />
        <div className="absolute bottom-0 left-0 w-[400px] h-[400px] rounded-full bg-sky-100/30 blur-[100px]" />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-14">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass-blue border border-blue-100/60 mb-4"
          >
            <MessageSquare size={12} className="text-blue-600" />
            <span className="text-blue-600 text-xs font-semibold inter tracking-widest uppercase">Client Stories</span>
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-4xl sm:text-5xl font-bold text-slate-900 playfair mb-4"
          >
            What Our Clients{' '}
            <span className="italic text-gradient">Say About Us</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-slate-400 text-lg inter"
          >
            Real stories from satisfied homeowners and investors
          </motion.p>

          {/* Overall Rating */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
            className="inline-flex items-center gap-3 mt-6 glass rounded-2xl px-6 py-3 border border-white/80"
          >
            <div className="flex gap-1">
              {[...Array(5)].map((_, i) => (
                <Star key={i} size={16} className="fill-amber-400 text-amber-400" />
              ))}
            </div>
            <span className="text-slate-700 font-bold text-sm inter">4.9/5 from 1200+ clients</span>
          </motion.div>
        </div>

        {/* Cards Grid */}
        <div className="grid md:grid-cols-3 gap-5 mb-10">
          <AnimatePresence mode="wait" custom={direction}>
            {visible.map((testimonial, i) => (
              <motion.div
                key={testimonial.id}
                initial={{ opacity: 0, y: 30, scale: 0.95 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -30, scale: 0.95 }}
                transition={{ duration: 0.4, delay: i * 0.08 }}
                className="glass rounded-3xl p-6 border border-white/80 card-hover premium-shadow"
              >
                {/* Quote Icon */}
                <div className="w-10 h-10 rounded-2xl bg-blue-50 flex items-center justify-center mb-4">
                  <Quote size={18} className="text-blue-500 fill-blue-100" />
                </div>

                {/* Stars */}
                <div className="flex gap-1 mb-4">
                  {[...Array(testimonial.rating)].map((_, j) => (
                    <Star key={j} size={14} className="fill-amber-400 text-amber-400" />
                  ))}
                </div>

                {/* Review */}
                <p className="text-slate-600 text-sm inter leading-relaxed mb-6 italic">
                  "{testimonial.review}"
                </p>

                {/* Property */}
                <div className="px-3 py-2 rounded-xl bg-blue-50/60 mb-5">
                  <p className="text-blue-600 text-xs font-semibold inter">{testimonial.property}</p>
                  <p className="text-slate-400 text-[10px] inter mt-0.5">{testimonial.date}</p>
                </div>

                {/* Client */}
                <div className="flex items-center gap-3">
                  <div className="relative">
                    <img
                      src={testimonial.avatar}
                      alt={testimonial.name}
                      className="w-11 h-11 rounded-full object-cover border-2 border-white shadow-md"
                    />
                    <div className="absolute -bottom-0.5 -right-0.5 w-4 h-4 rounded-full bg-green-400 border-2 border-white" />
                  </div>
                  <div>
                    <p className="text-slate-900 font-bold text-sm playfair">{testimonial.name}</p>
                    <p className="text-slate-400 text-xs inter">{testimonial.role}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        {/* Navigation */}
        <div className="flex items-center justify-center gap-4">
          <motion.button
            whileHover={{ scale: 1.08 }}
            whileTap={{ scale: 0.92 }}
            onClick={() => paginate(-1)}
            className="w-12 h-12 rounded-full glass border border-slate-100/80 flex items-center justify-center text-slate-600 hover:text-blue-600 hover:border-blue-100 hover:bg-blue-50/50 transition-all duration-300"
          >
            <ChevronLeft size={20} />
          </motion.button>

          <div className="flex gap-2">
            {testimonials.map((_, i) => (
              <button
                key={i}
                onClick={() => { setDirection(i > current ? 1 : -1); setCurrent(i); }}
                className={`transition-all duration-300 rounded-full ${
                  i === current ? 'w-8 h-2.5 bg-blue-600' : 'w-2.5 h-2.5 bg-slate-200 hover:bg-blue-200'
                }`}
              />
            ))}
          </div>

          <motion.button
            whileHover={{ scale: 1.08 }}
            whileTap={{ scale: 0.92 }}
            onClick={() => paginate(1)}
            className="w-12 h-12 rounded-full glass border border-slate-100/80 flex items-center justify-center text-slate-600 hover:text-blue-600 hover:border-blue-100 hover:bg-blue-50/50 transition-all duration-300"
          >
            <ChevronRight size={20} />
          </motion.button>
        </div>
      </div>
    </section>
  );
}
