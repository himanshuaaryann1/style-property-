import { useState } from 'react';
import { motion } from 'framer-motion';
import { Heart, MapPin, Maximize2, BedDouble, Bath, ArrowRight, Sparkles } from 'lucide-react';

const properties = [
  {
    id: 1,
    title: 'Luxury Villa',
    location: 'Gangapur Road, Nashik',
    price: '₹2.4 Cr',
    area: '3200 sq.ft',
    bhk: '4 BHK',
    baths: 4,
    tag: 'New Launch',
    tagColor: 'bg-blue-500',
    image: 'https://images.unsplash.com/photo-1613977257363-707ba9348227?w=700&q=80&auto=format&fit=crop',
    type: 'Villa',
    featured: true,
  },
  {
    id: 2,
    title: '2 BHK Premium Apartment',
    location: 'Dwarka, Nashik',
    price: '₹68 L',
    area: '1050 sq.ft',
    bhk: '2 BHK',
    baths: 2,
    tag: 'Hot Deal',
    tagColor: 'bg-orange-500',
    image: 'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=700&q=80&auto=format&fit=crop',
    type: 'Apartment',
    featured: false,
  },
  {
    id: 3,
    title: 'Commercial Office Space',
    location: 'Ambad MIDC, Nashik',
    price: '₹1.2 Cr',
    area: '2400 sq.ft',
    bhk: 'Commercial',
    baths: 3,
    tag: 'Ready Possession',
    tagColor: 'bg-green-500',
    image: 'https://images.unsplash.com/photo-1497366216548-37526070297c?w=700&q=80&auto=format&fit=crop',
    type: 'Commercial',
    featured: false,
  },
  {
    id: 4,
    title: 'Farmhouse Estate',
    location: 'Igatpuri, Nashik',
    price: '₹3.8 Cr',
    area: '5000 sq.ft',
    bhk: '5 BHK',
    baths: 5,
    tag: 'Exclusive',
    tagColor: 'bg-purple-500',
    image: 'https://images.unsplash.com/photo-1416331108676-a22ccb276e35?w=700&q=80&auto=format&fit=crop',
    type: 'Farmhouse',
    featured: true,
  },
  {
    id: 5,
    title: 'Sky Penthouse',
    location: 'College Road, Nashik',
    price: '₹4.5 Cr',
    area: '4200 sq.ft',
    bhk: '4 BHK',
    baths: 4,
    tag: 'Ultra Luxury',
    tagColor: 'bg-pink-500',
    image: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=700&q=80&auto=format&fit=crop',
    type: 'Penthouse',
    featured: true,
  },
  {
    id: 6,
    title: 'Residential Plot',
    location: 'Satpur, Nashik',
    price: '₹42 L',
    area: '1500 sq.ft',
    bhk: 'Plot',
    baths: 0,
    tag: 'Investment',
    tagColor: 'bg-teal-500',
    image: 'https://images.unsplash.com/photo-1500382017468-9049fed747ef?w=700&q=80&auto=format&fit=crop',
    type: 'Plot',
    featured: false,
  },
];

const filters = ['All', 'Villa', 'Apartment', 'Commercial', 'Farmhouse', 'Penthouse', 'Plot'];

