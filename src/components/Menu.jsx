'use client';

import { useRef, useState } from 'react';
import { motion, useInView } from 'framer-motion';
import Image from 'next/image';

const CATEGORIES = ['All', 'Classic', 'Premium', 'Gifting', 'Seasonal'];

const PRODUCTS = [
  {
    id: 1,
    name: 'Classic Fudge Brownie',
    category: 'Classic',
    desc: 'Our signature dense, ultra-fudgy brownie — crispy top, gooey centre. Pure bliss in every bite.',
    price: '₹180',
    unit: 'per piece',
    tag: 'Bestseller',
    img: 'https://images.unsplash.com/photo-1624353365286-3f8d62daad51?w=600&q=80',
  },
  {
    id: 2,
    name: 'Belgian Dark Chocolate',
    category: 'Premium',
    desc: 'Made with 70% Belgian dark chocolate. Rich, intense, and impossibly smooth.',
    price: '₹220',
    unit: 'per piece',
    tag: 'Premium',
    img: 'https://images.unsplash.com/photo-1606313564200-e75d5e30476c?w=600&q=80',
  },
  {
    id: 3,
    name: 'Salted Caramel Swirl',
    category: 'Premium',
    desc: 'Ribbons of buttery caramel and a sprinkle of sea salt folded into our fudge base.',
    price: '₹240',
    unit: 'per piece',
    tag: 'Fan Favourite',
    img: 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=600&q=80',
  },
  {
    id: 4,
    name: 'Nutella Stuffed',
    category: 'Premium',
    desc: 'A molten Nutella core hidden inside our classic brownie — a delightful surprise.',
    price: '₹260',
    unit: 'per piece',
    tag: 'Must Try',
    img: 'https://images.unsplash.com/photo-1564355808539-22fda35bed7e?w=600&q=80',
  },
  {
    id: 5,
    name: 'Brownie Gift Box (6 pcs)',
    category: 'Gifting',
    desc: 'Six assorted premium brownies in a beautiful keepsake box. Perfect for every occasion.',
    price: '₹1,200',
    unit: 'per box',
    tag: 'Gift Ready',
    img: 'https://images.unsplash.com/photo-1559622214-f8a9850965bb?w=600&q=80',
  },
  {
    id: 6,
    name: 'Brownie Celebration Cake',
    category: 'Gifting',
    desc: 'A towering brownie cake layered with ganache and salted caramel. Custom messages welcome.',
    price: '₹2,400',
    unit: 'per cake',
    tag: 'Custom',
    img: 'https://images.unsplash.com/photo-1571115177098-24ec42ed204d?w=600&q=80',
  },
  {
    id: 7,
    name: 'Espresso Walnut',
    category: 'Classic',
    desc: 'A coffee-infused brownie studded with crunchy walnuts. Morning treat perfected.',
    price: '₹200',
    unit: 'per piece',
    tag: 'New',
    img: 'https://images.unsplash.com/photo-1588195538326-c5b1e9f80a1b?w=600&q=80',
  },
  {
    id: 8,
    name: 'Festive Dry Fruit Box',
    category: 'Seasonal',
    desc: 'Seasonal special: brownies loaded with cashews, almonds, and rose petals. Limited batches.',
    price: '₹1,600',
    unit: 'per box',
    tag: 'Limited',
    img: 'https://images.unsplash.com/photo-1563729784474-d77dbb933a9e?w=600&q=80',
  },
];

const TAG_COLORS = {
  Bestseller:    'bg-caramel     text-white',
  Premium:       'bg-chocolate-900 text-cream',
  'Fan Favourite':'bg-blush      text-chocolate-900',
  'Must Try':    'bg-mocha       text-white',
  'Gift Ready':  'bg-green-700   text-white',
  Custom:        'bg-violet-700  text-white',
  New:           'bg-sky-600     text-white',
  Limited:       'bg-red-700     text-white',
};

