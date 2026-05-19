import { useState } from 'react';
import { motion } from 'framer-motion';
import { Search, ChevronDown } from 'lucide-react';

const propertyTypes = ['All Types', 'Villa', 'Apartment', 'Penthouse', 'Farmhouse', 'Commercial', 'Plot'];
const locations = ['All Locations', 'Gangapur Road', 'Dwarka', 'Satpur', 'Nashik Road', 'College Road', 'Ambad'];
const budgets = ['Any Budget', 'Under ₹50L', '₹50L – ₹1Cr', '₹1Cr – ₹2Cr', '₹2Cr – ₹5Cr', 'Above ₹5Cr'];
const bhkOptions = ['Any BHK', '1 BHK', '2 BHK', '3 BHK', '4 BHK', '5+ BHK'];
const dealTypes = ['Buy', 'Rent', 'Lease'];

function Select({
  label,
  options,
  value,
  onChange,
}: {
  label: string;
  options: string[];
  value: string;
  onChange: (v: string) => void;
}) {
  const [open, setOpen] = useState(false);

  return (
    <div className="relative flex-1 min-w-[130px]">
      <button
        onClick={() => setOpen(!open)}
        className="w-full flex items-center justify-between px-4 py-3.5 rounded-xl bg-white/70 border border-slate-100 hover:border-blue-200 hover:bg-white transition-all duration-200 group"
      >
        <div className="text-left min-w-0">
          <p className="text-[10px] font-semibold text-slate-400 inter uppercase tracking-wider mb-0.5">{label}</p>
          <p className="text-slate-800 font-medium text-sm inter truncate">{value}</p>
        </div>
        <ChevronDown
          size={14}
          className={`text-slate-400 group-hover:text-blue-500 transition-all duration-200 flex-shrink-0 ml-2 ${open ? 'rotate-180' : ''}`}
        />
      </button>

      {open && (
        <motion.div
          initial={{ opacity: 0, y: -8, scale: 0.96 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: -8 }}
          className="absolute top-full mt-2 left-0 right-0 z-50 bg-white/95 backdrop-blur-xl rounded-2xl border border-slate-100 shadow-2xl shadow-slate-200/50 overflow-hidden"
        >
          {options.map((opt) => (
            <button
              key={opt}
              onClick={() => {
                onChange(opt);
                setOpen(false);
              }}
              className={`w-full text-left px-4 py-2.5 text-sm inter transition-colors ${
                value === opt
                  ? 'text-blue-600 bg-blue-50 font-semibold'
                  : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'
              }`}
            >
              {opt}
            </button>
          ))}
        </motion.div>
      )}
    </div>
  );
}

export default function PropertySearch() {
  const [propertyType, setPropertyType] = useState('All Types');
  const [location, setLocation] = useState('All Locations');
  const [budget, setBudget] = useState('Any Budget');
  const [bhk, setBhk] = useState('Any BHK');
  const [dealType, setDealType] = useState('Buy');

  const handleSearch = () => {
    document.querySelector('#properties')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="relative z-20 -mt-8 px-4 sm:px-6 lg:px-8 mb-6">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="glass rounded-3xl p-2 shadow-[0_30px_80px_rgba(59,130,246,0.12),0_10px_30px_rgba(0,0,0,0.06)] border border-white/90"
        >
          {/* Buy / Rent Toggle */}
          <div className="flex items-center gap-2 px-4 pt-3 mb-3">
            {dealTypes.map((type) => (
              <motion.button
                key={type}
                whileTap={{ scale: 0.96 }}
                onClick={() => setDealType(type)}
                className={`px-5 py-1.5 rounded-full text-sm font-semibold inter transition-all duration-200 ${
                  dealType === type
                    ? 'bg-blue-600 text-white shadow-lg shadow-blue-500/30'
                    : 'text-slate-500 hover:text-blue-600 hover:bg-blue-50'
                }`}
              >
                {type}
              </motion.button>
            ))}
          </div>

          {/* Search Inputs */}
          <div className="flex flex-col lg:flex-row items-stretch gap-2 p-2">
            <Select label="Property Type" options={propertyTypes} value={propertyType} onChange={setPropertyType} />
            <div className="hidden lg:block w-px bg-slate-100 self-stretch my-2" />
            <Select label="Location" options={locations} value={location} onChange={setLocation} />
            <div className="hidden lg:block w-px bg-slate-100 self-stretch my-2" />
            <Select label="Budget" options={budgets} value={budget} onChange={setBudget} />
            <div className="hidden lg:block w-px bg-slate-100 self-stretch my-2" />
            <Select label="Configuration" options={bhkOptions} value={bhk} onChange={setBhk} />

            <motion.button
              whileHover={{ scale: 1.03, y: -1 }}
              whileTap={{ scale: 0.97 }}
              onClick={handleSearch}
              className="flex items-center justify-center gap-2.5 px-8 py-3.5 rounded-xl bg-gradient-to-r from-blue-600 to-blue-700 text-white font-bold text-sm inter shadow-xl shadow-blue-500/30 hover:shadow-blue-500/50 transition-all duration-300 flex-shrink-0 min-w-[140px]"
            >
              <Search size={16} />
              Search
            </motion.button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
