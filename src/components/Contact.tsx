import { useState } from 'react';
import { motion } from 'framer-motion';
import { Phone, Mail, MapPin, Send, MessageCircle, Clock, CheckCircle2 } from 'lucide-react';

const propertyTypes = ['Select Type', 'Villa', '2 BHK Apartment', '3 BHK Apartment', 'Penthouse', 'Farmhouse', 'Commercial', 'Plot', 'Other'];

export default function Contact() {
  const [form, setForm] = useState({ name: '', phone: '', email: '', type: 'Select Type', message: '' });
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    await new Promise((r) => setTimeout(r, 1500));
    setLoading(false);
    setSubmitted(true);
  };

  const contactInfo = [
    {
      icon: Phone,
      label: 'Phone / WhatsApp',
      value: '09096705566',
      href: 'tel:+919096705566',
      color: 'blue',
    },
    {
      icon: Mail,
      label: 'Email',
      value: 'contact@dreamenterprises.com',
      href: 'mailto:contact@dreamenterprises.com',
      color: 'indigo',
    },
    {
      icon: MapPin,
      label: 'Location',
      value: 'Shop no. 3, Sukhad Apartment, Ayodhya Colony, Gangapur Rd, near Arihant Hospital, Pramod Nagar, Nashik, Maharashtra 422013',
      href: 'https://maps.google.com/?q=Shop+no.+3,+Sukhad+Apartment,+Ayodhya+Colony,+Gangapur+Rd,+near+Arihant+Hospital,+Pramod+Nagar,+Nashik,+Maharashtra+422013',
      color: 'sky',
    },
    {
      icon: Clock,
      label: 'Working Hours',
      value: 'Mon–Sat: 9AM – 7PM',
      href: '#',
      color: 'teal',
    },
  ];

  const colorMap: Record<string, string> = {
    blue: 'bg-blue-50 text-blue-600',
    indigo: 'bg-indigo-50 text-indigo-600',
    sky: 'bg-sky-50 text-sky-600',
    teal: 'bg-teal-50 text-teal-600',
  };

  return (
    <section id="contact" className="py-24 bg-luxury relative overflow-hidden">
      {/* Ambient */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 left-0 w-[500px] h-[500px] rounded-full bg-blue-100/30 blur-[120px]" />
        <div className="absolute bottom-0 right-0 w-[400px] h-[400px] rounded-full bg-sky-100/30 blur-[100px]" />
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
            <MessageCircle size={12} className="text-blue-600" />
            <span className="text-blue-600 text-xs font-semibold inter tracking-widest uppercase">Get In Touch</span>
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-4xl sm:text-5xl font-bold text-slate-900 playfair mb-4"
          >
            Let's Find Your{' '}
            <span className="italic text-gradient">Perfect Home</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-slate-400 text-lg inter"
          >
            Reach out to our property experts for a free consultation
          </motion.p>
        </div>

        <div className="grid lg:grid-cols-5 gap-8">
          {/* Left - Contact Info + Map */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="lg:col-span-2 space-y-5"
          >
            {/* Contact Cards */}
            {contactInfo.map((info, i) => {
              const Icon = info.icon;
              return (
                <motion.a
                  key={info.label}
                  href={info.href}
                  target={info.href.startsWith('http') ? '_blank' : undefined}
                  rel={info.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.08 }}
                  whileHover={{ y: -3, scale: 1.01 }}
                  className="flex items-center gap-4 glass rounded-2xl p-4 border border-white/80 card-hover block"
                >
                  <div className={`w-11 h-11 rounded-2xl ${colorMap[info.color]} flex items-center justify-center flex-shrink-0`}>
                    <Icon size={18} />
                  </div>
                  <div>
                    <p className="text-slate-400 text-xs inter mb-0.5">{info.label}</p>
                    <p className="text-slate-800 font-semibold text-sm inter">{info.value}</p>
                  </div>
                </motion.a>
              );
            })}

            {/* WhatsApp CTA */}
            <motion.a
              href="https://wa.me/919096705566?text=Hello%20Bhagwati%20Estate!%20I%20am%20interested%20in%20your%20properties%20in%20Nashik."
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.03, y: -2 }}
              whileTap={{ scale: 0.97 }}
              className="flex items-center justify-center gap-3 w-full py-4 rounded-2xl bg-gradient-to-r from-green-500 to-emerald-600 text-white font-semibold text-sm inter shadow-xl shadow-green-500/25 hover:shadow-green-500/40 transition-all duration-300"
            >
              <svg viewBox="0 0 24 24" className="w-5 h-5 fill-white">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
              </svg>
              Chat on WhatsApp
            </motion.a>

            {/* Map */}
            <div className="glass rounded-3xl overflow-hidden border border-white/80 shadow-xl h-52">
              <iframe
                title="Bhagwati Estate Location"
                src="https://www.google.com/maps?q=Shop+no.+3,+Sukhad+Apartment,+Ayodhya+Colony,+Gangapur+Rd,+near+Arihant+Hospital,+Pramod+Nagar,+Nashik,+Maharashtra+422013&output=embed"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </motion.div>

          {/* Right - Form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="lg:col-span-3"
          >
            <div className="glass rounded-3xl p-8 border border-white/90 shadow-[0_30px_80px_rgba(59,130,246,0.1)]">
              {submitted ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="flex flex-col items-center justify-center py-12 text-center"
                >
                  <div className="w-20 h-20 rounded-full bg-green-50 flex items-center justify-center mb-6">
                    <CheckCircle2 size={40} className="text-green-500" />
                  </div>
                  <h3 className="text-2xl font-bold text-slate-900 playfair mb-2">Thank You!</h3>
                  <p className="text-slate-500 inter text-sm max-w-xs">
                    Your inquiry has been submitted. Our property expert will contact you within 2 hours.
                  </p>
                  <motion.button
                    whileHover={{ scale: 1.04 }}
                    onClick={() => setSubmitted(false)}
                    className="mt-8 px-6 py-3 rounded-xl bg-blue-600 text-white text-sm font-semibold inter"
                  >
                    Submit Another Inquiry
                  </motion.button>
                </motion.div>
              ) : (
                <>
                  <div className="mb-6">
                    <h3 className="text-2xl font-bold text-slate-900 playfair mb-1">Property Inquiry</h3>
                    <p className="text-slate-400 text-sm inter">Fill in the details and our expert will get back to you</p>
                  </div>

                  <form onSubmit={handleSubmit} className="space-y-4">
                    <div className="grid sm:grid-cols-2 gap-4">
                      <div>
                        <label className="text-slate-500 text-xs font-semibold inter uppercase tracking-wider mb-1.5 block">Full Name *</label>
                        <input
                          type="text"
                          required
                          placeholder="Your full name"
                          value={form.name}
                          onChange={(e) => setForm({ ...form, name: e.target.value })}
                          className="w-full px-4 py-3 rounded-xl bg-white/70 border border-slate-100 focus:border-blue-300 focus:ring-2 focus:ring-blue-100 outline-none text-slate-800 text-sm inter placeholder-slate-300 transition-all duration-200"
                        />
                      </div>
                      <div>
                        <label className="text-slate-500 text-xs font-semibold inter uppercase tracking-wider mb-1.5 block">Phone Number *</label>
                        <input
                          type="tel"
                          required
                          placeholder="+91 9876543210"
                          value={form.phone}
                          onChange={(e) => setForm({ ...form, phone: e.target.value })}
                          className="w-full px-4 py-3 rounded-xl bg-white/70 border border-slate-100 focus:border-blue-300 focus:ring-2 focus:ring-blue-100 outline-none text-slate-800 text-sm inter placeholder-slate-300 transition-all duration-200"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="text-slate-500 text-xs font-semibold inter uppercase tracking-wider mb-1.5 block">Email Address</label>
                      <input
                        type="email"
                        placeholder="your@email.com"
                        value={form.email}
                        onChange={(e) => setForm({ ...form, email: e.target.value })}
                        className="w-full px-4 py-3 rounded-xl bg-white/70 border border-slate-100 focus:border-blue-300 focus:ring-2 focus:ring-blue-100 outline-none text-slate-800 text-sm inter placeholder-slate-300 transition-all duration-200"
                      />
                    </div>

                    <div>
                      <label className="text-slate-500 text-xs font-semibold inter uppercase tracking-wider mb-1.5 block">Property Interest</label>
                      <select
                        value={form.type}
                        onChange={(e) => setForm({ ...form, type: e.target.value })}
                        className="w-full px-4 py-3 rounded-xl bg-white/70 border border-slate-100 focus:border-blue-300 focus:ring-2 focus:ring-blue-100 outline-none text-slate-800 text-sm inter transition-all duration-200 cursor-pointer"
                      >
                        {propertyTypes.map((t) => (
                          <option key={t} value={t}>{t}</option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label className="text-slate-500 text-xs font-semibold inter uppercase tracking-wider mb-1.5 block">Message</label>
                      <textarea
                        rows={4}
                        placeholder="Tell us about your requirements, budget, preferred location..."
                        value={form.message}
                        onChange={(e) => setForm({ ...form, message: e.target.value })}
                        className="w-full px-4 py-3 rounded-xl bg-white/70 border border-slate-100 focus:border-blue-300 focus:ring-2 focus:ring-blue-100 outline-none text-slate-800 text-sm inter placeholder-slate-300 transition-all duration-200 resize-none"
                      />
                    </div>

                    <motion.button
                      type="submit"
                      whileHover={{ scale: 1.02, y: -2 }}
                      whileTap={{ scale: 0.97 }}
                      disabled={loading}
                      className="w-full flex items-center justify-center gap-2.5 py-4 rounded-2xl bg-gradient-to-r from-blue-600 to-blue-700 text-white font-semibold text-sm inter shadow-xl shadow-blue-500/25 hover:shadow-blue-500/40 transition-all duration-300 disabled:opacity-70"
                    >
                      {loading ? (
                        <>
                          <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                          Sending...
                        </>
                      ) : (
                        <>
                          <Send size={16} />
                          Send Inquiry
                        </>
                      )}
                    </motion.button>

                    <p className="text-slate-400 text-xs inter text-center">
                      🔒 Your information is safe. We never share it with third parties.
                    </p>
                  </form>
                </>
              )}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
