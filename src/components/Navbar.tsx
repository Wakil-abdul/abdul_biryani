import React, { useState } from 'react';
import { ShoppingBag, Menu as Hamburger, X, Flame, MessageSquare, Utensils, Info, Phone } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface NavbarProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
  cartCount: number;
  onCartToggle: () => void;
}

export default function Navbar({ activeTab, setActiveTab, cartCount, onCartToggle }: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navLinks = [
    { id: 'home', label: 'Home', icon: Utensils },
    { id: 'menu', label: 'Biryani Menu', icon: Flame },
    { id: 'about', label: 'About Us', icon: Info },
    { id: 'contact', label: 'Contact Us', icon: Phone },
  ];

  const handleLinkClick = (id: string) => {
    setActiveTab(id);
    setMobileMenuOpen(false);
  };

  return (
    <nav className="sticky top-0 z-40 bg-neutral-900 text-white shadow-xl border-b border-orange-500/20 backdrop-blur-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <div className="flex-shrink-0 flex items-center cursor-pointer" onClick={() => handleLinkClick('home')}>
            <motion.div 
              className="relative w-12 h-12 bg-gradient-to-tr from-brand-orange to-brand-amber rounded-xl flex items-center justify-center mr-3 shadow-lg shadow-orange-500/20"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <span className="text-xl font-extrabold text-neutral-900 tracking-wider">A</span>
              {/* Flame crown accent */}
              <div className="absolute -top-1.5 -right-1 text-brand-orange animate-pulse">
                <Flame className="w-5 h-5 fill-brand-orange stroke-amber-300" />
              </div>
            </motion.div>
            <div>
              <span className="font-display font-extrabold text-xl tracking-tight bg-gradient-to-r from-white via-brand-amber to-brand-orange bg-clip-text text-transparent">
                Abdul's Biryani
              </span>
              <p className="text-[10px] uppercase tracking-widest text-orange-400 font-medium">The Art of Dum Cooking</p>
            </div>
          </div>

          {/* Desktop Links */}
          <div className="hidden md:flex items-center space-x-1">
            {navLinks.map((link) => {
              const Icon = link.icon;
              const isActive = activeTab === link.id;
              return (
                <button
                  key={link.id}
                  onClick={() => handleLinkClick(link.id)}
                  id={`nav-link-${link.id}`}
                  className={`relative px-4 py-2 rounded-lg font-display text-sm font-semibold tracking-wide flex items-center space-x-2 transition-all duration-300 ${
                    isActive ? 'text-brand-amber bg-neutral-800/80' : 'text-neutral-300 hover:text-white hover:bg-neutral-800/40'
                  }`}
                >
                  <Icon className={`w-4 h-4 ${isActive ? 'text-brand-orange' : 'text-neutral-400'}`} />
                  <span>{link.label}</span>
                  {isActive && (
                    <motion.div
                      layoutId="activeNavIndicator"
                      className="absolute bottom-0 left-2 right-2 h-0.5 bg-brand-orange rounded-full"
                      transition={{ type: "spring", stiffness: 380, damping: 30 }}
                    />
                  )}
                </button>
              );
            })}
          </div>

          {/* Right Side: Cart button & mobile menu */}
          <div className="flex items-center space-x-4">
            <motion.button
              onClick={onCartToggle}
              id="cart-toggle-btn"
              className="relative p-3 bg-neutral-800 hover:bg-neutral-700/80 rounded-xl border border-neutral-700/60 text-brand-amber hover:text-brand-orange transition-colors flex items-center justify-center cursor-pointer"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <ShoppingBag className="w-5 h-5" />
              <AnimatePresence>
                {cartCount > 0 && (
                  <motion.span
                    initial={{ scale: 0, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    exit={{ scale: 0, opacity: 0 }}
                    className="absolute -top-1.5 -right-1.5 bg-brand-orange text-white text-xs font-bold w-5 h-5 rounded-full flex items-center justify-center border-2 border-neutral-900 shadow-md"
                  >
                    {cartCount}
                  </motion.span>
                )}
              </AnimatePresence>
            </motion.button>

            {/* Mobile menu toggle */}
            <div className="md:hidden">
              <button
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="p-2.5 rounded-xl bg-neutral-800 border border-neutral-700/60 text-neutral-300 hover:text-white"
              >
                {mobileMenuOpen ? <X className="w-6 h-6" /> : <Hamburger className="w-6 h-6" />}
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25, ease: 'easeInOut' }}
            className="md:hidden bg-neutral-900/95 border-b border-neutral-800"
          >
            <div className="px-4 pt-2 pb-6 space-y-2">
              {navLinks.map((link) => {
                const Icon = link.icon;
                const isActive = activeTab === link.id;
                return (
                  <button
                    key={link.id}
                    onClick={() => handleLinkClick(link.id)}
                    className={`w-full px-4 py-3 rounded-xl font-display text-base font-semibold flex items-center space-x-3 transition-colors ${
                      isActive ? 'bg-gradient-to-r from-orange-600/20 to-amber-600/10 text-brand-amber border-l-4 border-brand-orange' : 'text-neutral-300 hover:bg-neutral-800'
                    }`}
                  >
                    <Icon className="w-5 h-5" />
                    <span>{link.label}</span>
                  </button>
                );
              })}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
