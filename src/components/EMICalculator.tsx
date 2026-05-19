import { useState, useEffect, useCallback } from 'react';
import { motion } from 'framer-motion';
import { Calculator, TrendingUp, IndianRupee, Clock } from 'lucide-react';

function formatCurrency(val: number): string {
  if (val >= 10000000) return `₹${(val / 10000000).toFixed(2)} Cr`;
  if (val >= 100000) return `₹${(val / 100000).toFixed(2)} L`;
  return `₹${val.toLocaleString('en-IN')}`;
}

function SliderInput({
  label,
  value,
  min,
  max,
  step,
  onChange,
  display,
  icon: Icon,
}: {
  label: string;
  value: number;
  min: number;
  max: number;
  step: number;
  onChange: (v: number) => void;
  display: string;
  icon: React.ElementType;
}) {
  const pct = ((value - min) / (max - min)) * 100;

  return (
    <div className="glass rounded-2xl p-5 border border-white/80">
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-xl bg-blue-50 flex items-center justify-center">
            <Icon size={15} className="text-blue-600" />
          </div>
          <span className="text-slate-500 text-sm inter font-medium">{label}</span>
        </div>
        <span className="text-blue-600 font-bold text-lg playfair">{display}</span>
      </div>
      <input
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={(e) => onChange(Number(e.target.value))}
        className="w-full cursor-pointer"
        style={{ '--range-progress': `${pct}%` } as React.CSSProperties}
      />
      <div className="flex justify-between mt-2">
        <span className="text-slate-300 text-xs inter">Min</span>
        <span className="text-slate-300 text-xs inter">Max</span>
      </div>
    </div>
  );
}

function DonutChart({ principal, interest }: { principal: number; interest: number }) {
  const total = principal + interest;
  const principalPct = total > 0 ? (principal / total) * 100 : 70;
  const interestPct = total > 0 ? (interest / total) * 100 : 30;

  const radius = 70;
  const circumference = 2 * Math.PI * radius;
  const principalDash = (principalPct / 100) * circumference;
  const interestDash = (interestPct / 100) * circumference;

  return (
    <div className="flex flex-col items-center">
      <div className="relative w-48 h-48">
        <svg viewBox="0 0 180 180" className="w-full h-full -rotate-90">
          {/* Background */}
          <circle cx="90" cy="90" r={radius} fill="none" stroke="#eff6ff" strokeWidth="22" />
          {/* Principal */}
          <circle
            cx="90" cy="90" r={radius}
            fill="none"
            stroke="#3b82f6"
            strokeWidth="22"
            strokeDasharray={`${principalDash} ${circumference}`}
            strokeLinecap="round"
          />
          {/* Interest */}
          <circle
            cx="90" cy="90" r={radius}
            fill="none"
            stroke="#93c5fd"
            strokeWidth="22"
            strokeDasharray={`${interestDash} ${circumference}`}
            strokeDashoffset={-principalDash}
            strokeLinecap="round"
          />
        </svg>
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <p className="text-xs text-slate-400 inter">Loan Split</p>
          <p className="text-lg font-bold text-blue-600 playfair mt-0.5">{principalPct.toFixed(0)}%</p>
          <p className="text-xs text-slate-400 inter">Principal</p>
        </div>
      </div>

      {/* Legend */}
      <div className="flex gap-5 mt-4">
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 rounded-full bg-blue-500" />
          <span className="text-xs text-slate-500 inter">Principal</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 rounded-full bg-blue-300" />
          <span className="text-xs text-slate-500 inter">Interest</span>
        </div>
      </div>
    </div>
  );
}

