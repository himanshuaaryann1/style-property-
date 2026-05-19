import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown, HelpCircle } from 'lucide-react';

const faqs = [
  {
    question: 'How do I schedule a site visit?',
    answer: 'Scheduling a site visit with Bhagwati Estate is simple. You can call us at 09096705566, fill out the inquiry form on our website, or WhatsApp us directly. Our property consultant will connect with you within 2 hours to arrange a personalized visit at your preferred time.',
  },
  {
    question: 'Do you provide home loan assistance?',
    answer: 'Yes, we provide end-to-end home loan assistance. We have tie-ups with major banks including SBI, HDFC, ICICI, Axis Bank, Bajaj Housing Finance, and other leading NBFCs. Our loan experts help you compare rates, prepare documents, and get the best possible interest rates with minimum processing fees.',
  },
  {
    question: 'Are your properties RERA approved?',
    answer: 'Absolutely! All properties listed by Bhagwati Estate are RERA registered under MahaRERA (Maharashtra Real Estate Regulatory Authority). We believe in complete transparency and only work with RERA-compliant projects, ensuring your investment is legally secure and protected.',
  },
  {
    question: 'Can I book a property online?',
    answer: 'Yes, you can initiate the booking process online. We accept online bookings through our inquiry form, WhatsApp, or phone. You can pay the booking amount digitally and our team will handle all subsequent steps remotely if needed, especially convenient for NRI investors.',
  },
  {
    question: 'Do you deal in commercial properties?',
    answer: 'Yes, Bhagwati Estate has a dedicated commercial real estate division. We deal in office spaces, retail shops, showrooms, IT parks, warehouses, and industrial properties across Nashik including Ambad MIDC, Satpur, Nashik Road, and other commercial hubs. We also assist in lease and resale of commercial spaces.',
  },
  {
    question: 'What is the process for NRI property investment?',
    answer: 'We specialize in NRI property investments. Our services include virtual property tours, legal due diligence, power of attorney assistance, FEMA compliance, repatriation support, and complete documentation. We have helped 200+ NRIs from the US, UK, UAE, and Canada invest in Nashik real estate.',
  },
  {
    question: 'Do you charge any brokerage fees?',
    answer: 'Our consultation is completely free. Brokerage fees, if applicable, are disclosed upfront with full transparency — no hidden charges. In many cases, the developer pays the brokerage, meaning zero cost to the buyer. We always prioritize transparent, client-first dealings.',
  },
];

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section className="py-24 bg-white relative overflow-hidden">
      {/* Ambient */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 right-0 w-[400px] h-[400px] rounded-full bg-blue-50/60 blur-[100px]" />
        <div className="absolute bottom-0 left-0 w-[300px] h-[300px] rounded-full bg-sky-50/60 blur-[80px]" />
      </div>

      <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-14">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass-blue border border-blue-100/60 mb-4"
          >
            <HelpCircle size={12} className="text-blue-600" />
            <span className="text-blue-600 text-xs font-semibold inter tracking-widest uppercase">Got Questions?</span>
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-4xl sm:text-5xl font-bold text-slate-900 playfair mb-4"
          >
            Frequently Asked{' '}
            <span className="italic text-gradient">Questions</span>
          </motion.h2>
            <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-slate-400 text-lg inter"
          >
            Everything you need to know about buying property with Bhagwati Estate
          </motion.p>
        </div>

        {/* FAQ List */}
        <div className="space-y-3">
          {faqs.map((faq, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.06 }}
            >
              <div
                className={`glass rounded-2xl border overflow-hidden transition-all duration-300 cursor-pointer ${
                  openIndex === i
                    ? 'border-blue-100 shadow-lg shadow-blue-500/8'
                    : 'border-white/80 hover:border-blue-50'
                }`}
              >
                <button
                  onClick={() => setOpenIndex(openIndex === i ? null : i)}
                  className="w-full flex items-center justify-between gap-4 p-5 text-left group"
                >
                  <div className="flex items-center gap-4">
                    <div className={`w-8 h-8 rounded-xl flex items-center justify-center flex-shrink-0 transition-all duration-300 ${
                      openIndex === i ? 'bg-blue-600' : 'bg-blue-50 group-hover:bg-blue-100'
                    }`}>
                      <span className={`text-xs font-bold inter ${openIndex === i ? 'text-white' : 'text-blue-600'}`}>
                        {String(i + 1).padStart(2, '0')}
                      </span>
                    </div>
                    <span className={`font-semibold text-base inter transition-colors duration-200 ${
                      openIndex === i ? 'text-blue-600' : 'text-slate-800 group-hover:text-blue-600'
                    }`}>
                      {faq.question}
                    </span>
                  </div>
                  <motion.div
                    animate={{ rotate: openIndex === i ? 180 : 0 }}
                    transition={{ duration: 0.3 }}
                    className="flex-shrink-0"
                  >
                    <ChevronDown
                      size={18}
                      className={`transition-colors duration-200 ${openIndex === i ? 'text-blue-600' : 'text-slate-400'}`}
                    />
                  </motion.div>
                </button>

                <AnimatePresence>
                  {openIndex === i && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.35, ease: [0.25, 0.46, 0.45, 0.94] }}
                    >
                      <div className="px-5 pb-5">
                        <div className="ml-12 pl-4 border-l-2 border-blue-100">
                          <p className="text-slate-500 text-sm inter leading-relaxed">{faq.answer}</p>
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </motion.div>
          ))}
        </div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mt-12"
        >
          <p className="text-slate-500 inter mb-4 text-sm">Still have questions?</p>
          <motion.a
            href="tel:+919096705566"
            whileHover={{ scale: 1.04, y: -2 }}
            whileTap={{ scale: 0.97 }}
            className="inline-flex items-center gap-2 px-8 py-4 rounded-2xl bg-gradient-to-r from-blue-600 to-blue-700 text-white font-semibold text-sm inter shadow-xl shadow-blue-500/25 hover:shadow-blue-500/40 transition-all duration-300"
          >
            Call Us: 09096705566
          </motion.a>
        </motion.div>
      </div>
    </section>
  );
}
