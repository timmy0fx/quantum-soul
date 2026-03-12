'use client';

import React from 'react';
import Image from 'next/image';
import { motion } from 'framer-motion';

const PRODUCTS = [
  { id: 1, name: 'Quantum Core Hoodie', price: 65, image: '/assets/img/merch_hoodie.png', tag: 'Limited Edition' },
  { id: 2, name: 'Mandelbrot Tee', price: 35, image: '/assets/img/merch_hoodie.png', tag: 'Eco-Cotton' }, // Reusing hoodie for now
  { id: 3, name: 'Sacred Orb Sticker Pack', price: 15, image: '/assets/img/merch_hoodie.png', tag: 'Holographic' },
];

export default function Shop() {
  const [addedItems, setAddedItems] = React.useState<number[]>([]);

  const handleAddToCart = (id: number) => {
    setAddedItems(prev => [...prev, id]);
    setTimeout(() => {
      setAddedItems(prev => prev.filter(item => item !== id));
    }, 2000);
  };

  return (
    <section id="shop" className="section-gap section-pad max-w-[1400px] mx-auto section-fade-in section-divider group/shop">
      <div className="section-header">
        <span className="section-tag">// The Forge</span>
        <h2 className="section-title">Physical <span>Artifacts</span></h2>
        <div className="section-line"></div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
        {PRODUCTS.map((product) => {
          const isAdded = addedItems.includes(product.id);
          return (
            <motion.div 
              key={product.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="group relative"
            >
              <div className="relative aspect-[4/5] bg-bg-deep/50 rounded-2xl overflow-hidden border border-white/5 transition-all duration-700 group-hover:border-tq/30 group-hover:shadow-[0_0_40px_rgba(0,255,231,0.1)]">
                {/* Product Image */}
                <div className="absolute inset-0 transition-transform duration-1000 group-hover:scale-110">
                  <Image 
                    src={product.image} 
                    alt={product.name} 
                    fill 
                    className="object-cover opacity-80 group-hover:opacity-100 transition-opacity"
                  />
                </div>

                {/* Overlay / Glassmorphism */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent opacity-80"></div>
                
                <div className="absolute top-4 left-4">
                  <span className="bg-tq/20 backdrop-blur-md border border-tq/30 text-tq font-code text-[0.55rem] px-2.5 py-1 rounded-[3px] uppercase tracking-widest">
                    {product.tag}
                  </span>
                </div>

                <div className="absolute bottom-0 left-0 w-full p-5 transform translate-y-2 group-hover:translate-y-0 transition-transform duration-500">
                  <h3 className="font-display text-[1.1rem] font-bold text-white mb-1.5 leading-tight">{product.name}</h3>
                  <div className="flex items-center justify-between gap-3 flex-wrap">
                    <span className="text-tq font-display text-lg font-black">${product.price}</span>
                    <button 
                      onClick={() => handleAddToCart(product.id)}
                      className={`py-1.5 px-4 rounded-[3px] font-code text-[0.6rem] uppercase tracking-widest transition-all duration-300 backdrop-blur-md border shrink-0 ${isAdded ? 'bg-tq text-black border-tq' : 'bg-white/10 hover:bg-tq text-white hover:text-black border-white/10'}`}
                    >
                      {isAdded ? 'Added ✓' : 'Add to Cart'}
                    </button>
                  </div>
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>

      <div className="mt-20 text-center">
        <div className="inline-block p-1 rounded-2xl bg-gradient-to-r from-tq via-mg to-cv">
          <button className="bg-bg-deep px-10 py-4 rounded-[calc(rem(1)-px)] font-display text-xs font-bold tracking-[0.4em] uppercase hover:bg-transparent transition-all duration-500">
            View All Artifacts
          </button>
        </div>
        <p className="mt-6 text-[0.6rem] font-code text-text-dim/40 tracking-widest uppercase">Global Transmission via Printful & Etsy</p>
      </div>
    </section>
  );
}
