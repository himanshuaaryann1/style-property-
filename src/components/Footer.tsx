import { useState } from 'react';
import { motion } from 'framer-motion';
import { Phone, Mail, MapPin, ArrowRight, Send } from 'lucide-react';

// Social icons as inline SVG components
const InstagramIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4">
    <rect x="2" y="2" width="20" height="20" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/>
  </svg>
);
const FacebookIcon = () => (
  <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4">
    <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/>
  </svg>
);
const TwitterIcon = () => (
  <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4">
    <path d="M23 3a10.9 10.9 0 0 1-3.14 1.53 4.48 4.48 0 0 0-7.86 3v1A10.66 10.66 0 0 1 3 4s-4 9 5 13a11.64 11.64 0 0 1-7 2c9 5 20 0 20-11.5a4.5 4.5 0 0 0-.08-.83A7.72 7.72 0 0 0 23 3z"/>
  </svg>
);
const YoutubeIcon = () => (
  <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4">
    <path d="M22.54 6.42a2.78 2.78 0 0 0-1.95-1.96C18.88 4 12 4 12 4s-6.88 0-8.59.46a2.78 2.78 0 0 0-1.95 1.96A29 29 0 0 0 1 12a29 29 0 0 0 .46 5.58A2.78 2.78 0 0 0 3.41 19.6C5.12 20 12 20 12 20s6.88 0 8.59-.46a2.78 2.78 0 0 0 1.95-1.95A29 29 0 0 0 23 12a29 29 0 0 0-.46-5.58z"/><polygon points="9.75 15.02 15.5 12 9.75 8.98 9.75 15.02" fill="white"/>
  </svg>
);
const LinkedinIcon = () => (
  <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4">
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6zM2 9h4v12H2z"/><circle cx="4" cy="4" r="2"/>
  </svg>
);

const quickLinks = [
  { label: 'Home', href: '#home' },
  { label: 'Properties', href: '#properties' },
  { label: 'About Us', href: '#about' },
  { label: 'Gallery', href: '#gallery' },
  { label: 'Testimonials', href: '#testimonials' },
  { label: 'Contact', href: '#contact' },
];

const propertyTypes = [
  'Luxury Villas',
  '2 & 3 BHK Apartments',
  'Penthouse',
  'Farmhouses',
  'Commercial Spaces',
  'Residential Plots',
];

const socialLinks = [
  { icon: InstagramIcon, href: '#', label: 'Instagram', color: 'hover:text-pink-500' },
  { icon: FacebookIcon, href: '#', label: 'Facebook', color: 'hover:text-blue-500' },
  { icon: TwitterIcon, href: '#', label: 'Twitter', color: 'hover:text-sky-400' },
  { icon: YoutubeIcon, href: '#', label: 'YouTube', color: 'hover:text-red-500' },
  { icon: LinkedinIcon, href: '#', label: 'LinkedIn', color: 'hover:text-blue-600' },
];

