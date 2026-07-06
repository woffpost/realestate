"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

interface Props {
  propertyTitle: string;
}

export default function BookingForm({ propertyTitle }: Props) {
  const [form, setForm] = useState({ name: "", email: "", phone: "", date: "", message: "" });
  const [errors, setErrors] = useState<Partial<typeof form>>({});
  const [submitted, setSubmitted] = useState(false);

  function validate() {
    const e: Partial<typeof form> = {};
    if (!form.name.trim()) e.name = "Required";
    if (!form.email.match(/^[^@]+@[^@]+\.[^@]+$/)) e.email = "Valid email required";
    if (!form.date) e.date = "Required";
    return e;
  }

  function handleSubmit(ev: React.FormEvent) {
    ev.preventDefault();
    const e = validate();
    if (Object.keys(e).length) { setErrors(e); return; }
    setSubmitted(true);
  }

  const inputClass = "w-full bg-white/5 border px-4 py-3 text-sm text-white/80 outline-none placeholder-white/20 transition-colors focus:border-gold/50 font-light";

  return (
    <div className="border p-8" style={{ borderColor: "rgba(201,168,76,0.2)", backgroundColor: "#1A1A1C" }}>
      <AnimatePresence mode="wait">
        {submitted ? (
          <motion.div key="success" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}
            className="text-center py-8">
            <div className="text-4xl mb-4">✦</div>
            <h3 className="font-serif text-2xl text-white mb-3">Request Received</h3>
            <p className="text-sm text-white/50 font-light leading-relaxed max-w-sm mx-auto">
              A dedicated advisor will contact you within 24 hours to arrange your private viewing of{" "}
              <em className="text-white/70">{propertyTitle}</em>.
            </p>
          </motion.div>
        ) : (
          <motion.div key="form" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
            <p className="text-xs tracking-[0.3em] uppercase mb-1 font-light" style={{ color: "#C9A84C" }}>
              Private Viewing
            </p>
            <h3 className="font-serif text-2xl text-white mb-6">Request an Appointment</h3>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <input value={form.name} onChange={e => { setForm(f => ({ ...f, name: e.target.value })); setErrors(v => ({ ...v, name: undefined })); }}
                    placeholder="Full name" className={inputClass}
                    style={{ borderColor: errors.name ? "rgba(239,68,68,0.5)" : "rgba(255,255,255,0.1)" }} />
                  {errors.name && <p className="text-xs text-red-400 mt-1">{errors.name}</p>}
                </div>
                <div>
                  <input type="email" value={form.email} onChange={e => { setForm(f => ({ ...f, email: e.target.value })); setErrors(v => ({ ...v, email: undefined })); }}
                    placeholder="Email address" className={inputClass}
                    style={{ borderColor: errors.email ? "rgba(239,68,68,0.5)" : "rgba(255,255,255,0.1)" }} />
                  {errors.email && <p className="text-xs text-red-400 mt-1">{errors.email}</p>}
                </div>
              </div>
              <div className="grid sm:grid-cols-2 gap-4">
                <input value={form.phone} onChange={e => setForm(f => ({ ...f, phone: e.target.value }))}
                  placeholder="Phone (optional)" className={inputClass}
                  style={{ borderColor: "rgba(255,255,255,0.1)" }} />
                <div>
                  <input type="date" value={form.date} onChange={e => { setForm(f => ({ ...f, date: e.target.value })); setErrors(v => ({ ...v, date: undefined })); }}
                    className={inputClass}
                    style={{ borderColor: errors.date ? "rgba(239,68,68,0.5)" : "rgba(255,255,255,0.1)", colorScheme: "dark" }} />
                  {errors.date && <p className="text-xs text-red-400 mt-1">{errors.date}</p>}
                </div>
              </div>
              <textarea value={form.message} onChange={e => setForm(f => ({ ...f, message: e.target.value }))}
                placeholder="Any specific requirements or questions..." rows={3}
                className={`${inputClass} resize-none`}
                style={{ borderColor: "rgba(255,255,255,0.1)" }} />
              <button type="submit"
                className="w-full py-4 text-xs tracking-[0.3em] uppercase font-medium transition-all duration-300 hover:bg-gold/90"
                style={{ backgroundColor: "#C9A84C", color: "#0A0A0B" }}>
                Request Private Viewing
              </button>
              <p className="text-xs text-white/25 text-center font-light">
                Your enquiry is treated with complete discretion.
              </p>
            </form>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
