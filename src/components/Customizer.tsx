import React, { useState } from 'react';
import { CustomBiryaniSelection, CartItem } from '../types';
import { EXTRAS_OPTIONS } from '../data';
import { Flame, Sparkles, ShoppingBag, Plus, Sparkle, Soup, Check } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface CustomizerProps {
  onAddCustomToCart: (selection: CustomBiryaniSelection, price: number) => void;
}

export default function Customizer({ onAddCustomToCart }: CustomizerProps) {
  // Setup default selection
  const [rice, setRice] = useState<'basmati' | 'jeerakasala'>('basmati');
  const [protein, setProtein] = useState<'chicken' | 'mutton' | 'paneer' | 'jackfruit' | 'egg'>('chicken');
  const [style, setStyle] = useState<'hyderabadi-dum' | 'lucknowi-awadhi' | 'kolkata-style'>('hyderabadi-dum');
  const [spice, setSpice] = useState<1 | 2 | 3 | 4>(3);
  const [selectedExtras, setSelectedExtras] = useState<string[]>([]);
  const [customizerStep, setCustomizerStep] = useState<number>(1);
  const [orderAdded, setOrderAdded] = useState(false);

  // Pricing Model
  const BASE_PRICE = 150; // container + basic spices + cooking fee
  
  const RICE_PRICES = {
    basmati: 40,
    jeerakasala: 30
  };

  const PROTEIN_PRICES = {
    chicken: 180,
    mutton: 260,
    paneer: 120,
    jackfruit: 110,
    egg: 80
  };

  const STYLE_PRICES = {
    'hyderabadi-dum': 30,
    'lucknowi-awadhi': 40,
    'kolkata-style': 20
  };

  // Calculate current price
  const currentPrice = 
    BASE_PRICE + 
    RICE_PRICES[rice] + 
    PROTEIN_PRICES[protein] + 
    STYLE_PRICES[style] + 
    selectedExtras.reduce((sum, extraId) => {
      const extra = EXTRAS_OPTIONS.find(e => e.id === extraId);
      return sum + (extra ? extra.price : 0);
    }, 0);

  const handleExtraToggle = (id: string) => {
    setSelectedExtras(prev => 
      prev.includes(id) ? prev.filter(item => item !== id) : [...prev, id]
    );
  };

  const handleBuildAndAdd = () => {
    const selection: CustomBiryaniSelection = {
      riceType: rice,
      protein: protein,
      spiceLevel: spice,
      gravyStyle: style,
      extras: selectedExtras
    };
    
    onAddCustomToCart(selection, currentPrice);
    
    // Trigger Success feedback
    setOrderAdded(true);
    setTimeout(() => {
      setOrderAdded(false);
      // reset customizer states
      setRice('basmati');
      setProtein('chicken');
      setStyle('hyderabadi-dum');
      setSpice(3);
      setSelectedExtras([]);
      setCustomizerStep(1);
    }, 2000);
  };

  const proteinLabel = (p: string) => {
    return p.charAt(0).toUpperCase() + p.slice(1);
  };

  const stepTitles = [
    'The Rice Foundation',
    'The Star Protein',
    'The Culinary Heritage',
    'The Heat & Toppings'
  ];

  return (
    <div className="bg-neutral-900 text-white py-16 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
      {/* Background decorations */}
      <div className="absolute top-1/4 -right-24 w-80 h-80 bg-orange-600/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-1/4 -left-24 w-80 h-80 bg-amber-600/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-6xl mx-auto relative z-10">
        
        {/* Header */}
        <div className="text-center space-y-4 mb-12">
          <div className="inline-flex items-center space-x-1.5 bg-neutral-800 border border-orange-500/30 text-brand-amber px-3 py-1 rounded-full text-xs font-semibold tracking-wider uppercase">
            <Sparkles className="w-3.5 h-3.5 fill-brand-amber" />
            <span>Interactive Customizer</span>
          </div>
          <h2 className="text-3xl sm:text-4.5xl font-serif font-extrabold tracking-tight">
            Nawab’s DIY Dum Handi Builder
          </h2>
          <p className="text-neutral-400 max-w-xl mx-auto text-sm sm:text-base">
            Create a biryani that matches your royal palate. Customize the grain, select premium proteins, adjust culinary spice styles, and select gourmet toppings.
          </p>
        </div>

        {/* Builder Panel */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          
          {/* Customizer steps - Left Column */}
          <div className="lg:col-span-8 bg-neutral-950/80 border border-neutral-800/80 rounded-3xl p-6 sm:p-8 space-y-8 backdrop-blur-md">
            
            {/* Step Progress Indicators */}
            <div className="flex items-center justify-between pb-6 border-b border-neutral-800">
              {[1, 2, 3, 4].map((step) => (
                <button
                  key={step}
                  onClick={() => setCustomizerStep(step)}
                  className={`flex items-center justify-center w-9 h-9 rounded-xl font-bold text-sm transition-all cursor-pointer ${
                    customizerStep === step
                      ? 'bg-gradient-to-r from-brand-orange to-brand-amber text-neutral-950 shadow-lg shadow-orange-500/20 scale-105'
                      : customizerStep > step
                      ? 'bg-neutral-800 text-brand-amber border border-neutral-700'
                      : 'bg-neutral-900 text-neutral-500 border border-neutral-800'
                  }`}
                >
                  {step}
                </button>
              ))}
              <div className="hidden sm:block text-right">
                <span className="text-[10px] text-neutral-500 font-extrabold uppercase tracking-widest block">Current Step</span>
                <span className="text-sm font-black text-brand-amber">{stepTitles[customizerStep - 1]}</span>
              </div>
            </div>

            {/* Step Contents */}
            <AnimatePresence mode="wait">
              {customizerStep === 1 && (
                <motion.div
                  initial={{ opacity: 0, x: 15 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -15 }}
                  key="step1"
                  className="space-y-6"
                >
                  <div className="space-y-2">
                    <h3 className="text-xl font-serif font-black">Choose Your Rice Grain</h3>
                    <p className="text-sm text-neutral-400">The foundation of every majestic biryani lies in the quality of the cooked grain.</p>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {/* Basmati */}
                    <button
                      onClick={() => setRice('basmati')}
                      className={`p-5 rounded-2xl text-left border-2 transition-all cursor-pointer relative ${
                        rice === 'basmati'
                          ? 'border-brand-orange bg-brand-orange/5 shadow-lg'
                          : 'border-neutral-800/80 hover:border-neutral-700 bg-neutral-900/40'
                      }`}
                    >
                      <div className="flex justify-between items-start mb-3">
                        <span className="text-lg font-bold font-display">Premium Daawat Basmati</span>
                        <span className="text-xs font-extrabold text-brand-amber bg-neutral-800 px-2 py-1 rounded-md">+₹40</span>
                      </div>
                      <p className="text-xs text-neutral-400 leading-relaxed">
                        Aged, extra-long grain aromatic rice. Delicate, fluff-dry grain structure, beautiful natural floral scent, and high spice absorption. Excellent for Dum styles.
                      </p>
                      {rice === 'basmati' && (
                        <div className="absolute bottom-3 right-3 bg-brand-orange p-1 rounded-lg">
                          <Check className="w-3.5 h-3.5 text-neutral-950" />
                        </div>
                      )}
                    </button>

                    {/* Jeerakasala */}
                    <button
                      onClick={() => setRice('jeerakasala')}
                      className={`p-5 rounded-2xl text-left border-2 transition-all cursor-pointer relative ${
                        rice === 'jeerakasala'
                          ? 'border-brand-orange bg-brand-orange/5 shadow-lg'
                          : 'border-neutral-800/80 hover:border-neutral-700 bg-neutral-900/40'
                      }`}
                    >
                      <div className="flex justify-between items-start mb-3">
                        <span className="text-lg font-bold font-display">Malabar Jeerakasala</span>
                        <span className="text-xs font-extrabold text-brand-amber bg-neutral-800 px-2 py-1 rounded-md">+₹30</span>
                      </div>
                      <p className="text-xs text-neutral-400 leading-relaxed">
                        Exquisite, short-grain scented Kaima rice. High richness retention, holds ghee extremely well, and releases buttery flavors. Signature grain of southern coast.
                      </p>
                      {rice === 'jeerakasala' && (
                        <div className="absolute bottom-3 right-3 bg-brand-orange p-1 rounded-lg">
                          <Check className="w-3.5 h-3.5 text-neutral-950" />
                        </div>
                      )}
                    </button>
                  </div>
                </motion.div>
              )}

              {customizerStep === 2 && (
                <motion.div
                  initial={{ opacity: 0, x: 15 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -15 }}
                  key="step2"
                  className="space-y-6"
                >
                  <div className="space-y-2">
                    <h3 className="text-xl font-serif font-black">Select Your Core Protein</h3>
                    <p className="text-sm text-neutral-400">Succulent halal meat cooked raw with rice, or protein bases cooked with deep masalas.</p>
                  </div>

                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
                    {[
                      { id: 'chicken', label: 'Pasture Chicken', desc: 'Thick yogurt marinade', price: 180 },
                      { id: 'mutton', label: 'Shahi Mutton', desc: 'Royal Lamb tender cuts', price: 260 },
                      { id: 'paneer', label: 'Tandoori Paneer', desc: 'Saffron grilled paneer', price: 120 },
                      { id: 'jackfruit', label: 'Royal Jackfruit', desc: 'Awadhi spice-layered', price: 110 },
                      { id: 'egg', label: 'Organic Eggs', desc: 'Golden roasted eggs', price: 80 }
                    ].map((item) => (
                      <button
                        key={item.id}
                        onClick={() => setProtein(item.id as any)}
                        className={`p-4 rounded-2xl text-left border-2 transition-all cursor-pointer flex flex-col justify-between h-36 relative ${
                          protein === item.id
                            ? 'border-brand-orange bg-brand-orange/5 shadow-lg shadow-orange-500/5'
                            : 'border-neutral-800/80 hover:border-neutral-700 bg-neutral-900/40'
                        }`}
                      >
                        <div>
                          <div className="flex justify-between items-start">
                            <span className="text-sm sm:text-base font-bold font-display leading-tight">{item.label}</span>
                          </div>
                          <p className="text-[10px] sm:text-xs text-neutral-500 mt-1">{item.desc}</p>
                        </div>
                        <span className="text-xs font-black text-brand-amber">₹{item.price}</span>
                        {protein === item.id && (
                          <div className="absolute bottom-3 right-3 bg-brand-orange p-1 rounded-lg">
                            <Check className="w-3 h-3 text-neutral-950" />
                          </div>
                        )}
                      </button>
                    ))}
                  </div>
                </motion.div>
              )}

              {customizerStep === 3 && (
                <motion.div
                  initial={{ opacity: 0, x: 15 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -15 }}
                  key="step3"
                  className="space-y-6"
                >
                  <div className="space-y-2">
                    <h3 className="text-xl font-serif font-black">Choose Culinary Handi Style</h3>
                    <p className="text-sm text-neutral-400">The style of cooking, masala density, and regional aromatic profiles.</p>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    {[
                      {
                        id: 'hyderabadi-dum',
                        title: 'Hyderabadi Kachhi Dum',
                        desc: 'Intense spice density, thick gravy layer, heavy coriander & fresh mint, slow steam sealed.',
                        price: 30
                      },
                      {
                        id: 'lucknowi-awadhi',
                        title: 'Lucknowi Pukka Awadhi',
                        desc: 'Delicate cardamom, milk-soaked rice, sweet mitha athar aromatics, royal saffron colors.',
                        price: 40
                      },
                      {
                        id: 'kolkata-style',
                        title: 'Kolkata Royal Light',
                        desc: 'Light floral notes, tender potato included, kewra fragrance, boiled egg, clean and comforting.',
                        price: 20
                      }
                    ].map((item) => (
                      <button
                        key={item.id}
                        onClick={() => setStyle(item.id as any)}
                        className={`p-4 rounded-2xl text-left border-2 transition-all cursor-pointer flex flex-col justify-between h-48 relative ${
                          style === item.id
                            ? 'border-brand-orange bg-brand-orange/5 shadow-lg'
                            : 'border-neutral-800/80 hover:border-neutral-700 bg-neutral-900/40'
                        }`}
                      >
                        <div>
                          <div className="flex justify-between items-start mb-2">
                            <span className="text-sm sm:text-base font-extrabold font-display leading-tight">{item.title}</span>
                          </div>
                          <p className="text-[11px] text-neutral-400 leading-relaxed">{item.desc}</p>
                        </div>
                        <span className="text-xs font-extrabold text-brand-amber mt-3">+₹{item.price}</span>
                        {style === item.id && (
                          <div className="absolute bottom-3 right-3 bg-brand-orange p-1 rounded-lg">
                            <Check className="w-3 h-3 text-neutral-950" />
                          </div>
                        )}
                      </button>
                    ))}
                  </div>
                </motion.div>
              )}

              {customizerStep === 4 && (
                <motion.div
                  initial={{ opacity: 0, x: 15 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -15 }}
                  key="step4"
                  className="space-y-6"
                >
                  <div className="space-y-6">
                    <div className="space-y-2">
                      <h3 className="text-xl font-serif font-black">Spice Level & Toppings</h3>
                      <p className="text-sm text-neutral-400">Dial in your precise warmth and finish with premium slow-cooked garnishes.</p>
                    </div>

                    {/* Spice Slider */}
                    <div className="bg-neutral-900 p-5 rounded-2xl border border-neutral-800/80 space-y-4">
                      <div className="flex justify-between items-center">
                        <span className="text-sm font-bold text-neutral-300">Spice Warmth:</span>
                        <div className="flex items-center space-x-1.5 bg-neutral-800 px-3 py-1.5 rounded-lg text-xs font-black text-brand-amber">
                          <Flame className="w-4 h-4 text-brand-orange fill-brand-orange animate-pulse" />
                          <span>{spice === 1 ? 'Mild & Smooth' : spice === 2 ? 'Medium Spicy' : spice === 3 ? 'Classic Hot' : 'Volcanic Heat 🌶️'}</span>
                        </div>
                      </div>
                      <div className="flex gap-2">
                        {[1, 2, 3, 4].map((level) => (
                          <button
                            key={level}
                            onClick={() => setSpice(level as any)}
                            className={`flex-1 py-3 rounded-xl font-bold text-xs border transition-all cursor-pointer ${
                              spice === level
                                ? 'bg-gradient-to-r from-brand-orange to-brand-amber text-neutral-950 border-transparent shadow-lg'
                                : 'bg-neutral-800 border-neutral-700 text-neutral-400 hover:text-white'
                            }`}
                          >
                            Step {level}
                          </button>
                        ))}
                      </div>
                    </div>

                    {/* Premium Toppings */}
                    <div className="space-y-3">
                      <span className="text-sm font-bold text-neutral-300 block">Imperial Toppings (Add as many as you like):</span>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        {EXTRAS_OPTIONS.map((extra) => {
                          const isSelected = selectedExtras.includes(extra.id);
                          return (
                            <button
                              key={extra.id}
                              onClick={() => handleExtraToggle(extra.id)}
                              className={`p-3.5 rounded-xl border text-left flex items-center justify-between transition-all cursor-pointer ${
                                isSelected
                                  ? 'bg-brand-orange/5 border-brand-orange text-white'
                                  : 'bg-neutral-900/50 border-neutral-800/80 hover:border-neutral-700 text-neutral-300'
                              }`}
                            >
                              <div className="flex items-center space-x-3">
                                <span className={`w-5 h-5 rounded-md flex items-center justify-center border text-xs ${
                                  isSelected ? 'border-brand-orange bg-brand-orange text-neutral-950' : 'border-neutral-700'
                                }`}>
                                  {isSelected && '✓'}
                                </span>
                                <span className="text-xs font-bold font-display">{extra.name}</span>
                              </div>
                              <span className="text-xs font-extrabold text-brand-amber bg-neutral-800/50 px-2 py-0.5 rounded-md">+₹{extra.price}</span>
                            </button>
                          );
                        })}
                      </div>
                    </div>

                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Stepper Navigation Actions */}
            <div className="flex items-center justify-between pt-6 border-t border-neutral-800">
              <button
                disabled={customizerStep === 1}
                onClick={() => setCustomizerStep(prev => prev - 1)}
                className="px-5 py-2.5 rounded-xl bg-neutral-900 hover:bg-neutral-800 text-neutral-300 disabled:opacity-30 disabled:pointer-events-none font-bold text-xs uppercase tracking-wider transition-colors cursor-pointer"
              >
                Back
              </button>
              
              {customizerStep < 4 ? (
                <button
                  onClick={() => setCustomizerStep(prev => prev + 1)}
                  className="px-6 py-2.5 rounded-xl bg-brand-orange hover:bg-brand-red text-neutral-950 font-black text-xs uppercase tracking-widest transition-all cursor-pointer"
                >
                  Next Step
                </button>
              ) : (
                <motion.button
                  onClick={handleBuildAndAdd}
                  whileTap={{ scale: 0.98 }}
                  disabled={orderAdded}
                  className="px-6 py-3.5 rounded-xl bg-gradient-to-r from-brand-orange to-brand-amber text-neutral-950 font-black text-xs uppercase tracking-widest shadow-lg shadow-orange-500/10 flex items-center space-x-2 transition-all cursor-pointer"
                >
                  <ShoppingBag className="w-4 h-4" />
                  <span>{orderAdded ? 'Adding Custom Handi...' : 'Add Custom Handi'}</span>
                </motion.button>
              )}
            </div>

          </div>

          {/* Dynamic Interactive Preview Card - Right Column */}
          <div className="lg:col-span-4 bg-neutral-950 border border-neutral-800/80 rounded-3xl p-6 space-y-6 sticky top-24">
            <div className="flex items-center space-x-2 pb-4 border-b border-neutral-800">
              <div className="bg-brand-orange/10 p-2 rounded-xl text-brand-orange">
                <Soup className="w-5 h-5" />
              </div>
              <div>
                <h4 className="font-display font-black text-sm text-white">Your Custom Handi</h4>
                <p className="text-[10px] text-neutral-400">Dynamic Live Bill of Flavor</p>
              </div>
            </div>

            {/* Live Spec Breakdown */}
            <div className="space-y-4 text-xs">
              <div className="flex justify-between items-center py-1.5 border-b border-neutral-900">
                <span className="text-neutral-400">Base Cooking Handi</span>
                <span className="font-mono font-bold text-neutral-200">₹{BASE_PRICE}</span>
              </div>
              <div className="flex justify-between items-center py-1.5 border-b border-neutral-900">
                <span className="text-neutral-400">Grain: <strong className="text-brand-amber capitalize">{rice}</strong></span>
                <span className="font-mono font-bold text-neutral-200">₹{RICE_PRICES[rice]}</span>
              </div>
              <div className="flex justify-between items-center py-1.5 border-b border-neutral-900">
                <span className="text-neutral-400">Protein: <strong className="text-brand-amber">{proteinLabel(protein)}</strong></span>
                <span className="font-mono font-bold text-neutral-200">₹{PROTEIN_PRICES[protein]}</span>
              </div>
              <div className="flex justify-between items-center py-1.5 border-b border-neutral-900">
                <span className="text-neutral-400">Style: <strong className="text-brand-amber capitalize">{style.replace('-', ' ')}</strong></span>
                <span className="font-mono font-bold text-neutral-200">₹{STYLE_PRICES[style]}</span>
              </div>
              <div className="flex justify-between items-center py-1.5 border-b border-neutral-900">
                <span className="text-neutral-400">Spice Potency</span>
                <span className="text-brand-orange font-bold flex items-center">
                  <Flame className="w-3.5 h-3.5 fill-brand-orange mr-1" /> Step {spice}
                </span>
              </div>

              {/* Extra Toppings List */}
              {selectedExtras.length > 0 && (
                <div className="space-y-2 pt-2">
                  <span className="text-[10px] text-neutral-400 font-extrabold uppercase tracking-widest block">Premium Toppings:</span>
                  {selectedExtras.map(extraId => {
                    const extra = EXTRAS_OPTIONS.find(e => e.id === extraId);
                    if (!extra) return null;
                    return (
                      <div key={extraId} className="flex justify-between items-center pl-2 border-l border-brand-orange text-neutral-300">
                        <span>{extra.name}</span>
                        <span className="font-mono font-bold">₹{extra.price}</span>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>

            {/* Price Meter */}
            <div className="bg-neutral-900/90 p-4 rounded-2xl border border-neutral-800 flex justify-between items-center">
              <div>
                <span className="text-[10px] text-neutral-400 font-extrabold uppercase tracking-widest block">Nawab's Total</span>
                <span className="text-3xl font-display font-black bg-gradient-to-r from-brand-amber to-brand-orange bg-clip-text text-transparent">₹{currentPrice}</span>
              </div>
              <div className="text-right">
                <span className="text-[10px] bg-emerald-500/10 text-emerald-400 px-2 py-0.5 rounded-md font-bold block mb-1">Authentic Ghee</span>
                <span className="text-[10px] text-neutral-400">Serves 1-2 hungry guests</span>
              </div>
            </div>

            {/* Saffron Seal Notice */}
            <div className="text-[10.5px] text-neutral-400 bg-neutral-900/40 p-3 rounded-xl border border-neutral-800/50 flex items-start space-x-2">
              <Sparkle className="w-4 h-4 text-brand-orange fill-brand-orange flex-shrink-0 mt-0.5" />
              <span>Each custom handi is sealed with deep-saffron kneaded flour dough before being cooked under pressure (Dum technique).</span>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}