function ProductCard({ product, delay }) {
  const ref    = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-60px' });

  const scrollToOrder = () => {
    document.querySelector('#order')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 50 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1], delay }}
      className="product-card group"
    >
      {/* Image */}
      <div className="relative h-52 overflow-hidden">
        <Image
          src={product.img}
          alt={product.name}
          fill
          className="object-cover card-img"
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
        />
        {/* Gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-transparent
                        opacity-0 group-hover:opacity-100 transition-opacity duration-400" />
        {/* Tag */}
        <span className={`absolute top-3 left-3 text-xs font-bold px-3 py-1 rounded-full ${TAG_COLORS[product.tag] || 'bg-beige text-chocolate-900'}`}>
          {product.tag}
        </span>
      </div>

      {/* Body */}
      <div className="p-5">
        <h3 className="heading-serif text-lg text-chocolate-900 mb-1">{product.name}</h3>
        <p className="text-mocha/70 text-sm leading-relaxed mb-4">{product.desc}</p>

        <div className="flex items-center justify-between mt-auto">
          <div>
            <span className="text-xl font-bold text-caramel">{product.price}</span>
            <span className="text-xs text-mocha/50 ml-1">{product.unit}</span>
          </div>
          <motion.button
            whileHover={{ scale: 1.06 }}
            whileTap={{ scale: 0.95 }}
            onClick={scrollToOrder}
            className="bg-chocolate-900 hover:bg-caramel text-white text-xs font-semibold
                       px-4 py-2 rounded-full transition-colors duration-300"
          >
            Order Now
          </motion.button>
        </div>
      </div>
    </motion.div>
  );
}

export default function Menu() {
  const [active, setActive] = useState('All');
  const titleRef    = useRef(null);
  const titleInView = useInView(titleRef, { once: true, margin: '-60px' });

  const filtered = active === 'All'
    ? PRODUCTS
    : PRODUCTS.filter((p) => p.category === active);

  return (
    <section id="menu" className="py-24 md:py-32 bg-beige/40">
      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <motion.div
          ref={titleRef}
          initial={{ opacity: 0, y: 40 }}
          animate={titleInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.75 }}
          className="text-center mb-12"
        >
          <span className="text-caramel text-xs font-semibold tracking-widest uppercase">The Menu</span>
          <h2 className="heading-serif text-4xl md:text-5xl text-chocolate-900 mt-3">
            Our <span className="text-caramel italic">Chocolate</span> Universe
          </h2>
          <p className="text-mocha/70 mt-4 max-w-xl mx-auto text-base">
            Every recipe is developed over dozens of test batches to achieve that perfect texture —
            crackling top, dense fudgy middle.
          </p>
          <div className="w-16 h-1 bg-gradient-to-r from-caramel to-blush rounded mx-auto mt-5" />
        </motion.div>

        {/* Category filter */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={titleInView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.2 }}
          className="flex flex-wrap justify-center gap-3 mb-12"
        >
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              onClick={() => setActive(cat)}
              className={`px-5 py-2 rounded-full text-sm font-medium transition-all duration-300 ${
                active === cat
                  ? 'bg-chocolate-900 text-cream shadow-warm'
                  : 'bg-white text-mocha hover:bg-beige border border-beige'
              }`}
            >
              {cat}
            </button>
          ))}
        </motion.div>

        {/* Grid */}
        <motion.div
          layout
          className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6"
        >
          {filtered.map((p, i) => (
            <ProductCard key={p.id} product={p} delay={i * 0.08} />
          ))}
        </motion.div>

        {/* Bottom note */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={titleInView ? { opacity: 1 } : {}}
          transition={{ delay: 0.5 }}
          className="text-center text-sm text-mocha/50 mt-10 italic"
        >
          * All prices are inclusive of packaging. Custom flavours available on request.
        </motion.p>
      </div>
    </section>
  );
}