function PropertyCard({ prop, index }: { prop: typeof properties[0]; index: number }) {
  const [wishlisted, setWishlisted] = useState(false);
  const [hovered, setHovered] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, delay: index * 0.08 }}
      onHoverStart={() => setHovered(true)}
      onHoverEnd={() => setHovered(false)}
      className="group relative glass rounded-3xl overflow-hidden card-hover cursor-pointer border border-white/80"
    >
      {/* Image */}
      <div className="relative overflow-hidden aspect-[4/3]">
        <motion.img
          src={prop.image}
          alt={prop.title}
          animate={{ scale: hovered ? 1.08 : 1 }}
          transition={{ duration: 0.6, ease: [0.25, 0.46, 0.45, 0.94] }}
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-900/30 via-transparent to-transparent" />

        {/* Tag */}
        <div className={`absolute top-4 left-4 ${prop.tagColor} text-white text-xs font-bold px-3 py-1 rounded-full inter shadow-lg`}>
          {prop.tag}
        </div>

        {/* Wishlist */}
        <motion.button
          whileTap={{ scale: 0.8 }}
          onClick={() => setWishlisted(!wishlisted)}
          className={`absolute top-4 right-4 w-9 h-9 rounded-full flex items-center justify-center transition-all duration-300 ${
            wishlisted ? 'bg-red-500 shadow-lg shadow-red-500/40' : 'glass hover:bg-white/90'
          }`}
        >
          <Heart
            size={15}
            className={wishlisted ? 'fill-white text-white' : 'text-slate-600 group-hover:text-red-400'}
          />
        </motion.button>

        {/* Featured Badge */}
        {prop.featured && (
          <div className="absolute bottom-4 left-4 flex items-center gap-1.5 glass px-3 py-1.5 rounded-full">
            <Sparkles size={11} className="text-amber-500 fill-amber-500" />
            <span className="text-slate-700 text-xs font-semibold inter">Featured</span>
          </div>
        )}
      </div>

      {/* Content */}
      <div className="p-5">
        <div className="flex items-start justify-between mb-2">
          <h3 className="text-slate-900 font-bold text-lg playfair leading-tight">{prop.title}</h3>
          <p className="text-blue-600 font-bold text-lg playfair flex-shrink-0 ml-2">{prop.price}</p>
        </div>

        <div className="flex items-center gap-1.5 mb-4">
          <MapPin size={13} className="text-blue-400 flex-shrink-0" />
          <span className="text-slate-400 text-sm inter truncate">{prop.location}</span>
        </div>

        <div className="flex items-center gap-4 py-3 border-t border-slate-100/80 mb-4">
          {prop.bhk !== 'Plot' && prop.bhk !== 'Commercial' && (
            <div className="flex items-center gap-1.5 text-slate-500">
              <BedDouble size={15} className="text-blue-400" />
              <span className="text-xs font-medium inter">{prop.bhk}</span>
            </div>
          )}
          {prop.baths > 0 && (
            <div className="flex items-center gap-1.5 text-slate-500">
              <Bath size={15} className="text-blue-400" />
              <span className="text-xs font-medium inter">{prop.baths} Baths</span>
            </div>
          )}
          <div className="flex items-center gap-1.5 text-slate-500">
            <Maximize2 size={14} className="text-blue-400" />
            <span className="text-xs font-medium inter">{prop.area}</span>
          </div>
        </div>

        {/* Buttons */}
        <div className="flex gap-2">
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.97 }}
            onClick={() => document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' })}
            className="flex-1 py-2.5 rounded-xl bg-gradient-to-r from-blue-600 to-blue-700 text-white text-sm font-semibold inter shadow-lg shadow-blue-500/20 hover:shadow-blue-500/40 transition-all duration-300 flex items-center justify-center gap-1.5"
          >
            Enquire Now
            <ArrowRight size={14} />
          </motion.button>
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.97 }}
            onClick={() => document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' })}
            className="px-4 py-2.5 rounded-xl border border-slate-200 text-slate-600 text-sm font-semibold inter hover:border-blue-200 hover:text-blue-600 hover:bg-blue-50/50 transition-all duration-300"
          >
            Site Visit
          </motion.button>
        </div>
      </div>
    </motion.div>
  );
}

export default function FeaturedProperties() {
  const [activeFilter, setActiveFilter] = useState('All');
  const filtered = activeFilter === 'All' ? properties : properties.filter((p) => p.type === activeFilter);

  return (
    <section id="properties" className="py-24 bg-white relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 right-0 w-[500px] h-[500px] rounded-full bg-blue-50/60 blur-[100px]" />
        <div className="absolute bottom-0 left-0 w-[400px] h-[400px] rounded-full bg-sky-50/50 blur-[80px]" />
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
            <div className="w-1.5 h-1.5 rounded-full bg-blue-500 animate-pulse" />
            <span className="text-blue-600 text-xs font-semibold inter tracking-widest uppercase">Premium Listings</span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-4xl sm:text-5xl font-bold text-slate-900 playfair mb-4"
          >
            Featured <span className="italic text-gradient">Properties</span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-slate-400 text-lg inter max-w-xl mx-auto"
          >
            Handpicked luxury properties in Nashik's most sought-after locations
          </motion.p>
        </div>

        {/* Filters */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
          className="flex items-center justify-center gap-2 mb-12 flex-wrap"
        >
          {filters.map((f) => (
            <motion.button
              key={f}
              whileTap={{ scale: 0.95 }}
              onClick={() => setActiveFilter(f)}
              className={`px-5 py-2 rounded-full text-sm font-semibold inter transition-all duration-300 ${
                activeFilter === f
                  ? 'bg-blue-600 text-white shadow-lg shadow-blue-500/30'
                  : 'glass border border-slate-100/80 text-slate-500 hover:text-blue-600 hover:border-blue-100'
              }`}
            >
              {f}
            </motion.button>
          ))}
        </motion.div>

        {/* Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((prop, i) => (
            <PropertyCard key={prop.id} prop={prop} index={i} />
          ))}
        </div>

        {/* View All */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mt-14"
        >
          <motion.button
            whileHover={{ scale: 1.03, y: -2 }}
            whileTap={{ scale: 0.97 }}
            onClick={() => document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' })}
            className="inline-flex items-center gap-2 px-8 py-4 rounded-2xl border-2 border-blue-100 text-blue-600 font-semibold text-sm inter hover:bg-blue-600 hover:text-white hover:border-blue-600 hover:shadow-xl hover:shadow-blue-500/25 transition-all duration-300"
          >
            View All Properties
            <ArrowRight size={16} />
          </motion.button>
        </motion.div>
      </div>
    </section>
  );
}