export default function EMICalculator() {
  const [price, setPrice] = useState(5000000);
  const [downPmt, setDownPmt] = useState(1000000);
  const [rate, setRate] = useState(8.5);
  const [tenure, setTenure] = useState(20);
  const [emi, setEmi] = useState(0);
  const [totalInterest, setTotalInterest] = useState(0);
  const [totalAmount, setTotalAmount] = useState(0);

  const calculate = useCallback(() => {
    const principal = price - downPmt;
    if (principal <= 0) { setEmi(0); setTotalInterest(0); setTotalAmount(0); return; }
    const monthlyRate = rate / 12 / 100;
    const months = tenure * 12;
    if (monthlyRate === 0) {
      const e = principal / months;
      setEmi(e);
      setTotalInterest(0);
      setTotalAmount(principal);
      return;
    }
    const e = (principal * monthlyRate * Math.pow(1 + monthlyRate, months)) / (Math.pow(1 + monthlyRate, months) - 1);
    const total = e * months;
    setEmi(Math.round(e));
    setTotalInterest(Math.round(total - principal));
    setTotalAmount(Math.round(total));
  }, [price, downPmt, rate, tenure]);

  useEffect(() => {
    calculate();
  }, [calculate]);

  const principal = price - downPmt;

  return (
    <section className="py-24 bg-white relative overflow-hidden">
      {/* Ambient */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 left-1/4 w-[500px] h-[500px] rounded-full bg-blue-50/80 blur-[120px]" />
        <div className="absolute bottom-0 right-1/4 w-[400px] h-[400px] rounded-full bg-sky-50/60 blur-[100px]" />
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
            <Calculator size={12} className="text-blue-600" />
            <span className="text-blue-600 text-xs font-semibold inter tracking-widest uppercase">Financial Planning</span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-4xl sm:text-5xl font-bold text-slate-900 playfair mb-4"
          >
            EMI <span className="italic text-gradient">Calculator</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-slate-400 text-lg inter"
          >
            Plan your dream home purchase with our interactive financial calculator
          </motion.p>
        </div>

        <div className="grid lg:grid-cols-2 gap-8 items-start">
          {/* Sliders */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="space-y-4"
          >
            <SliderInput
              label="Property Price"
              value={price}
              min={1000000}
              max={50000000}
              step={100000}
              onChange={setPrice}
              display={formatCurrency(price)}
              icon={IndianRupee}
            />
            <SliderInput
              label="Down Payment"
              value={downPmt}
              min={0}
              max={price * 0.8}
              step={50000}
              onChange={(v) => setDownPmt(Math.min(v, price * 0.8))}
              display={formatCurrency(downPmt)}
              icon={TrendingUp}
            />
            <SliderInput
              label="Interest Rate (% per annum)"
              value={rate}
              min={5}
              max={20}
              step={0.1}
              onChange={setRate}
              display={`${rate.toFixed(1)}%`}
              icon={TrendingUp}
            />
            <SliderInput
              label="Loan Tenure"
              value={tenure}
              min={1}
              max={30}
              step={1}
              onChange={setTenure}
              display={`${tenure} Yrs`}
              icon={Clock}
            />
          </motion.div>

          {/* Results */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="space-y-4"
          >
            {/* EMI Card */}
            <div className="glass-blue rounded-3xl p-8 text-center border border-blue-100/60 premium-shadow">
              <p className="text-slate-500 text-sm inter mb-2 font-medium tracking-wide uppercase">Monthly EMI</p>
              <motion.p
                key={emi}
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                className="text-5xl font-bold text-blue-600 playfair"
              >
                {formatCurrency(emi)}
              </motion.p>
              <p className="text-slate-400 text-xs inter mt-2">per month for {tenure} years</p>

              <div className="flex items-center gap-1 justify-center mt-4">
                <div className="h-1 w-20 rounded-full bg-blue-600" />
                <div className="h-1 w-6 rounded-full bg-blue-300" />
                <div className="h-1 w-2 rounded-full bg-blue-100" />
              </div>
            </div>

            {/* Breakdown Cards */}
            <div className="grid grid-cols-3 gap-3">
              {[
                { label: 'Loan Amount', value: formatCurrency(principal > 0 ? principal : 0), icon: IndianRupee, color: 'blue' },
                { label: 'Total Interest', value: formatCurrency(totalInterest), icon: TrendingUp, color: 'orange' },
                { label: 'Total Payable', value: formatCurrency(totalAmount), icon: Clock, color: 'green' },
              ].map((item, i) => {
                const Icon = item.icon;
                const bgMap: Record<string, string> = { blue: 'bg-blue-50', orange: 'bg-orange-50', green: 'bg-green-50' };
                const textMap: Record<string, string> = { blue: 'text-blue-600', orange: 'text-orange-600', green: 'text-green-600' };
                return (
                  <motion.div
                    key={item.label}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.1 }}
                    className="glass rounded-2xl p-4 text-center border border-white/80"
                  >
                    <div className={`w-8 h-8 ${bgMap[item.color]} rounded-xl flex items-center justify-center mx-auto mb-2`}>
                      <Icon size={14} className={textMap[item.color]} />
                    </div>
                    <motion.p key={item.value} initial={{ opacity: 0 }} animate={{ opacity: 1 }} className={`font-bold text-sm playfair ${textMap[item.color]}`}>
                      {item.value}
                    </motion.p>
                    <p className="text-slate-400 text-[10px] inter mt-0.5">{item.label}</p>
                  </motion.div>
                );
              })}
            </div>

            {/* Donut Chart */}
            <div className="glass rounded-3xl p-6 border border-white/80 flex flex-col items-center">
              <p className="text-slate-700 font-semibold text-sm inter mb-4">Loan Breakdown</p>
              <DonutChart principal={principal > 0 ? principal : 0} interest={totalInterest} />
            </div>

            {/* CTA */}
            <motion.button
              whileHover={{ scale: 1.02, y: -2 }}
              whileTap={{ scale: 0.97 }}
              onClick={() => document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' })}
              className="w-full py-4 rounded-2xl bg-gradient-to-r from-blue-600 to-blue-700 text-white font-semibold text-sm inter shadow-xl shadow-blue-500/25 hover:shadow-blue-500/40 transition-all duration-300"
            >
              Get Free Loan Assistance
            </motion.button>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
