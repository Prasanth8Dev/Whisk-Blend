'use client';

import { motion } from 'framer-motion';

const FOOTER_LINKS = [
  { label: 'Home',     href: '#home'    },
  { label: 'About',   href: '#about'   },
  { label: 'Menu',    href: '#menu'    },
  { label: 'Reviews', href: '#reviews' },
  { label: 'Order',   href: '#order'   },
  { label: 'Contact', href: '#contact' },
];

export default function Footer() {
  const scrollTo = (href) => {
    document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' });
  };

  const year = new Date().getFullYear();

  return (
    <footer className="bg-chocolate-950 text-cream/70">
      <div className="max-w-7xl mx-auto px-6">
        {/* Top */}
        <div className="py-16 grid md:grid-cols-3 gap-12 border-b border-white/10">
          {/* Brand */}
          <div>
            <h3 className="heading-serif text-3xl text-cream mb-2">Whisk &amp; Blend</h3>
            <p className="text-caramel text-xs tracking-widest uppercase mb-4">
              Handcrafted Brownies · Chennai
            </p>
            <p className="text-sm text-cream/50 leading-relaxed max-w-xs">
              Born from a love of chocolate and the joy of sharing. Every brownie is a little
              piece of our heart, baked fresh just for you.
            </p>
            {/* Social */}
            <div className="flex gap-3 mt-6">
              {[
                {
                  label: 'Instagram',
                  href: 'https://instagram.com/whiskandblendbakes',
                  icon: (
                    <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069
                        1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058
                        -1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265
                        -.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057
                        1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059
                        1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058
                        1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073
                        -1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059
                        -1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163
                        6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209
                        1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645
                        1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
                    </svg>
                  ),
                },
                {
                  label: 'WhatsApp',
                  href: 'https://wa.me/919XXXXXXXXX',
                  icon: (
                    <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966
                        -.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653
                        -2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198
                        .05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01
                        -.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074
                        .149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085
                        1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347zM12 0C5.373 0
                        0 5.373 0 12c0 2.123.556 4.112 1.527 5.836L.057 24l6.304-1.654A11.96 11.96 0 0012 24c6.627 0
                        12-5.373 12-12S18.627 0 12 0zm0 21.818a9.818 9.818 0 01-5.003-1.37l-.359-.213-3.721.976.993
                        -3.624-.234-.374A9.818 9.818 0 112.182 12 9.818 9.818 0 0112 21.818z" />
                    </svg>
                  ),
                },
              ].map((s) => (
                <motion.a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ scale: 1.15, y: -2 }}
                  aria-label={s.label}
                  className="w-9 h-9 bg-white/10 hover:bg-caramel rounded-full
                             flex items-center justify-center transition-colors duration-300"
                >
                  {s.icon}
                </motion.a>
              ))}
            </div>
          </div>

          {/* Navigation */}
          <div>
            <h4 className="text-cream text-sm font-semibold uppercase tracking-widest mb-5">Navigation</h4>
            <ul className="space-y-3">
              {FOOTER_LINKS.map((l) => (
                <li key={l.href}>
                  <button
                    onClick={() => scrollTo(l.href)}
                    className="text-sm text-cream/50 hover:text-caramel transition-colors duration-200"
                  >
                    {l.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Newsletter / CTA */}
          <div>
            <h4 className="text-cream text-sm font-semibold uppercase tracking-widest mb-5">
              Never Miss a Batch
            </h4>
            <p className="text-sm text-cream/50 mb-5 leading-relaxed">
              Follow us on Instagram for fresh batch announcements, giveaways, and behind-the-scenes content.
            </p>
            <motion.a
              href="https://instagram.com/whiskandblendbakes"
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.03 }}
              className="inline-flex items-center gap-2 bg-gradient-to-r from-pink-500 via-red-500 to-yellow-400
                         text-white text-sm font-semibold px-5 py-2.5 rounded-full hover:opacity-90 transition-opacity"
            >
              Follow on Instagram →
            </motion.a>

            <div className="mt-6 p-4 bg-white/5 rounded-xl border border-white/10">
              <p className="text-xs text-cream/40 uppercase tracking-wider mb-1">Next Batch</p>
              <p className="text-cream text-sm font-medium">Pre-orders open — book yours!</p>
            </div>
          </div>
        </div>

        {/* Bottom */}
        <div className="py-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-cream/30">
          <p>© {year} Whisk &amp; Blend. All rights reserved. Made with 🍫 in Chennai.</p>
          <p>
            Pre-orders only ·{' '}
            <button
              onClick={() => scrollTo('#order')}
              className="hover:text-caramel transition-colors duration-200"
            >
              Place an order
            </button>
          </p>
        </div>
      </div>
    </footer>
  );
}
