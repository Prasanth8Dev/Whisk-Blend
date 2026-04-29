'use client';

import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import Image from 'next/image';

const FEATURES = [
  { icon: '🥚', title: 'Farm-Fresh Ingredients', desc: 'Only the finest locally sourced eggs, butter, and Belgian chocolate.' },
  { icon: '❤️', title: 'Made with Heart',         desc: 'Every batch is mixed, poured, and baked by hand — never factory-made.' },
  { icon: '🎁', title: 'Gift-Ready Packaging',    desc: 'Beautiful, minimal packaging that makes every box feel special.' },
  { icon: '🚚', title: 'Fresh & On-Time',          desc: 'Your order is baked fresh and delivered across Chennai within 24–48 hrs.' },
];

function FadeInWhenVisible({ children, delay = 0 }) {
  const ref    = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });
  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 40 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1], delay }}
    >
      {children}
    </motion.div>
  );
}

export default function About() {
  const imgRef    = useRef(null);
  const imgInView = useInView(imgRef, { once: true, margin: '-80px' });

  return (
    <section id="about" className="py-24 md:py-32 bg-cream overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <FadeInWhenVisible>
          <div className="text-center mb-16">
            <span className="text-caramel text-xs font-semibold tracking-widest uppercase">Our Story</span>
            <h2 className="heading-serif text-4xl md:text-5xl text-chocolate-900 mt-3">
              A Labour of{' '}
              <span className="text-caramel italic">Pure Love</span>
            </h2>
            <div className="w-16 h-1 bg-gradient-to-r from-caramel to-blush rounded mx-auto mt-5" />
          </div>
        </FadeInWhenVisible>

        {/* Two-column layout */}
        <div className="grid md:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Image */}
          <motion.div
            ref={imgRef}
            initial={{ opacity: 0, x: -60 }}
            animate={imgInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
            className="relative"
          >
            <div className="relative rounded-3xl overflow-hidden aspect-[4/5] shadow-warm-lg">
              <Image
                src="https://images.unsplash.com/photo-1558961363-fa8fdf82db35?w=800&q=80"
                alt="Baking homemade brownies with care"
                fill
                className="object-cover card-img"
                sizes="(max-width: 768px) 100vw, 50vw"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-chocolate-900/30 to-transparent" />
            </div>

            {/* Floating card */}
            <motion.div
              initial={{ opacity: 0, scale: 0.85, y: 20 }}
              animate={imgInView ? { opacity: 1, scale: 1, y: 0 } : {}}
              transition={{ delay: 0.4, duration: 0.6, ease: 'backOut' }}
              className="absolute -bottom-6 -right-4 md:-right-8 bg-white rounded-2xl
                         shadow-warm-lg px-6 py-4 flex items-center gap-4"
            >
              <span className="text-4xl">🍫</span>
              <div>
                <p className="heading-serif text-2xl text-chocolate-900">500+</p>
                <p className="text-xs text-mocha/70 font-medium">Happy Customers</p>
              </div>
            </motion.div>

            {/* Decorative circle */}
            <div className="absolute -top-6 -left-6 w-24 h-24 rounded-full border-4
                            border-beige bg-cream hidden md:block" />
          </motion.div>

          {/* Text */}
          <div className="space-y-6">
            <FadeInWhenVisible delay={0.1}>
              <h3 className="heading-serif text-3xl md:text-4xl text-chocolate-900 leading-snug">
                From Our Kitchen<br />
                <span className="text-caramel">to Your Doorstep</span>
              </h3>
            </FadeInWhenVisible>

            <FadeInWhenVisible delay={0.2}>
              <p className="text-mocha/80 text-base leading-relaxed">
                Whisk &amp; Blend was born out of a simple belief — that the best things in life
                are made with patience, quality, and an awful lot of chocolate. What started as a
                weekend hobby in our Chennai kitchen has grown into a community of brownie lovers
                who trust us to make every celebration, gifting moment, and Tuesday afternoon
                a little more delicious.
              </p>
            </FadeInWhenVisible>

            <FadeInWhenVisible delay={0.3}>
              <p className="text-mocha/80 text-base leading-relaxed">
                We believe brownies deserve the same care as any fine pastry. No shortcuts,
                no mixes — just real butter, premium Belgian chocolate, free-range eggs, and
                a whole lot of love stirred in at every step.
              </p>
            </FadeInWhenVisible>

            {/* Feature grid */}
            <FadeInWhenVisible delay={0.4}>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4">
                {FEATURES.map((f) => (
                  <motion.div
                    key={f.title}
                    whileHover={{ y: -3 }}
                    className="bg-beige/60 hover:bg-beige rounded-2xl p-4
                               transition-colors duration-300 cursor-default"
                  >
                    <span className="text-2xl">{f.icon}</span>
                    <h4 className="font-semibold text-chocolate-900 mt-2 mb-1 text-sm">{f.title}</h4>
                    <p className="text-xs text-mocha/70 leading-relaxed">{f.desc}</p>
                  </motion.div>
                ))}
              </div>
            </FadeInWhenVisible>
          </div>
        </div>
      </div>
    </section>
  );
}
