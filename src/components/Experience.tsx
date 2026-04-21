'use client';

import React from 'react';
import { motion } from 'framer-motion';
import Image from 'next/image';

const Experience = () => {
  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2
      }
    }
  };

  const item = {
    hidden: { opacity: 0, y: 40 },
    show: { opacity: 1, y: 0, transition: { duration: 0.8 } }
  };

  return (
    <section id="experience" className="py-20 md:py-32 relative overflow-hidden bg-black">
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-neon-green/30 to-transparent" />
      
      <div className="container mx-auto px-6">
        <div className="text-center mb-16 md:mb-24">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <span className="uppercase-sub text-neon-green text-[9px] md:text-[10px] mb-4 block">Authentic Vibe</span>
            <h2 className="fluid-h2 mb-6">
              FEEL THE <span className="text-neon">ATMOSPHERE</span>
            </h2>
            <p className="text-white/40 max-w-2xl mx-auto text-sm md:text-lg font-medium px-4">
              Step into a space engineered for focus and immersion. 
              Actual glimpses into our premium lounge at Tolichowki.
            </p>
          </motion.div>
        </div>

        <motion.div 
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-50px" }}
          className="grid grid-cols-1 lg:grid-cols-3 gap-8 md:gap-10"
        >
          {/* Main Lounge View */}
          <motion.div
            variants={item}
            className="lg:col-span-2 relative h-[350px] md:h-[600px] rounded-[1.5rem] md:rounded-[2rem] overflow-hidden group glass border border-white/10"
          >
            <Image 
              src="/gallery/vip-lounge.png" 
              alt="VIP Lounge"
              fill
              className="object-cover transition-transform duration-1000 group-hover:scale-105"
              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 66vw, 50vw"
              placeholder="blur"
              blurDataURL="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNkYPhfDwAChwGA60e6kgAAAABJRU5ErkJggg=="
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent opacity-90" />
            <div className="absolute bottom-6 md:bottom-10 left-6 md:left-10 right-6 md:right-10">
              <span className="px-3 py-1 glass rounded-full text-[8px] md:text-[10px] uppercase-sub text-neon-green mb-4 md:mb-6 inline-block">UNRIVALED COMFORT</span>
              <h3 className="text-2xl md:text-4xl font-black tracking-tighter mb-2">VIP CONSOLE LOUNGE</h3>
              <p className="text-white/50 text-xs md:text-sm font-medium">Custom ergonomic seating paired with high-fidelity soundscapes.</p>
            </div>
          </motion.div>

          {/* Side Column */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-8 md:gap-10">
            {/* PS5 Setup */}
            <motion.div
              variants={item}
              className="relative h-[250px] md:h-[280px] rounded-[1.5rem] md:rounded-[2rem] overflow-hidden group glass border border-white/10"
            >
              <Image 
                src="/gallery/ps5-setup.png" 
                alt="PS5 Elite Setup"
                fill
                className="object-cover transition-transform duration-1000 group-hover:scale-110"
                sizes="(max-width: 768px) 100vw, 33vw"
                placeholder="blur"
                blurDataURL="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNkYPhfDwAChwGA60e6kgAAAABJRU5ErkJggg=="
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-transparent to-transparent" />
              <div className="absolute bottom-6 md:bottom-8 left-6 md:left-8">
                <h4 className="text-xl md:text-2xl font-black tracking-tighter">PS5 ELITE STATIONS</h4>
              </div>
            </motion.div>

            {/* Ambience Poster */}
            <motion.div
              variants={item}
              className="relative h-[250px] md:h-[280px] rounded-[1.5rem] md:rounded-[2rem] overflow-hidden group glass border border-white/10"
            >
              <Image 
                src="/gallery/ambience.png" 
                alt="Ambience"
                fill
                className="object-cover transition-transform duration-1000 group-hover:scale-110"
                sizes="(max-width: 768px) 100vw, 33vw"
                placeholder="blur"
                blurDataURL="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNkYPhfDwAChwGA60e6kgAAAABJRU5ErkJggg=="
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-transparent to-transparent" />
              <div className="absolute bottom-6 md:bottom-8 left-6 md:left-8">
                <h4 className="text-xl md:text-2xl font-black tracking-tighter">CURATED AESTHETICS</h4>
              </div>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Experience;
