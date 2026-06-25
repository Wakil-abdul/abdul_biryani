import React, { useState, useMemo } from 'react';
import { MenuItem } from '../types';
import { MENU_ITEMS } from '../data';
import { Search, Flame, Sparkles, Filter, Leaf, ShieldAlert, Clock, ShoppingCart, Plus, Minus } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface MenuProps {
  onAddToCart: (item: MenuItem, quantity: number, spiceLevel: number, specialInstructions: string) => void;
}

export default function Menu({ onAddToCart }: MenuProps) {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [filterVegOnly, setFilterVegOnly] = useState(false);
  const [filterSpice, setFilterSpice] = useState<number | null>(null);

  // States for customizing item cards before adding to cart
  const [cardSpiceLevels, setCardSpiceLevels] = useState<Record<string, number>>({});
  const [cardQuantities, setCardQuantities] = useState<Record<string, number>>({});
  const [cardInstructions, setCardInstructions] = useState<Record<string, string>>({});
  const [showInstructionsMap, setShowInstructionsMap] = useState<Record<string, boolean>>({});

  // Reset or initialize state for a card
  const getCardSpice = (item: MenuItem) => cardSpiceLevels[item.id] ?? item.spiceLevel;
  const getCardQty = (itemId: string) => cardQuantities[itemId] ?? 1;

  const handleSpiceChange = (itemId: string, level: number) => {
    setCardSpiceLevels(prev => ({ ...prev, [itemId]: level }));
  };

  const handleQtyChange = (itemId: string, delta: number) => {
    const current = getCardQty(itemId);
    const updated = Math.max(1, Math.min(10, current + delta));
    setCardQuantities(prev => ({ ...prev, [itemId]: updated }));
  };

  const categories = [
    { id: 'all', label: 'All Royal Delights' },
    { id: 'biryani', label: 'Biryanis' },
    { id: 'sides', label: 'Sides & Appetizers' },
    { id: 'desserts', label: 'Royal Desserts' },
    { id: 'drinks', label: 'Beverages' },
  ];

  const filteredItems = useMemo(() => {
    return MENU_ITEMS.filter(item => {
      const matchesSearch = item.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
                            item.description.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesCategory = selectedCategory === 'all' || item.category === selectedCategory;
      const matchesVeg = !filterVegOnly || item.isVeg;
      const matchesSpice = filterSpice === null || item.spiceLevel === filterSpice;

      return matchesSearch && matchesCategory && matchesVeg && matchesSpice;
    });
  }, [searchTerm, selectedCategory, filterVegOnly, filterSpice]);

  const handleAddClick = (item: MenuItem) => {
    const qty = getCardQty(item.id);
    const spice = getCardSpice(item);
    const instructions = cardInstructions[item.id] ?? '';
    
    onAddToCart(item, qty, spice, instructions);

    // Reset card state after adding
    setCardQuantities(prev => ({ ...prev, [item.id]: 1 }));
    setCardInstructions(prev => ({ ...prev, [item.id]: '' }));
    setShowInstructionsMap(prev => ({ ...prev, [item.id]: false }));
  };

  const renderSpiceFlames = (level: number) => {
    const labels = ['Mild', 'Medium', 'Hot', 'Volcanic'];
    return (
      <div className="flex items-center space-x-0.5" title={`Spice Level: ${labels[level - 1]}`}>
        {[1, 2, 3, 4].map((index) => (
          <Flame
            key={index}
            className={`w-3.5 h-3.5 ${
              index <= level 
                ? 'text-brand-orange fill-brand-orange animate-pulse' 
                : 'text-neutral-600'
            }`}
          />
        ))}
      </div>
    );
  };

  return (
    <div className="bg-neutral-50 text-neutral-900 py-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        
        {/* Section Header */}
        <div className="text-center space-y-4 mb-12">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="inline-flex items-center space-x-1.5 bg-orange-100 text-brand-red px-3 py-1 rounded-full text-xs font-semibold tracking-wider uppercase"
          >
            <Sparkles className="w-3.5 h-3.5" />
            <span>The Handi Experience</span>
          </motion.div>
          <h2 className="text-3xl sm:text-4xl font-serif font-black tracking-tight text-neutral-900">
            Explore Chef Abdul’s Royal Kitchen
          </h2>
          <p className="text-neutral-500 max-w-xl mx-auto text-sm sm:text-base">
            From the fiery pots of Hyderabad to the refined spices of Lucknow, order the freshest slow-cooked biryani, crafted and delivered in hot clay handis.
          </p>
        </div>

        {/* Dynamic Controls Grid */}
        <div className="bg-white rounded-3xl p-6 shadow-md border border-neutral-100 mb-10 space-y-6">
          <div className="flex flex-col lg:flex-row gap-4 items-center justify-between">
            {/* Search Input */}
            <div className="relative w-full lg:max-w-md">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-neutral-400 w-5 h-5" />
              <input
                type="text"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="Search biryanis, sides, drinks..."
                className="w-full pl-11 pr-4 py-3 bg-neutral-50 border border-neutral-200 rounded-2xl text-sm placeholder-neutral-400 focus:outline-none focus:ring-2 focus:ring-brand-orange/40 focus:border-brand-orange transition-all"
              />
            </div>

            {/* Quick Filters */}
            <div className="flex flex-wrap items-center gap-3 w-full lg:w-auto">
              {/* Veg Only Toggle */}
              <button
                onClick={() => setFilterVegOnly(!filterVegOnly)}
                className={`px-4 py-2.5 rounded-2xl text-xs font-bold flex items-center space-x-1.5 border transition-all cursor-pointer ${
                  filterVegOnly 
                    ? 'bg-green-500 text-white border-green-500 shadow-md shadow-green-500/10' 
                    : 'bg-neutral-50 hover:bg-neutral-100 text-neutral-600 border-neutral-200'
                }`}
              >
                <Leaf className="w-3.5 h-3.5 fill-current" />
                <span>Veg Only</span>
              </button>

              {/* Spice Filter Dropdown */}
              <div className="flex items-center space-x-1.5 bg-neutral-50 border border-neutral-200 rounded-2xl px-3 py-2">
                <Filter className="w-3.5 h-3.5 text-neutral-400" />
                <span className="text-xs font-semibold text-neutral-500 mr-1">Spice:</span>
                <select
                  value={filterSpice ?? ''}
                  onChange={(e) => setFilterSpice(e.target.value === '' ? null : Number(e.target.value))}
                  className="bg-transparent text-xs font-bold text-neutral-700 focus:outline-none cursor-pointer"
                >
                  <option value="">All Spice Levels</option>
                  <option value="1">Mild</option>
                  <option value="2">Medium</option>
                  <option value="3">Hot</option>
                  <option value="4">Volcanic 🌶️</option>
                </select>
              </div>

              {(searchTerm || selectedCategory !== 'all' || filterVegOnly || filterSpice !== null) && (
                <button
                  onClick={() => {
                    setSearchTerm('');
                    setSelectedCategory('all');
                    setFilterVegOnly(false);
                    setFilterSpice(null);
                  }}
                  className="px-3.5 py-2.5 rounded-2xl text-xs font-bold bg-neutral-100 hover:bg-neutral-200 text-neutral-600 transition-colors"
                >
                  Reset Filters
                </button>
              )}
            </div>
          </div>

          {/* Category Tabs */}
          <div className="flex items-center space-x-1 overflow-x-auto pb-2 scrollbar-none border-t border-neutral-100 pt-5">
            {categories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setSelectedCategory(cat.id)}
                className={`px-5 py-2.5 rounded-xl font-display text-xs sm:text-sm font-bold tracking-wide whitespace-nowrap transition-all cursor-pointer ${
                  selectedCategory === cat.id
                    ? 'bg-gradient-to-r from-brand-orange to-brand-amber text-neutral-950 shadow-md'
                    : 'bg-neutral-50 hover:bg-neutral-100 text-neutral-600 border border-neutral-200/40'
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>
        </div>

        {/* Menu Grid */}
        <motion.div 
          layout
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          <AnimatePresence mode="popLayout">
            {filteredItems.map((item) => {
              const spice = getCardSpice(item);
              const qty = getCardQty(item.id);
              const hasInstructions = showInstructionsMap[item.id];
              const instructionsValue = cardInstructions[item.id] ?? '';

              return (
                <motion.div
                  layout
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.3 }}
                  key={item.id}
                  id={`menu-item-${item.id}`}
                  className="bg-white rounded-3xl overflow-hidden border border-neutral-100 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col group h-full"
                >
                  {/* Item Image with Badges */}
                  <div className="relative aspect-[4/3] overflow-hidden bg-neutral-100">
                    <img
                      src={item.image}
                      alt={item.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      referrerPolicy="no-referrer"
                    />
                    
                    {/* Dark gradient shadow */}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-60" />

                    {/* Left Badges */}
                    <div className="absolute top-4 left-4 flex flex-col space-y-1.5 z-10">
                      {item.isChefSpecial && (
                        <span className="bg-gradient-to-r from-red-600 to-orange-500 text-white text-[10px] font-black tracking-wider uppercase px-2.5 py-1 rounded-lg shadow-md flex items-center">
                          Chef Abdul Special
                        </span>
                      )}
                      {item.isPopular && (
                        <span className="bg-brand-amber text-neutral-950 text-[10px] font-black tracking-wider uppercase px-2.5 py-1 rounded-lg shadow-md">
                          Nawab's Favorite
                        </span>
                      )}
                    </div>

                    {/* Right Veg/Non-veg Badge */}
                    <div className="absolute top-4 right-4 z-10">
                      <span className={`w-6 h-6 flex items-center justify-center rounded-lg shadow-md bg-white border ${
                        item.isVeg ? 'border-green-500' : 'border-red-500'
                      }`}>
                        <span className={`w-2.5 h-2.5 rounded-full ${
                          item.isVeg ? 'bg-green-500' : 'bg-red-500'
                        }`} />
                      </span>
                    </div>

                    {/* Quick Specs Overlay */}
                    <div className="absolute bottom-3 left-4 right-4 flex items-center justify-between text-white z-10">
                      <div className="flex items-center space-x-1.5 bg-black/40 backdrop-blur-md rounded-lg px-2 py-1 text-xs">
                        <Clock className="w-3.5 h-3.5 text-brand-amber" />
                        <span>{item.prepTimeMinutes} mins</span>
                      </div>
                      <div className="bg-black/40 backdrop-blur-md rounded-lg px-2 py-1">
                        {renderSpiceFlames(item.spiceLevel)}
                      </div>
                    </div>
                  </div>

                  {/* Item Content */}
                  <div className="p-6 flex flex-col flex-grow justify-between space-y-4">
                    <div className="space-y-2">
                      <div className="flex justify-between items-start gap-2">
                        <h3 className="font-display font-extrabold text-base sm:text-lg text-neutral-900 group-hover:text-brand-orange transition-colors line-clamp-1">
                          {item.name}
                        </h3>
                      </div>
                      <p className="text-xs sm:text-sm text-neutral-500 leading-relaxed line-clamp-3">
                        {item.description}
                      </p>
                    </div>

                    {/* Interactive Customizations Area */}
                    <div className="pt-3 border-t border-neutral-100 space-y-3">
                      {/* Spice Level Adjuster (Interactive!) */}
                      {item.category === 'biryani' && (
                        <div className="flex items-center justify-between">
                          <span className="text-[11px] font-bold text-neutral-400 uppercase tracking-wider">Spice Level:</span>
                          <div className="flex space-x-1 bg-neutral-100 rounded-xl p-1">
                            {[1, 2, 3, 4].map((level) => {
                              const label = level === 1 ? 'Mild' : level === 2 ? 'Med' : level === 3 ? 'Hot' : 'Vol';
                              return (
                                <button
                                  key={level}
                                  onClick={() => handleSpiceChange(item.id, level)}
                                  className={`px-2 py-1 rounded-lg text-[10px] font-black transition-all ${
                                    spice === level
                                      ? 'bg-brand-orange text-white shadow-sm'
                                      : 'text-neutral-500 hover:text-neutral-800'
                                  }`}
                                >
                                  {label}
                                </button>
                              );
                            })}
                          </div>
                        </div>
                      )}

                      {/* Instructions Toggle */}
                      <div className="space-y-1.5">
                        <button
                          onClick={() => setShowInstructionsMap(prev => ({ ...prev, [item.id]: !prev[item.id] }))}
                          className="text-[11px] font-extrabold text-neutral-400 hover:text-brand-orange uppercase tracking-wider flex items-center cursor-pointer transition-colors"
                        >
                          {hasInstructions ? '- Hide Instructions' : '+ Add Cooking Note'}
                        </button>
                        <AnimatePresence>
                          {hasInstructions && (
                            <motion.input
                              initial={{ opacity: 0, height: 0 }}
                              animate={{ opacity: 1, height: 'auto' }}
                              exit={{ opacity: 0, height: 0 }}
                              type="text"
                              value={instructionsValue}
                              onChange={(e) => setCardInstructions(prev => ({ ...prev, [item.id]: e.target.value }))}
                              placeholder="E.g. No mint, extra boiled potatoes..."
                              className="w-full text-xs bg-neutral-50 border border-neutral-200 rounded-xl px-3 py-2 text-neutral-700 placeholder-neutral-400 focus:outline-none focus:ring-1 focus:ring-brand-orange"
                            />
                          )}
                        </AnimatePresence>
                      </div>
                    </div>

                    {/* Price and Cart Controls */}
                    <div className="flex items-center justify-between pt-3 border-t border-neutral-100">
                      <div>
                        <span className="text-[11px] font-extrabold text-neutral-400 uppercase block tracking-wider">Royal Portion</span>
                        <span className="font-display font-black text-2xl text-neutral-900">₹{item.price * qty}</span>
                      </div>

                      <div className="flex items-center space-x-3">
                        {/* Quantity Counter */}
                        <div className="flex items-center border border-neutral-200 rounded-xl bg-neutral-50 p-1">
                          <button
                            onClick={() => handleQtyChange(item.id, -1)}
                            className="p-1.5 hover:bg-white rounded-lg text-neutral-500 hover:text-neutral-900 transition-colors"
                          >
                            <Minus className="w-3.5 h-3.5" />
                          </button>
                          <span className="text-sm font-bold w-6 text-center text-neutral-800">{qty}</span>
                          <button
                            onClick={() => handleQtyChange(item.id, 1)}
                            className="p-1.5 hover:bg-white rounded-lg text-neutral-500 hover:text-neutral-900 transition-colors"
                          >
                            <Plus className="w-3.5 h-3.5" />
                          </button>
                        </div>

                        {/* Add to Cart button */}
                        <motion.button
                          onClick={() => handleAddClick(item)}
                          whileTap={{ scale: 0.95 }}
                          className="bg-brand-orange hover:bg-brand-red text-white p-3 rounded-xl shadow-lg shadow-orange-500/10 flex items-center justify-center transition-colors cursor-pointer"
                        >
                          <ShoppingCart className="w-4 h-4" />
                        </motion.button>
                      </div>
                    </div>

                  </div>
                </motion.div>
              );
            })}
          </AnimatePresence>

          {filteredItems.length === 0 && (
            <div className="col-span-full py-16 text-center space-y-3 bg-white border border-neutral-100 rounded-3xl">
              <ShieldAlert className="w-12 h-12 text-brand-orange mx-auto opacity-70" />
              <h3 className="font-display font-black text-lg text-neutral-800">No royal delicacies found</h3>
              <p className="text-neutral-400 text-xs sm:text-sm">Try resetting your filters or adjusting your search term.</p>
            </div>
          )}
        </motion.div>

      </div>
    </div>
  );
}
