import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Menu from './components/Menu';
import AboutUs from './components/AboutUs';
import CartDrawer from './components/CartDrawer';
import OrderTracker from './components/OrderTracker';
import ContactUs from './components/ContactUs';
import Footer from './components/Footer';

import { MenuItem, CartItem, CustomBiryaniSelection, OrderState } from './types';
import { Flame, Sparkles, Award, Star, Compass, ShieldCheck, Heart, ChefHat, Info } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export default function App() {
  const [activeTab, setActiveTab] = useState<string>('home');
  const [cart, setCart] = useState<CartItem[]>([]);
  const [cartOpen, setCartOpen] = useState<boolean>(false);
  const [orders, setOrders] = useState<OrderState[]>([]);
  const [currentOrder, setCurrentOrder] = useState<OrderState | null>(null);
  const [showOrderTracker, setShowOrderTracker] = useState<boolean>(false);

  // Sync cart and orders from LocalStorage on mount
  useEffect(() => {
    const savedCart = localStorage.getItem('abduls_cart');
    if (savedCart) {
      try {
        setCart(JSON.parse(savedCart));
      } catch (e) {
        console.error("Error loading cart:", e);
      }
    }

    const savedOrders = localStorage.getItem('abduls_orders');
    if (savedOrders) {
      try {
        const parsed = JSON.parse(savedOrders) as OrderState[];
        setOrders(parsed);
        // If there's an active (non-completed) order, set it as currentOrder to show tracking
        const active = parsed.find(o => o.status !== 'completed');
        if (active) {
          setCurrentOrder(active);
        }
      } catch (e) {
        console.error("Error loading orders:", e);
      }
    }
  }, []);

  // Simulate order progression over time
  useEffect(() => {
    if (orders.length === 0) return;
    const activeOrders = orders.filter(o => o.status !== 'completed');
    if (activeOrders.length === 0) return;

    const interval = setInterval(() => {
      const statuses: OrderState['status'][] = ['pending', 'preparing', 'dum', 'out_for_delivery', 'completed'];
      
      const updatedOrders = orders.map(order => {
        if (order.status === 'completed') return order;
        const currentIndex = statuses.indexOf(order.status);
        const nextStatus = statuses[currentIndex + 1] || 'completed';
        const updated = { ...order, status: nextStatus };
        
        // Update currentOrder if it's the one that advanced
        if (currentOrder && currentOrder.id === order.id) {
          setCurrentOrder(updated);
        }
        return updated;
      });

      setOrders(updatedOrders);
      localStorage.setItem('abduls_orders', JSON.stringify(updatedOrders));
    }, 20000); // Advance status every 20 seconds

    return () => clearInterval(interval);
  }, [orders, currentOrder]);

  const saveCart = (updatedCart: CartItem[]) => {
    setCart(updatedCart);
    localStorage.setItem('abduls_cart', JSON.stringify(updatedCart));
  };

  const handleAdvanceOrderStatus = (orderId: string) => {
    const statuses: OrderState['status'][] = ['pending', 'preparing', 'dum', 'out_for_delivery', 'completed'];
    const updatedOrders = orders.map(order => {
      if (order.id === orderId) {
        if (order.status === 'completed') return order;
        const currentIndex = statuses.indexOf(order.status);
        const nextStatus = statuses[currentIndex + 1] || 'completed';
        const updated = { ...order, status: nextStatus };
        if (currentOrder && currentOrder.id === orderId) {
          setCurrentOrder(updated);
        }
        return updated;
      }
      return order;
    });
    setOrders(updatedOrders);
    localStorage.setItem('abduls_orders', JSON.stringify(updatedOrders));
  };

  // Add normal menu item to cart
  const handleAddToCart = (item: MenuItem, quantity: number, spiceLevel: number, instructions: string) => {
    const cartItemId = `${item.id}-${spiceLevel}-${instructions.replace(/\s+/g, '-')}`;
    
    const existingIndex = cart.findIndex(c => c.id === cartItemId);
    let updatedCart = [...cart];

    if (existingIndex > -1) {
      updatedCart[existingIndex].quantity += quantity;
    } else {
      updatedCart.push({
        id: cartItemId,
        menuItem: item,
        quantity,
        selectedSpiceLevel: spiceLevel,
        specialInstructions: instructions,
        price: item.price
      });
    }

    saveCart(updatedCart);
    setCartOpen(true); // Open cart immediately for beautiful feedback
  };

  // Add customized biryani to cart
  const handleCustomBiryaniAddToCart = (selection: CustomBiryaniSelection, price: number) => {
    const customId = `CUSTOM-${Date.now()}`;
    const newCartItem: CartItem = {
      id: customId,
      customBiryani: selection,
      quantity: 1,
      price
    };

    const updatedCart = [...cart, newCartItem];
    saveCart(updatedCart);
    setCartOpen(true);
  };

  // Update quantity in cart
  const handleUpdateQty = (cartItemId: string, newQty: number) => {
    if (newQty <= 0) {
      handleRemoveItem(cartItemId);
      return;
    }
    const updatedCart = cart.map(item => {
      if (item.id === cartItemId) {
        return { ...item, quantity: newQty };
      }
      return item;
    });
    saveCart(updatedCart);
  };

  // Remove item from cart
  const handleRemoveItem = (cartItemId: string) => {
    const updatedCart = cart.filter(item => item.id !== cartItemId);
    saveCart(updatedCart);
  };

  // Place final checkout order
  const handlePlaceOrder = (order: OrderState) => {
    const updatedOrders = [order, ...orders];
    setOrders(updatedOrders);
    localStorage.setItem('abduls_orders', JSON.stringify(updatedOrders));

    setCurrentOrder(order);
    setCart([]); // Clear Cart state
    localStorage.removeItem('abduls_cart');
    setCartOpen(false);
    setShowOrderTracker(true); // Open live tracker overlay
  };

  // Active items calculation
  const totalCartCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  const signatureIngredients = [
    {
      title: "Kashmiri Pampore Saffron",
      desc: "Pure threads of hand-picked saffron, soaked in hot fresh milk to add that royal golden hue and delicate earthy smell.",
      image: "https://images.unsplash.com/photo-1587314168485-3236d6710814?auto=format&fit=crop&q=80&w=300"
    },
    {
      title: "Desi Vedic Bilona Ghee",
      desc: "Butter churned from curdled milk, slow-melted over low heat to lock in absolute purity and deep, nutty caramel notes.",
      image: "https://images.unsplash.com/photo-1485962398705-ef6a13c41e8f?auto=format&fit=crop&q=80&w=300"
    },
    {
      title: "2-Year Aged Daawat Basmati",
      desc: "Extra-long grain rice aged inside temperature-controlled dry rooms to enhance length, fluffiness, and moisture resistance.",
      image: "https://images.unsplash.com/photo-1543353071-10c8ba85a904?auto=format&fit=crop&q=80&w=300"
    },
    {
      title: "Raw Marinated Clay Handi",
      desc: "Proteins are massaged with ground whole spices, yogurt, and rosewater, raw-layered under rice before clay sealing.",
      image: "https://images.unsplash.com/photo-1633945274405-b6c8069047b0?auto=format&fit=crop&q=80&w=300"
    }
  ];

  const renderActiveTab = () => {
    switch (activeTab) {
      case 'menu':
        return <Menu onAddToCart={handleAddToCart} />;
      case 'about':
        return <AboutUs />;
      case 'contact':
        return <ContactUs />;
      case 'home':
      default:
        return (
          <div className="space-y-24 pb-20">
            {/* Hero Banner */}
            <Hero 
              onExploreMenu={() => setActiveTab('menu')} 
              onAboutClick={() => setActiveTab('about')} 
            />

            {/* Chef's Philosophy Section */}
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
                {/* Left Text */}
                <div className="lg:col-span-6 space-y-6">
                  <div className="inline-flex items-center space-x-1.5 bg-orange-100 text-brand-red px-3 py-1 rounded-full text-xs font-semibold uppercase">
                    <ChefHat className="w-3.5 h-3.5" />
                    <span>The Master Craftsman</span>
                  </div>
                  <h2 className="text-3xl sm:text-4.5xl font-serif font-black tracking-tight text-neutral-900 leading-tight">
                    The Sacred Art of <br />
                    <span className="text-brand-orange italic font-normal">Kachhi Yakhni Dum</span> Cooking
                  </h2>
                  <p className="text-neutral-500 text-sm sm:text-base leading-relaxed">
                    At Abdul's Palace, we believe Biryani is not just a dish — it is an ancient science of flavors, water density, and pressure regulation. True kachhi biryani demands raw marinated meat layered inside cold clay handis, topped with 70% boiled aged basmati grains.
                  </p>
                  <p className="text-neutral-500 text-sm sm:text-base leading-relaxed">
                    The pot is sealed air-tight with freshly kneaded whole-wheat dough. As the handi sits over dying charcoal embers, steam gathers at high pressure, slow-cooking the meats inside their own juices till they melt in your mouth.
                  </p>
                  
                  {/* Small Info box */}
                  <div className="bg-amber-50 border border-amber-200 p-4 rounded-2xl flex items-start space-x-3 text-brand-gold text-xs leading-relaxed font-semibold">
                    <Info className="w-4 h-4 text-brand-orange flex-shrink-0 mt-0.5" />
                    <span>We strictly never boil meat separately or use standard steel pressure pans. Every grain is pressure-cooked naturally under charcoal heat inside clay handis.</span>
                  </div>
                </div>

                {/* Right Visual Box */}
                <div className="lg:col-span-6 relative">
                  <div className="aspect-[4/3] rounded-3xl overflow-hidden shadow-xl border border-neutral-200">
                    <img 
                      src="https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?auto=format&fit=crop&q=80&w=800" 
                      alt="Dum Cooking Clay Pot"
                      className="w-full h-full object-cover"
                      referrerPolicy="no-referrer"
                    />
                  </div>
                  {/* Abs Badge overlay */}
                  <div className="absolute -bottom-6 -right-4 bg-neutral-900 text-white p-5 rounded-2xl border border-neutral-800 shadow-xl flex items-center space-x-3.5 max-w-xs">
                    <Flame className="w-8 h-8 text-brand-orange fill-brand-orange animate-pulse flex-shrink-0" />
                    <div>
                      <h4 className="font-display font-bold text-xs">Charcoal Charcoal Ember Fire</h4>
                      <p className="text-[10px] text-neutral-400 mt-0.5">Slow steamed for exactly 45 minutes of heavy pressure (Dum).</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Interactive Ingredients Showcase */}
            <div className="bg-neutral-900 text-white py-20">
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                
                {/* Section Header */}
                <div className="text-center space-y-4 mb-16">
                  <span className="text-xs font-black tracking-widest text-brand-amber uppercase block">The Imperial Pantry</span>
                  <h2 className="text-2xl sm:text-4xl font-serif font-black">Four Pillars of Majestic Flavors</h2>
                  <p className="text-neutral-400 max-w-md mx-auto text-xs sm:text-sm">We scout regional micro-farms across India to source authentic, unadulterated kitchen essentials.</p>
                </div>

                {/* Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
                  {signatureIngredients.map((ing, idx) => (
                    <motion.div
                      whileHover={{ y: -6 }}
                      key={idx}
                      className="bg-neutral-950 border border-neutral-850 p-5 rounded-3xl space-y-4 flex flex-col justify-between"
                    >
                      <div className="space-y-4">
                        <div className="aspect-square rounded-2xl overflow-hidden bg-neutral-900">
                          <img 
                            src={ing.image} 
                            alt={ing.title} 
                            className="w-full h-full object-cover"
                            referrerPolicy="no-referrer"
                          />
                        </div>
                        <h3 className="font-display font-extrabold text-base text-brand-amber">{ing.title}</h3>
                        <p className="text-xs text-neutral-400 leading-relaxed font-light">{ing.desc}</p>
                      </div>
                      
                      <div className="pt-3 border-t border-neutral-900/60 flex items-center space-x-1.5 text-[10px] text-neutral-500 font-extrabold uppercase tracking-wider">
                        <Award className="w-3.5 h-3.5 text-brand-orange" />
                        <span>Certified Purity</span>
                      </div>
                    </motion.div>
                  ))}
                </div>

              </div>
            </div>

            {/* Quick Promo Block */}
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="bg-gradient-to-r from-orange-600/10 to-amber-600/5 border border-orange-500/20 rounded-3.5xl p-8 sm:p-12 relative overflow-hidden flex flex-col md:flex-row items-center justify-between gap-8">
                {/* Fire light back */}
                <div className="absolute top-0 bottom-0 right-0 w-80 bg-brand-orange/5 rounded-full blur-3xl pointer-events-none" />
                
                <div className="space-y-4 max-w-xl text-center md:text-left">
                  <span className="text-[10px] bg-brand-orange/20 text-brand-red font-black px-3 py-1 rounded-full uppercase tracking-wider inline-block">
                    Grand Opening Special Coupon
                  </span>
                  <h3 className="text-2xl sm:text-3.5xl font-serif font-black text-neutral-900 tracking-tight">
                    Receive 15% Royal Off on Your First Clay Handi
                  </h3>
                  <p className="text-neutral-500 text-xs sm:text-sm">
                    Enter the code <strong className="text-brand-orange font-bold font-mono">"DUMMAGIC"</strong> inside your royal shopping cart during final check out to unlock immediate 15% emperor's discount.
                  </p>
                </div>

                <button
                  onClick={() => setActiveTab('menu')}
                  className="px-8 py-4 bg-brand-orange hover:bg-brand-red text-white font-display font-extrabold text-xs uppercase tracking-widest rounded-xl transition-all shadow-md shrink-0 cursor-pointer"
                >
                  Order Traditional Menu
                </button>
              </div>
            </div>

          </div>
        );
    }
  };

  return (
    <div className="min-h-screen bg-neutral-50 text-neutral-800 flex flex-col justify-between">
      
      {/* Navbar Header */}
      <Navbar 
        activeTab={activeTab} 
        setActiveTab={setActiveTab} 
        cartCount={totalCartCount} 
        onCartToggle={() => setCartOpen(!cartOpen)} 
      />

      {/* Main viewport */}
      <main className="flex-grow">
        <AnimatePresence mode="wait">
          {showOrderTracker && currentOrder ? (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              key="order-tracker"
            >
              <OrderTracker 
                order={currentOrder} 
                onClose={() => setShowOrderTracker(false)} 
                onAdvanceStatus={handleAdvanceOrderStatus}
              />
            </motion.div>
          ) : (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.3 }}
              key={activeTab}
            >
              {renderActiveTab()}
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      {/* Right Drawer Cart Overlay */}
      <CartDrawer 
        isOpen={cartOpen} 
        onClose={() => setCartOpen(false)} 
        cartItems={cart} 
        onUpdateQty={handleUpdateQty} 
        onRemoveItem={handleRemoveItem} 
        onPlaceOrder={handlePlaceOrder} 
        orders={orders}
        onTrackOrder={(order) => {
          setCurrentOrder(order);
          setShowOrderTracker(true);
          setCartOpen(false);
        }}
      />

      {/* Footer Details */}
      <Footer setActiveTab={setActiveTab} />
      
      {/* Persistent floating active order banner */}
      {currentOrder && currentOrder.status !== 'completed' && !showOrderTracker && (
        <div className="fixed bottom-6 left-6 z-40">
          <motion.button
            onClick={() => {
              setShowOrderTracker(true);
            }}
            initial={{ scale: 0, y: 50 }}
            animate={{ scale: 1, y: 0 }}
            className="bg-brand-orange text-white p-4 rounded-2xl shadow-2xl border border-brand-red/20 flex items-center space-x-3 cursor-pointer"
            whileHover={{ scale: 1.03 }}
          >
            <span className="relative flex h-3.5 w-3.5">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-white opacity-75"></span>
              <span className="relative inline-flex rounded-full h-3.5 w-3.5 bg-neutral-900"></span>
            </span>
            <div className="text-left">
              <p className="text-[10px] font-extrabold uppercase tracking-widest text-neutral-900 leading-none">Order Active</p>
              <p className="text-xs font-black text-white mt-1">Tracing Dum Cooking ({
                currentOrder.status === 'pending' ? 'Preparing' :
                currentOrder.status === 'preparing' ? 'Sealing' :
                currentOrder.status === 'dum' ? 'Dum Steam' :
                'Out for Delivery'
              })...</p>
            </div>
          </motion.button>
        </div>
      )}

    </div>
  );
}
