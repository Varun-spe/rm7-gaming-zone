'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Star, ShoppingCart } from 'lucide-react';
import Image from 'next/image';
import MagneticButton from './MagneticButton';

const products = [
  { id: 1, name: 'Pro Gaming Station', category: 'PC Gaming', price: '₹100/hr', rating: 5, image: '/gallery/vip-lounge.png' },
  { id: 2, name: 'PS5 Elite Setup', category: 'Console', price: '₹150/hr', rating: 5, image: '/gallery/ps5-setup.png' },
  { id: 3, name: 'VIP Cabin', category: 'Private', price: '₹300/hr', rating: 5, image: 'https://images.unsplash.com/photo-1552820728-8b83bb6b773f?auto=format&fit=crop&q=80&w=400' },
  { id: 4, name: 'Gaming Mouse Pad', category: 'Gear', price: '₹899', rating: 4.8, image: 'https://images.unsplash.com/photo-1615663245857-ac93bb7c39e7?auto=format&fit=crop&q=80&w=400' },
  { id: 5, name: 'Mechanical Keyboard', category: 'Gear', price: '₹3499', rating: 4.9, image: 'https://images.unsplash.com/photo-1511467687858-23d96c32e4ae?auto=format&fit=crop&q=80&w=400' },
  { id: 6, name: 'Pro Gaming Headset', category: 'Gear', price: '₹2999', rating: 4.7, image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&q=80&w=400' },
];

const Showcase = () => {
  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: { staggerChildren: 0.1 }
    }
  };

  const item = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0, transition: { duration: 0.5 } }
  };

  return (
    <section id="showcase" className="py-32 bg-white/[0.01]">
      <div className="container mx-auto px-6">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between mb-20 gap-10">
          <div>
            <span className="uppercase-sub text-neon-green text-[10px] mb-4 block">Store & Booking</span>
            <h2 className="fluid-h2">OUR <span className="text-neon">STATIONS & GEAR</span></h2>
            <p className="text-white/40 mt-4 max-w-lg font-medium">Outfitted with cutting-edge hardware for an uncompromising competitive edge.</p>
          </div>
          <div className="flex flex-wrap gap-4">
            {['ALL', 'STATIONS', 'GEAR'].map((filter) => (
              <MagneticButton key={filter} strength={10}>
                <button className={`px-8 py-3 rounded-full text-[10px] font-black tracking-widest uppercase transition-all ${filter === 'ALL' ? 'bg-neon-green text-black' : 'glass hover:bg-white/5'}`}>
                  {filter}
                </button>
              </MagneticButton>
            ))}
          </div>
        </div>

        <motion.div 
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10"
        >
          {products.map((product) => (
            <motion.div
              key={product.id}
              variants={item}
              className="glass border border-white/5 rounded-[2rem] overflow-hidden group transition-all hover:border-neon-green/30"
            >
              <div className="relative h-72 overflow-hidden">
                <Image 
                  src={product.image} 
                  alt={product.name}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-110"
                  placeholder="blur"
                  blurDataURL="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNkYPhfDwAChwGA60e6kgAAAABJRU5ErkJggg=="
                />
                <div className="absolute top-6 left-6">
                  <span className="px-4 py-1 glass backdrop-blur-xl rounded-full text-[10px] font-black uppercase-sub text-white">
                    {product.category}
                  </span>
                </div>
              </div>
              
              <div className="p-8">
                <div className="flex items-center gap-1 mb-3">
                  {[...Array(5)].map((_, i) => (
                    <Star 
                      key={i} 
                      className={`w-3 h-3 ${i < Math.floor(product.rating) ? 'text-neon-green fill-neon-green' : 'text-white/20'}`} 
                    />
                  ))}
                  <span className="text-[10px] text-white/40 ml-2 font-bold">{product.rating}</span>
                </div>
                
                <h3 className="text-2xl font-black tracking-tighter mb-1 group-hover:text-neon-green transition-colors">{product.name}</h3>
                <p className="text-neon-green font-black text-xl mb-8">{product.price}</p>
                
                <motion.button 
                  whileTap={{ scale: 0.95 }}
                  className="w-full py-4 glass border border-white/10 rounded-2xl flex items-center justify-center gap-3 font-black text-xs tracking-widest uppercase group-hover:bg-neon-green group-hover:text-black transition-all group-hover:shadow-[0_0_20px_rgba(0,255,65,0.3)]"
                >
                  <ShoppingCart className="w-4 h-4" />
                  ADD TO CART
                </motion.button>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default Showcase;
