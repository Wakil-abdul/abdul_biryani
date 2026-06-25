import React from 'react';
import { Flame, Star, ShieldCheck, Clock, Award, Users } from 'lucide-react';
import { motion } from 'motion/react';

interface HeroProps {
  onExploreMenu: () => void;
  onAboutClick: () => void;
}

export default function Hero({ onExploreMenu, onAboutClick }: HeroProps) {
  return (
    <div className="relative overflow-hidden bg-neutral-950 text-white min-h-[90vh] flex items-center">
      {/* Decorative Warm Backdrops */}
      <div className="absolute top-1/4 -left-32 w-96 h-96 bg-brand-orange/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-1/4 -right-32 w-96 h-96 bg-brand-amber/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-red-900/5 rounded-full blur-3xl pointer-events-none" />

      {/* Grid Pattern Overlay */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#262626_1px,transparent_1px),linear-gradient(to_bottom,#262626_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_50%,#000_70%,transparent_100%)] opacity-30 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 relative z-10 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Hero Left Content */}
          <div className="lg:col-span-7 flex flex-col justify-center space-y-8 text-center lg:text-left">
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center space-x-2 bg-neutral-900/90 border border-orange-500/30 px-3 py-1.5 rounded-full self-center lg:self-start shadow-md"
            >
              <span className="flex h-2 w-2 rounded-full bg-brand-orange animate-ping" />
              <span className="text-xs font-semibold tracking-wider uppercase text-brand-amber flex items-center">
                <Flame className="w-3.5 h-3.5 mr-1 fill-brand-orange" /> Authentic Dum Handi cooked
              </span>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="space-y-4"
            >
              <h1 className="text-4xl sm:text-5xl lg:text-6.5xl font-serif font-extrabold tracking-tight leading-tight">
                Taste the Emperor’s <br />
                <span className="bg-gradient-to-r from-brand-amber via-brand-orange to-red-500 bg-clip-text text-transparent italic font-normal">
                  Royal Masterpiece
                </span>
              </h1>
              <p className="text-neutral-400 text-base sm:text-lg max-w-xl mx-auto lg:mx-0 font-normal leading-relaxed">
                Slow-cooked for over 6 hours in sealed clay pots (handis) over active charcoal embers. Master Chef Abdul brings you the royal flavors of pure saffron, ghee-crisp onions, and pristine basmati rice.
              </p>
            </motion.div>

            {/* CTA Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4"
            >
              <button
                onClick={onExploreMenu}
                className="w-full sm:w-auto px-8 py-4 bg-gradient-to-r from-brand-orange to-brand-amber text-neutral-950 font-display font-extrabold text-sm tracking-wider uppercase rounded-xl hover:shadow-xl hover:shadow-orange-500/20 active:scale-[0.98] transition-all duration-300 cursor-pointer flex items-center justify-center space-x-2"
              >
                <span>Order Royal Menu</span>
              </button>
              <button
                onClick={onAboutClick}
                className="w-full sm:w-auto px-8 py-4 bg-neutral-900 border border-neutral-700/80 text-white font-display font-extrabold text-sm tracking-wider uppercase rounded-xl hover:bg-neutral-800 hover:border-brand-amber active:scale-[0.98] transition-all duration-300 cursor-pointer flex items-center justify-center space-x-2"
              >
                <span>Discover Our Story</span>
              </button>
            </motion.div>

            {/* Quick Metrics */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="grid grid-cols-3 gap-4 pt-4 border-t border-neutral-800/80 max-w-md mx-auto lg:mx-0"
            >
              <div className="text-center lg:text-left">
                <span className="block text-2xl sm:text-3xl font-display font-black text-brand-amber">4.9</span>
                <span className="text-[11px] text-neutral-400 uppercase tracking-widest font-semibold flex items-center justify-center lg:justify-start mt-1">
                  <Star className="w-3.5 h-3.5 mr-1 text-brand-orange fill-brand-orange" /> 12K+ Reviews
                </span>
              </div>
              <div className="text-center lg:text-left">
                <span className="block text-2xl sm:text-3xl font-display font-black text-brand-orange">25 min</span>
                <span className="text-[11px] text-neutral-400 uppercase tracking-widest font-semibold flex items-center justify-center lg:justify-start mt-1">
                  <Clock className="w-3.5 h-3.5 mr-1 text-brand-orange" /> Fast Delivery
                </span>
              </div>
              <div className="text-center lg:text-left">
                <span className="block text-2xl sm:text-3xl font-display font-black text-brand-amber">100%</span>
                <span className="text-[11px] text-neutral-400 uppercase tracking-widest font-semibold flex items-center justify-center lg:justify-start mt-1">
                  <ShieldCheck className="w-3.5 h-3.5 mr-1 text-brand-orange" /> Halal & Ghee
                </span>
              </div>
            </motion.div>
          </div>

          {/* Hero Right Graphic */}
          <div className="lg:col-span-5 relative flex items-center justify-center mt-8 lg:mt-0">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="relative w-full max-w-sm sm:max-w-md aspect-square rounded-3xl overflow-hidden shadow-2xl border-2 border-orange-500/30 group bg-neutral-900"
            >
              {/* Saffron Splash Effect overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-neutral-950 via-neutral-950/20 to-transparent z-10" />
              
              <img
                src="https://images.unsplash.com/photo-1633945274405-b6c8069047b0?auto=format&fit=crop&q=80&w=800"
                alt="Chef Abdul Special Biryani"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                referrerPolicy="no-referrer"
              />

              {/* Float Card */}
              <div className="absolute bottom-6 left-6 right-6 z-20 bg-neutral-950/90 border border-neutral-800/80 backdrop-blur-md p-4 rounded-2xl flex items-center justify-between">
                <div>
                  <h3 className="font-display font-extrabold text-sm text-white">Shahi Dum Handi Mutton</h3>
                  <p className="text-xs text-neutral-400 mt-1">Saffron infused, cardamom-rich</p>
                </div>
                <div className="bg-brand-orange text-neutral-950 font-display font-black text-xs px-3 py-1.5 rounded-lg">
                  ₹480
                </div>
              </div>

              {/* Floating Chef Badge */}
              <div className="absolute -top-4 -right-4 z-20 bg-gradient-to-r from-red-600 to-brand-orange text-white text-[11px] font-bold tracking-widest uppercase px-4 py-2 rounded-xl shadow-lg flex items-center">
                <Award className="w-4 h-4 mr-1.5" /> Chef Special
              </div>
            </motion.div>
          </div>

        </div>
      </div>
    </div>
  );
}
