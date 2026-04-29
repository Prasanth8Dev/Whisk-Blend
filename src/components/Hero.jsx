'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';

function addRipple(e) {
  const btn = e.currentTarget;
  const circle = document.createElement('span');
  const diameter = Math.max(btn.clientWidth, btn.clientHeight);
  const radius = diameter / 2;
  const rect = btn.getBoundingClientRect();
  circle.style.cssText = `width:${diameter}px;height:${diameter}px;left:${e.clientX - rect.left - radius}px;top:${e.clientY - rect.top - radius}px;`;
  circle.classList.add('ripple');
  btn.querySelector('.ripple')?.remove();
  btn.appendChild(circle);
}

const fadeUp = (delay = 0) => ({
  initial:    { opacity: 0, y: 40 },
  animate:    { opacity: 1, y: 0  },
  transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1], delay },
});

const STATS = [
  { value: '500+', label: 'Happy Customers' },
  { value: '20+',  label: 'Flavour Variants' },
  { value: '100%', label: 'Homemade Love'   },
];

export default function Hero() {
  const scrollTo = (id) => {
    document.querySelector(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
    >
      {/* Background image */}
      <div className="absolute inset-0 z-0">
        <Image
          src="https://images.unsplash.com/photo-1606313564200-e75d5e30476c?w=1920&q=80"
          alt="Decadent homemade brownies"
          fill
          priority
          className="object-cover object-center"
          sizes="100vw"
        />
        {/* Dark gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-b from-chocolate-900/80 via-chocolate-900/65 to-chocolate-900/90" />
        {/* Warm bottom gradient */}
        <div className="absolute bottom-0 left-0 right-0 h-40 bg-gradient-to-t from-cream to-transparent" />
      </div>

      {/* Decorative blobs */}
      <motion.div
        animate={{ scale: [1, 1.08, 1], opacity: [0.12, 0.2, 0.12] }}
        transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute top-24 right-16 w-72 h-72 rounded-full bg-caramel blur-3xl pointer-events-none"
      />
      <motion.div
        animate={{ scale: [1, 1.1, 1], opacity: [0.08, 0.16, 0.08] }}
        transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut', delay: 2 }}
        className="absolute bottom-40 left-12 w-56 h-56 rounded-full bg-blush blur-3xl pointer-events-none"
      />

      {/* Content */}
      <div className="relative z-10 max-w-5xl mx-auto px-6 text-center">
        {/* Badge */}
        <motion.div {...fadeUp(0.1)}>
          <span className="inline-flex items-center gap-2 bg-caramel/20 backdrop-blur-sm border border-caramel/40
                           text-caramel text-xs font-semibold tracking-widest uppercase
                           px-5 py-2 rounded-full mb-6">
            <span className="w-1.5 h-1.5 rounded-full bg-caramel animate-pulse" />
            Chennai · Homemade · Pre-Orders Only
          </span>
        </motion.div>

        {/* Headline */}
        <motion.h1
          {...fadeUp(0.25)}
          className="heading-serif text-5xl md:text-7xl lg:text-8xl text-white mb-4 leading-none"
        >
          Whisk &amp;{' '}
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-caramel via-wheat to-blush">
            Blend
          </span>
        </motion.h1>

        <motion.p
          {...fadeUp(0.4)}
          className="text-lg md:text-2xl text-cream/80 font-light max-w-2xl mx-auto mb-3 leading-relaxed"
        >
          Handcrafted with love,{' '}
          <span className="italic text-blush">baked to perfection</span>
        </motion.p>

        <motion.p
          {...fadeUp(0.5)}
          className="text-sm md:text-base text-cream/55 max-w-lg mx-auto mb-10"
        >
          Rich, fudgy, and made from scratch — every brownie tells a story.
          Order yours today and experience pure chocolate bliss.
        </motion.p>

        {/* CTAs */}
        <motion.div
          {...fadeUp(0.65)}
          className="flex flex-col sm:flex-row gap-4 justify-center items-center"
        >
          <motion.button
            whileHover={{ scale: 1.06 }}
            whileTap={{ scale: 0.97 }}
            onClick={(e) => { addRipple(e); scrollTo('#order'); }}
            className="ripple-btn btn-glow bg-caramel hover:bg-mocha text-white
                       font-semibold text-base px-8 py-4 rounded-full
                       transition-colors duration-300 flex items-center gap-2 shadow-warm-lg"
          >
            🍫 Pre-Order Now
            <motion.span
              animate={{ x: [0, 4, 0] }}
              transition={{ duration: 1.2, repeat: Infinity }}
            >
              →
            </motion.span>
          </motion.button>

          <motion.button
            whileHover={{ scale: 1.04, backgroundColor: 'rgba(255,248,239,0.15)' }}
            whileTap={{ scale: 0.97 }}
            onClick={() => scrollTo('#menu')}
            className="text-white border border-white/40 hover:border-white/70
                       font-medium text-base px-8 py-4 rounded-full
                       transition-all duration-300 backdrop-blur-sm"
          >
            Explore Menu ↓
          </motion.button>
        </motion.div>

        {/* Stats */}
        <motion.div
          {...fadeUp(0.8)}
          className="mt-16 flex flex-wrap justify-center gap-8 md:gap-16"
        >
          {STATS.map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0  }}
              transition={{ delay: 0.9 + i * 0.12 }}
              className="text-center"
            >
              <p className="heading-serif text-3xl md:text-4xl text-caramel">{stat.value}</p>
              <p className="text-cream/60 text-xs uppercase tracking-wider mt-1">{stat.label}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.4 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 cursor-pointer"
        onClick={() => scrollTo('#about')}
      >
        <span className="text-cream/40 text-xs tracking-widest uppercase">Scroll</span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.5, repeat: Infinity }}
          className="w-5 h-8 rounded-full border border-cream/30 flex items-start justify-center pt-2"
        >
          <div className="w-1 h-2 rounded-full bg-cream/60" />
        </motion.div>
      </motion.div>
    </section>
  );
}