export default function Footer() {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleNav = (href: string) => {
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <footer className="relative bg-slate-900 overflow-hidden pt-20 pb-6">
      {/* Ambient */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 left-0 w-[600px] h-[600px] rounded-full bg-blue-900/20 blur-[150px]" />
        <div className="absolute bottom-0 right-0 w-[400px] h-[400px] rounded-full bg-blue-800/15 blur-[120px]" />
        <div
          className="absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage: `linear-gradient(rgba(255,255,255,1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,1) 1px, transparent 1px)`,
            backgroundSize: '50px 50px',
          }}
        />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Top Section */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">
          {/* Brand */}
          <div className="lg:col-span-1">
            <div className="flex items-center gap-3 mb-5">
                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-blue-500 to-blue-700 flex items-center justify-center shadow-lg shadow-blue-500/30">
                <span className="text-white font-bold text-base playfair">S</span>
              </div>
              <div>
                <p className="text-white font-bold text-lg playfair leading-none">Bhagwati Estate</p>
                <p className="text-blue-400 text-[10px] font-semibold tracking-[0.15em] uppercase inter leading-none mt-0.5">REAL ESTATE</p>
              </div>
            </div>
            <p className="text-slate-400 text-sm inter leading-relaxed mb-6">
              Premium real estate solutions in Nashik. Dedicated to finding your perfect property since establishment.
            </p>

            {/* Social Links */}
            <div className="flex gap-2">
              {socialLinks.map((social) => {
                const Icon = social.icon;
                return (
                  <motion.a
                    key={social.label}
                    href={social.href}
                    whileHover={{ scale: 1.1, y: -2 }}
                    whileTap={{ scale: 0.9 }}
                    aria-label={social.label}
                    className={`w-9 h-9 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-slate-400 ${social.color} hover:border-white/20 hover:bg-white/10 transition-all duration-200`}
                  >
                    <Icon />
                  </motion.a>
                );
              })}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-white font-bold text-sm inter uppercase tracking-widest mb-5">Quick Links</h4>
            <ul className="space-y-2.5">
              {quickLinks.map((link) => (
                <li key={link.label}>
                  <button
                    onClick={() => handleNav(link.href)}
                    className="text-slate-400 text-sm inter hover:text-white hover:translate-x-1 transition-all duration-200 flex items-center gap-2 group"
                  >
                    <ArrowRight size={12} className="opacity-0 group-hover:opacity-100 transition-opacity text-blue-400 -translate-x-2 group-hover:translate-x-0 transition-all duration-200" />
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Property Types */}
          <div>
            <h4 className="text-white font-bold text-sm inter uppercase tracking-widest mb-5">Our Properties</h4>
            <ul className="space-y-2.5">
              {propertyTypes.map((type) => (
                <li key={type}>
                  <button
                    onClick={() => handleNav('#properties')}
                    className="text-slate-400 text-sm inter hover:text-white hover:translate-x-1 transition-all duration-200 flex items-center gap-2 group"
                  >
                    <ArrowRight size={12} className="opacity-0 group-hover:opacity-100 transition-opacity text-blue-400 -translate-x-2 group-hover:translate-x-0 transition-all duration-200" />
                    {type}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact + Newsletter */}
          <div>
            <h4 className="text-white font-bold text-sm inter uppercase tracking-widest mb-5">Contact Us</h4>
            <ul className="space-y-3.5 mb-7">
              {[
                { icon: MapPin, text: 'Shop no. 3, Sukhad Apartment, Ayodhya Colony, Gangapur Rd, near Arihant Hospital, Pramod Nagar, Nashik, Maharashtra 422013' },
                { icon: Phone, text: '09096705566', href: 'tel:+919096705566' },
                { icon: Mail, text: 'contact@dreamenterprises.com', href: 'mailto:contact@dreamenterprises.com' },
              ].map((item, i) => {
                const Icon = item.icon;
                return (
                  <li key={i}>
                    {'href' in item ? (
                      <a href={item.href} className="flex items-start gap-3 text-slate-400 hover:text-white transition-colors group">
                        <div className="w-6 h-6 rounded-lg bg-blue-900/40 flex items-center justify-center flex-shrink-0 mt-0.5 group-hover:bg-blue-800/60 transition-colors">
                          <Icon size={12} className="text-blue-400" />
                        </div>
                        <span className="text-sm inter">{item.text}</span>
                      </a>
                    ) : (
                      <div className="flex items-start gap-3 text-slate-400">
                        <div className="w-6 h-6 rounded-lg bg-blue-900/40 flex items-center justify-center flex-shrink-0 mt-0.5">
                          <Icon size={12} className="text-blue-400" />
                        </div>
                        <span className="text-sm inter">{item.text}</span>
                      </div>
                    )}
                  </li>
                );
              })}
            </ul>

            {/* Newsletter */}
            <div>
              <p className="text-white text-xs font-bold inter uppercase tracking-widest mb-3">Newsletter</p>
              {subscribed ? (
                <p className="text-green-400 text-xs inter">✓ Subscribed successfully!</p>
              ) : (
                <div className="flex gap-2">
                  <input
                    type="email"
                    placeholder="your@email.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="flex-1 px-3 py-2.5 rounded-xl bg-white/5 border border-white/10 text-white text-xs inter placeholder-slate-500 focus:border-blue-500/50 focus:outline-none transition-colors min-w-0"
                  />
                  <motion.button
                    whileHover={{ scale: 1.08 }}
                    whileTap={{ scale: 0.92 }}
                    onClick={() => { if (email) setSubscribed(true); }}
                    className="w-10 h-10 rounded-xl bg-blue-600 flex items-center justify-center text-white hover:bg-blue-500 transition-colors flex-shrink-0"
                  >
                    <Send size={14} />
                  </motion.button>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-white/8 pt-6">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
            <p className="text-slate-500 text-xs inter text-center sm:text-left">
              © 2024 Bhagwati Estate. All rights reserved. | Nashik, Maharashtra | MahaRERA Registered
            </p>
            <div className="flex items-center gap-4">
              {['Privacy Policy', 'Terms of Use', 'Sitemap'].map((item) => (
                <a key={item} href="#" className="text-slate-500 text-xs inter hover:text-slate-300 transition-colors">
                  {item}
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
