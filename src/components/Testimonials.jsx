'use client';

import { useRef, useState } from 'react';
import { motion, useInView, AnimatePresence } from 'framer-motion';

const REVIEWS = [
  {
    id: 1,
    name: 'Priya Raghunathan',
    location: 'Adyar, Chennai',
    rating: 5,
    text: 'The salted caramel brownies are absolutely divine! I ordered for my husband\'s birthday and the whole family was blown away. Will definitely order again.',
    avatar: 'PR',
    color: 'bg-rose-200 text-rose-800',
  },
  {
    id: 2,
    name: 'Karthik Sundar',
    location: 'Anna Nagar, Chennai',
    rating: 5,
    text: 'As a chocolate snob, I\'m incredibly picky. These brownies are the real deal — deep flavour, perfect texture, beautiful presentation. Whisk & Blend is the best.',
    avatar: 'KS',
    color: 'bg-amber-200 text-amber-800',
  },
  {
    id: 3,
    name: 'Meera Krishnamurthy',
    location: 'Velachery, Chennai',
    rating: 5,
    text: 'Ordered the gift box for Diwali and everyone was obsessed. The packaging is so pretty and the brownies tasted even better than they looked!',
    avatar: 'MK',
    color: 'bg-violet-200 text-violet-800',
  },
  {
    id: 4,
    name: 'Arun Selvam',
    location: 'T. Nagar, Chennai',
    rating: 5,
    text: 'The Nutella stuffed brownie is criminally good. I\'ve ordered five times already and every batch is consistent. These people take their craft seriously.',
    avatar: 'AS',
    color: 'bg-green-200 text-green-800',
  },
  {
    id: 5,
    name: 'Deepika Nair',
    location: 'Nungambakkam, Chennai',
    rating: 5,
    text: 'I was hesitant about a brownie cake but it was absolutely stunning. My daughter\'s birthday was extra special. Thank you Whisk & Blend!',
    avatar: 'DN',
    color: 'bg-sky-200 text-sky-800',
  },
  {
    id: 6,
    name: 'Rahul Venkatesh',
    location: 'Porur, Chennai',
    rating: 5,
    text: 'Late-night craving hit and I placed a pre-order. Fresh delivery next morning and they tasted incredible. Worth every rupee!',
    avatar: 'RV',
    color: 'bg-orange-200 text-orange-800',
  },
];

function StarRating({ count }) {
  return (
    <div className="flex gap-0.5">
      {Array.from({ length: count }).map((_, i) => (
        <span key={i} className="text-caramel text-base">★</span>
      ))}
    </div>
  );
}

function ReviewCard({ review, delay }) {
  const ref    = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-60px' });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 40 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1], delay }}
      whileHover={{ y: -4, boxShadow: '0 12px 40px rgba(61,28,0,0.18)' }}
      className="bg-white rounded-2xl p-6 shadow-warm flex flex-col gap-4"
    >
      {/* Quote mark */}
      <span className="text-5xl leading-none text-caramel/20 font-serif">"</span>

      <StarRating count={review.rating} />

      <p className="text-mocha/80 text-sm leading-relaxed -mt-2 flex-1">
        {review.text}
      </p>

      <div className="flex items-center gap-3 pt-2 border-t border-beige">
        <div className={`w-10 h-10 rounded-full flex items-center justify-center
                         font-bold text-sm flex-shrink-0 ${review.color}`}>
          {review.avatar}
        </div>
        <div>
          <p className="font-semibold text-chocolate-900 text-sm">{review.name}</p>
          <p className="text-mocha/50 text-xs">{review.location}</p>
        </div>
      </div>
    </motion.div>
  );
}

export default function Testimonials() {
  const headerRef    = useRef(null);
  const headerInView = useInView(headerRef, { once: true, margin: '-60px' });

  return (
    <section id="reviews" className="py-24 md:py-32 bg-cream">
      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <motion.div
          ref={headerRef}
          initial={{ opacity: 0, y: 40 }}
          animate={headerInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.75 }}
          className="text-center mb-16"
        >
          <span className="text-caramel text-xs font-semibold tracking-widest uppercase">Love Notes</span>
          <h2 className="heading-serif text-4xl md:text-5xl text-chocolate-900 mt-3">
            What Our{' '}
            <span className="text-caramel italic">Brownie Lovers</span>
            {' '}Say
          </h2>
          <p className="text-mocha/70 mt-4 max-w-xl mx-auto text-base">
            Don't take our word for it — here's what Chennai's brownie community has to say.
          </p>
          <div className="w-16 h-1 bg-gradient-to-r from-caramel to-blush rounded mx-auto mt-5" />

          {/* Aggregate rating */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={headerInView ? { opacity: 1, scale: 1 } : {}}
            transition={{ delay: 0.3 }}
            className="inline-flex items-center gap-3 bg-beige rounded-full px-6 py-3 mt-6"
          >
            <span className="text-caramel text-xl font-bold">5.0</span>
            <StarRating count={5} />
            <span className="text-mocha/60 text-sm">from 200+ reviews</span>
          </motion.div>
        </motion.div>

        {/* Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {REVIEWS.map((r, i) => (
            <ReviewCard key={r.id} review={r} delay={i * 0.1} />
          ))}
        </div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={headerInView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.6 }}
          className="text-center mt-12"
        >
          <p className="text-mocha/60 text-sm mb-4">
            Join hundreds of happy customers across Chennai
          </p>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.97 }}
            onClick={() => document.querySelector('#order')?.scrollIntoView({ behavior: 'smooth' })}
            className="bg-chocolate-900 hover:bg-caramel text-cream font-semibold
                       px-8 py-3 rounded-full transition-colors duration-300"
          >
            Place Your First Order →
          </motion.button>
        </motion.div>
      </div>
    </section>
  );
}
