'use client';

import { useRef, useState } from 'react';
import { motion, useInView, AnimatePresence } from 'framer-motion';

const PRODUCTS = [
  'Classic Fudge Brownie',
  'Belgian Dark Chocolate',
  'Salted Caramel Swirl',
  'Nutella Stuffed',
  'Espresso Walnut',
  'Brownie Gift Box (6 pcs)',
  'Brownie Celebration Cake',
  'Festive Dry Fruit Box',
  'Custom / Mixed Box',
];

const WHATSAPP_NUMBER = '919XXXXXXXXX'; // Replace with your WhatsApp number

export default function PreOrderForm() {
  const ref    = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });

  const [form, setForm] = useState({
    name: '', phone: '', email: '',
    product: '', quantity: '1',
    date: '', notes: '',
  });
  const [submitted, setSubmitted] = useState(false);
  const [loading,   setLoading]   = useState(false);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    // Simulate async submission
    await new Promise((r) => setTimeout(r, 900));
    setLoading(false);
    setSubmitted(true);
  };

  const handleWhatsApp = () => {
    const msg = encodeURIComponent(
      `Hi Whisk & Blend! 🍫\n\nI'd like to place a pre-order:\n` +
      `Name: ${form.name || '—'}\n` +
      `Product: ${form.product || '—'}\n` +
      `Quantity: ${form.quantity}\n` +
      `Delivery Date: ${form.date || '—'}\n` +
      `Notes: ${form.notes || 'None'}\n\nPlease confirm availability. Thank you!`
    );
    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${msg}`, '_blank');
  };

  const reset = () => {
    setSubmitted(false);
    setForm({ name: '', phone: '', email: '', product: '', quantity: '1', date: '', notes: '' });
  };

  return (
    <section id="order" className="py-24 md:py-32 bg-gradient-to-b from-beige/40 to-cream">
      <div className="max-w-6xl mx-auto px-6">
        {/* Header */}
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 40 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.75 }}
          className="text-center mb-14"
        >
          <span className="text-caramel text-xs font-semibold tracking-widest uppercase">
            Place Your Order
          </span>
          <h2 className="heading-serif text-4xl md:text-5xl text-chocolate-900 mt-3">
            Pre-Order <span className="text-caramel italic">Your Brownies</span>
          </h2>
          <p className="text-mocha/70 mt-4 max-w-xl mx-auto text-base">
            We bake fresh for every order. Fill in the form below or message us directly on WhatsApp.
            Orders placed 24–48 hours in advance.
          </p>
          <div className="w-16 h-1 bg-gradient-to-r from-caramel to-blush rounded mx-auto mt-5" />
        </motion.div>

        <div className="grid lg:grid-cols-5 gap-10 items-start">
          {/* Info side */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.15 }}
            className="lg:col-span-2 space-y-6"
          >
            {[
              {
                icon: '📋',
                title: 'How It Works',
                items: ['Fill in your details below', 'We confirm within 2–4 hours', 'Pay on delivery', 'Receive fresh brownies!'],
              },
              {
                icon: '⏰',
                title: 'Order Timeline',
                items: ['Order 24–48 hrs in advance', 'Delivery 10am–8pm daily', 'Weekend batches book fast'],
              },
              {
                icon: '📍',
                title: 'Delivery Areas',
                items: ['Adyar · Anna Nagar · T. Nagar', 'Velachery · Nungambakkam', 'Most Chennai localities'],
              },
            ].map((block) => (
              <motion.div
                key={block.title}
                whileHover={{ x: 4 }}
                className="bg-white rounded-2xl p-5 shadow-warm"
              >
                <div className="flex items-center gap-2 mb-3">
                  <span className="text-2xl">{block.icon}</span>
                  <h4 className="font-semibold text-chocolate-900">{block.title}</h4>
                </div>
                <ul className="space-y-1">
                  {block.items.map((item) => (
                    <li key={item} className="text-sm text-mocha/70 flex items-center gap-2">
                      <span className="text-caramel text-xs">✦</span>
                      {item}
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}

            {/* WhatsApp quick-order */}
            <motion.button
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              onClick={handleWhatsApp}
              className="w-full flex items-center justify-center gap-3 bg-green-600 hover:bg-green-700
                         text-white font-semibold py-4 rounded-2xl transition-colors duration-300
                         shadow-lg shadow-green-700/20"
            >
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94
                  1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059
                  -.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371
                  -.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01
                  -.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198
                  2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719
                  2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z" />
                <path d="M12 0C5.373 0 0 5.373 0 12c0 2.123.556 4.112 1.527 5.836L.057 24l6.304-1.654A11.96 11.96 0 0012
                  24c6.627 0 12-5.373 12-12S18.627 0 12 0zm0 21.818a9.818 9.818 0 01-5.003-1.37l-.359-.213-3.721.976.993
                  -3.624-.234-.374A9.818 9.818 0 112.182 12 9.818 9.818 0 0112 21.818z" />
              </svg>
              Order via WhatsApp
            </motion.button>
          </motion.div>

          {/* Form */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="lg:col-span-3"
          >
            <div className="bg-white rounded-3xl shadow-warm-lg p-8 md:p-10">
              <AnimatePresence mode="wait">
                {!submitted ? (
                  <motion.form
                    key="form"
                    initial={{ opacity: 1 }}
                    exit={{ opacity: 0, scale: 0.97 }}
                    onSubmit={handleSubmit}
                    className="space-y-5"
                  >
                    <h3 className="heading-serif text-2xl text-chocolate-900 mb-6">
                      Fill in Your Details
                    </h3>

                    {/* Name + Phone */}
                    <div className="grid sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-semibold text-chocolate-900/70 mb-1.5 uppercase tracking-wide">
                          Your Name *
                        </label>
                        <input
                          required
                          name="name"
                          value={form.name}
                          onChange={handleChange}
                          placeholder="Priya Sharma"
                          className="input-field"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-semibold text-chocolate-900/70 mb-1.5 uppercase tracking-wide">
                          Phone Number *
                        </label>
                        <input
                          required
                          name="phone"
                          type="tel"
                          value={form.phone}
                          onChange={handleChange}
                          placeholder="+91 98765 43210"
                          className="input-field"
                        />
                      </div>
                    </div>

                    {/* Email */}
                    <div>
                      <label className="block text-xs font-semibold text-chocolate-900/70 mb-1.5 uppercase tracking-wide">
                        Email Address
                      </label>
                      <input
                        name="email"
                        type="email"
                        value={form.email}
                        onChange={handleChange}
                        placeholder="priya@email.com"
                        className="input-field"
                      />
                    </div>

                    {/* Product + Quantity */}
                    <div className="grid sm:grid-cols-3 gap-4">
                      <div className="sm:col-span-2">
                        <label className="block text-xs font-semibold text-chocolate-900/70 mb-1.5 uppercase tracking-wide">
                          Choose Product *
                        </label>
                        <select
                          required
                          name="product"
                          value={form.product}
                          onChange={handleChange}
                          className="input-field appearance-none"
                        >
                          <option value="">Select a brownie...</option>
                          {PRODUCTS.map((p) => (
                            <option key={p} value={p}>{p}</option>
                          ))}
                        </select>
                      </div>
                      <div>
                        <label className="block text-xs font-semibold text-chocolate-900/70 mb-1.5 uppercase tracking-wide">
                          Quantity *
                        </label>
                        <input
                          required
                          name="quantity"
                          type="number"
                          min="1"
                          max="100"
                          value={form.quantity}
                          onChange={handleChange}
                          className="input-field"
                        />
                      </div>
                    </div>

                    {/* Delivery date */}
                    <div>
                      <label className="block text-xs font-semibold text-chocolate-900/70 mb-1.5 uppercase tracking-wide">
                        Preferred Delivery Date *
                      </label>
                      <input
                        required
                        name="date"
                        type="date"
                        value={form.date}
                        onChange={handleChange}
                        min={new Date(Date.now() + 86400000).toISOString().split('T')[0]}
                        className="input-field"
                      />
                    </div>

                    {/* Notes */}
                    <div>
                      <label className="block text-xs font-semibold text-chocolate-900/70 mb-1.5 uppercase tracking-wide">
                        Special Instructions
                      </label>
                      <textarea
                        name="notes"
                        rows={3}
                        value={form.notes}
                        onChange={handleChange}
                        placeholder="Custom message, dietary needs, gift wrapping..."
                        className="input-field resize-none"
                      />
                    </div>

                    {/* Submit */}
                    <motion.button
                      type="submit"
                      disabled={loading}
                      whileHover={!loading ? { scale: 1.02 } : {}}
                      whileTap={!loading ? { scale: 0.98 } : {}}
                      className="ripple-btn btn-glow w-full bg-caramel hover:bg-mocha disabled:opacity-70
                                 text-white font-semibold py-4 rounded-2xl transition-all duration-300
                                 flex items-center justify-center gap-2 text-base"
                    >
                      {loading ? (
                        <>
                          <motion.span
                            animate={{ rotate: 360 }}
                            transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
                            className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full"
                          />
                          Placing Order...
                        </>
                      ) : (
                        <>🍫 Confirm Pre-Order</>
                      )}
                    </motion.button>

                    <p className="text-xs text-center text-mocha/40 mt-2">
                      We'll confirm your order via phone within 2–4 hours.
                    </p>
                  </motion.form>
                ) : (
                  <motion.div
                    key="success"
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.5, ease: 'backOut' }}
                    className="text-center py-8"
                  >
                    <motion.div
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      transition={{ delay: 0.1, type: 'spring', stiffness: 200 }}
                      className="w-24 h-24 bg-green-100 rounded-full flex items-center justify-center
                                 mx-auto mb-6"
                    >
                      <span className="text-5xl">🎉</span>
                    </motion.div>
                    <h3 className="heading-serif text-3xl text-chocolate-900 mb-3">Order Received!</h3>
                    <p className="text-mocha/70 mb-2">
                      Thank you, <strong>{form.name}</strong>! We'll confirm your order shortly.
                    </p>
                    <p className="text-sm text-mocha/50 mb-8">
                      Expect a call/message within 2–4 hours on <strong>{form.phone}</strong>.
                    </p>
                    <div className="flex flex-col sm:flex-row gap-3 justify-center">
                      <button
                        onClick={handleWhatsApp}
                        className="flex items-center gap-2 justify-center bg-green-600 hover:bg-green-700
                                   text-white font-semibold px-6 py-3 rounded-full transition-colors duration-300"
                      >
                        <span>Follow up on WhatsApp</span>
                      </button>
                      <button
                        onClick={reset}
                        className="text-caramel hover:text-mocha font-medium px-6 py-3 rounded-full
                                   border border-caramel/30 hover:border-caramel transition-colors duration-300"
                      >
                        Place Another Order
                      </button>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
