'use client';

import { motion } from 'framer-motion';

const ITEMS = [
  '🍫 Pre-Orders Open Now',
  '✨ Handcrafted with Love',
  '🎂 Custom Brownie Cakes',
  '📦 Chennai Delivery',
  '🌿 Quality Ingredients',
  '💛 Made Fresh to Order',
];

// Repeat for seamless loop
const MARQUEE = [...ITEMS, ...ITEMS];

export default function PreOrderBanner() {
  return (
    <div className="bg-gradient-to-r from-chocolate-900 via-mocha to-chocolate-900 py-3.5 overflow-hidden relative">
      {/* Edge fade */}
      <div className="pointer-events-none absolute left-0 top-0 bottom-0 w-20
                      bg-gradient-to-r from-chocolate-900 to-transparent z-10" />
      <div className="pointer-events-none absolute right-0 top-0 bottom-0 w-20
                      bg-gradient-to-l from-chocolate-900 to-transparent z-10" />

      <div className="marquee-track">
        {MARQUEE.map((item, i) => (
          <span
            key={i}
            className="flex items-center gap-3 px-8 text-sm font-medium text-cream whitespace-nowrap"
          >
            {item}
            <span className="text-caramel opacity-60">✦</span>
          </span>
        ))}
      </div>

      {/* Subtle shimmer */}
      <motion.div
        animate={{ x: ['-100%', '200%'] }}
        transition={{ duration: 3.5, repeat: Infinity, ease: 'linear', repeatDelay: 2 }}
        className="pointer-events-none absolute inset-0 w-1/4 bg-gradient-to-r
                   from-transparent via-white/5 to-transparent skew-x-12"
      />
    </div>
  );
}
