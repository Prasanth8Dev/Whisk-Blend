'use client';

import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';

const WHATSAPP_NUMBER = '919XXXXXXXXX'; // Replace with your actual number
const INSTAGRAM_URL   = 'https://instagram.com/whiskandblendbakes'; // Replace with your Instagram

const CONTACT_ITEMS = [
  {
    icon: (
      <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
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
    ),
    label: 'WhatsApp',
    value: '+91 9XXXXXXXX',
    sub: 'Fastest response — usually within the hour',
    href: `https://wa.me/${WHATSAPP_NUMBER}`,
    bg: 'bg-green-50  hover:bg-green-100',
    icon_bg: 'bg-green-600',
  },
  {
    icon: (
      <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
        <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069
          4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07
          -3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204
          .013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259
          0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072
          4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2
          6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78
          -6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162
          6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209
          1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441
          1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
      </svg>
    ),
    label: 'Instagram',
    value: '@whiskandblendbakes',
    sub: 'Daily reels, behind-the-scenes & giveaways',
    href: INSTAGRAM_URL,
    bg: 'bg-pink-50  hover:bg-pink-100',
    icon_bg: 'bg-gradient-to-br from-pink-500 via-red-500 to-yellow-400',
  },
  {
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round"
          d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
      </svg>
    ),
    label: 'Email',
    value: 'hello@whiskandblendbakes.com',
    sub: 'For bulk orders & corporate gifting',
    href: 'mailto:hello@whiskandblendbakes.com',
    bg: 'bg-amber-50 hover:bg-amber-100',
    icon_bg: 'bg-caramel',
  },
  {
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round"
          d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
      </svg>
    ),
    label: 'Location',
    value: 'Chennai, Tamil Nadu',
    sub: 'Delivering across all major Chennai localities',
    href: null,
    bg: 'bg-rose-50 hover:bg-rose-100',
    icon_bg: 'bg-rose-500',
  },
];

export default function Contact() {
  const ref    = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });

  return (
    <section id="contact" className="py-24 md:py-32 bg-chocolate-900 relative overflow-hidden">
      {/* Decorative blobs */}
      <div className="pointer-events-none absolute top-0 right-0 w-96 h-96
                      bg-caramel/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
      <div className="pointer-events-none absolute bottom-0 left-0 w-80 h-80
                      bg-blush/10 rounded-full blur-3xl translate-y-1/2 -translate-x-1/2" />

      <div className="relative max-w-6xl mx-auto px-6">
        {/* Header */}
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 40 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.75 }}
          className="text-center mb-16"
        >
          <span className="text-caramel text-xs font-semibold tracking-widest uppercase">Get in Touch</span>
          <h2 className="heading-serif text-4xl md:text-5xl text-cream mt-3">
            Let's Talk{' '}
            <span className="text-caramel italic">Brownies</span>
          </h2>
          <p className="text-cream/60 mt-4 max-w-xl mx-auto text-base">
            Have a question, a custom order idea, or just want to say hi? We'd love to hear from you.
          </p>
          <div className="w-16 h-1 bg-gradient-to-r from-caramel to-blush rounded mx-auto mt-5" />
        </motion.div>

        {/* Contact grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {CONTACT_ITEMS.map((item, i) => (
            <motion.div
              key={item.label}
              initial={{ opacity: 0, y: 40 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.65, delay: i * 0.1 }}
            >
              {item.href ? (
                <motion.a
                  href={item.href}
                  target={item.href.startsWith('http') ? '_blank' : undefined}
                  rel="noopener noreferrer"
                  whileHover={{ y: -5, scale: 1.02 }}
                  className={`flex flex-col gap-4 p-6 rounded-2xl transition-colors duration-300 cursor-pointer ${item.bg}`}
                >
                  <div className={`w-12 h-12 rounded-xl flex items-center justify-center text-white ${item.icon_bg}`}>
                    {item.icon}
                  </div>
                  <div>
                    <p className="text-xs text-mocha/50 font-semibold uppercase tracking-wider mb-1">
                      {item.label}
                    </p>
                    <p className="font-semibold text-chocolate-900 text-sm leading-snug break-all">
                      {item.value}
                    </p>
                    <p className="text-xs text-mocha/60 mt-1">{item.sub}</p>
                  </div>
                </motion.a>
              ) : (
                <motion.div
                  whileHover={{ y: -5 }}
                  className={`flex flex-col gap-4 p-6 rounded-2xl ${item.bg}`}
                >
                  <div className={`w-12 h-12 rounded-xl flex items-center justify-center text-white ${item.icon_bg}`}>
                    {item.icon}
                  </div>
                  <div>
                    <p className="text-xs text-mocha/50 font-semibold uppercase tracking-wider mb-1">
                      {item.label}
                    </p>
                    <p className="font-semibold text-chocolate-900 text-sm">{item.value}</p>
                    <p className="text-xs text-mocha/60 mt-1">{item.sub}</p>
                  </div>
                </motion.div>
              )}
            </motion.div>
          ))}
        </div>

        {/* Business hours */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.5 }}
          className="mt-12 bg-white/5 backdrop-blur-sm rounded-2xl p-6 md:p-8
                     border border-white/10 text-center"
        >
          <h4 className="text-cream font-semibold mb-4 text-lg">Order Hours</h4>
          <div className="flex flex-wrap justify-center gap-8">
            {[
              { day: 'Mon – Fri', time: '9:00 AM – 7:00 PM' },
              { day: 'Saturday',  time: '9:00 AM – 5:00 PM' },
              { day: 'Sunday',    time: 'Closed (Limited batches)' },
            ].map((h) => (
              <div key={h.day} className="text-center">
                <p className="text-caramel text-sm font-semibold">{h.day}</p>
                <p className="text-cream/60 text-sm mt-0.5">{h.time}</p>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
