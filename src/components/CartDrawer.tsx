import React, { useState } from 'react';
import { CartItem, MenuItem, CustomBiryaniSelection, OrderState } from '../types';
import { EXTRAS_OPTIONS } from '../data';
import { X, ShoppingCart, Plus, Minus, Trash2, Tag, Percent, Truck, Store, MapPin, Phone, User, Mail, ShieldAlert, ClipboardList } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  cartItems: CartItem[];
  onUpdateQty: (cartItemId: string, newQty: number) => void;
  onRemoveItem: (cartItemId: string) => void;
  onPlaceOrder: (order: OrderState) => void;
  orders?: OrderState[];
  onTrackOrder?: (order: OrderState) => void;
}

export default function CartDrawer({
  isOpen,
  onClose,
  cartItems,
  onUpdateQty,
  onRemoveItem,
  onPlaceOrder,
  orders = [],
  onTrackOrder = () => {}
}: CartDrawerProps) {
  // Coupon Discount
  const [coupon, setCoupon] = useState('');
  const [discountApplied, setDiscountApplied] = useState(false);
  const [discountAmount, setDiscountAmount] = useState(0);

  // Drawer Tabs: 'cart' or 'orders'
  const [activeDrawerTab, setActiveDrawerTab] = useState<'cart' | 'orders'>('cart');

  // Delivery details state
  const [deliveryType, setDeliveryType] = useState<'delivery' | 'pickup'>('delivery');
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [address, setAddress] = useState('');
  const [paymentMethod, setPaymentMethod] = useState<'cod' | 'card' | 'upi'>('cod');
  const [formError, setFormError] = useState('');

  // Calculate pricing
  const subtotal = cartItems.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  const tax = Math.round(subtotal * 0.05); // 5% GST
  const deliveryFee = deliveryType === 'delivery' && subtotal > 0 && subtotal < 500 ? 40 : 0;
  
  const discount = discountApplied ? Math.round(subtotal * 0.15) : 0; // 15% discount for DUMMAGIC
  const total = subtotal > 0 ? (subtotal + tax + deliveryFee - discount) : 0;

  const handleApplyCoupon = () => {
    if (coupon.trim().toUpperCase() === 'DUMMAGIC') {
      setDiscountApplied(true);
      setFormError('');
    } else {
      setFormError('Invalid coupon code! Try "DUMMAGIC"');
    }
  };

  const handleCheckout = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !phone || !email || (deliveryType === 'delivery' && !address)) {
      setFormError('Please fill out all required fields.');
      return;
    }

    // Prepare final order state
    const newOrder: OrderState = {
      id: 'ORD-' + Math.floor(100000 + Math.random() * 900000),
      items: [...cartItems],
      customerDetails: {
        name,
        phone,
        email,
        address: deliveryType === 'delivery' ? address : undefined,
        deliveryType
      },
      subtotal,
      tax,
      deliveryFee,
      discount,
      total,
      status: 'pending',
      createdAt: new Date().toISOString(),
      paymentMethod
    };

    onPlaceOrder(newOrder);
    
    // Clear details
    setCoupon('');
    setDiscountApplied(false);
    setFormError('');
  };

  const renderCartItemDesc = (item: CartItem) => {
    if (item.customBiryani) {
      const { riceType, protein, spiceLevel, gravyStyle, extras } = item.customBiryani;
      const extrasNames = extras.map(extId => EXTRAS_OPTIONS.find(e => e.id === extId)?.name).filter(Boolean);
      return (
        <div className="text-[11px] text-neutral-400 space-y-1">
          <p className="font-semibold text-neutral-300">Custom Dum Handi</p>
          <p>• {riceType === 'basmati' ? 'Daawat Basmati' : 'Malabar Jeerakasala'}</p>
          <p>• {protein.toUpperCase()} & {gravyStyle.replace('-', ' ').toUpperCase()}</p>
          <p>• Spice Level: Step {spiceLevel}</p>
          {extrasNames.length > 0 && (
            <p className="text-brand-amber">• Toppings: {extrasNames.join(', ')}</p>
          )}
        </div>
      );
    } else if (item.menuItem) {
      return (
        <div className="text-[11px] text-neutral-400">
          <p className="line-clamp-1">{item.menuItem.description}</p>
          <p className="mt-1 text-brand-orange">
            Spice Level: {item.selectedSpiceLevel === 1 ? 'Mild' : item.selectedSpiceLevel === 2 ? 'Medium' : item.selectedSpiceLevel === 3 ? 'Hot' : 'Volcanic'}
          </p>
          {item.specialInstructions && (
            <p className="text-brand-amber mt-0.5 line-clamp-1">Note: "{item.specialInstructions}"</p>
          )}
        </div>
      );
    }
    return null;
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.5 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black z-50 cursor-pointer"
          />

          {/* Drawer Panel */}
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="fixed right-0 top-0 bottom-0 w-full sm:max-w-md bg-neutral-950 text-white z-50 shadow-2xl flex flex-col h-full border-l border-neutral-800"
          >
            {/* Header */}
            <div className="p-5 border-b border-neutral-800/80 flex items-center justify-between bg-neutral-900/60">
              <div className="flex items-center space-x-2.5">
                <ShoppingCart className="w-5 h-5 text-brand-orange" />
                <span className="font-display font-extrabold text-base tracking-wide uppercase">Your Royal Order</span>
              </div>
              <button
                onClick={onClose}
                className="p-1.5 hover:bg-neutral-800 rounded-lg text-neutral-400 hover:text-white transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Custom Drawer Tabs */}
            <div className="grid grid-cols-2 border-b border-neutral-800/60 bg-neutral-950 px-3 py-2 text-xs font-bold text-neutral-400 gap-1.5 shrink-0">
              <button
                type="button"
                onClick={() => setActiveDrawerTab('cart')}
                className={`py-2 text-center rounded-xl transition-all flex items-center justify-center space-x-1.5 cursor-pointer ${
                  activeDrawerTab === 'cart'
                    ? 'bg-neutral-900 text-brand-orange border border-neutral-800 shadow-inner'
                    : 'hover:text-white'
                }`}
              >
                <ShoppingCart className="w-3.5 h-3.5" />
                <span>Shopping Cart ({cartItems.length})</span>
              </button>
              <button
                type="button"
                onClick={() => setActiveDrawerTab('orders')}
                className={`py-2 text-center rounded-xl transition-all flex items-center justify-center space-x-1.5 cursor-pointer ${
                  activeDrawerTab === 'orders'
                    ? 'bg-neutral-900 text-brand-orange border border-neutral-800 shadow-inner'
                    : 'hover:text-white'
                }`}
              >
                <ClipboardList className="w-3.5 h-3.5" />
                <span>My Orders ({orders.length})</span>
              </button>
            </div>

            {/* Scrollable Content */}
            <div className="flex-grow overflow-y-auto p-5">
              
              {activeDrawerTab === 'cart' ? (
                <div className="space-y-6">
                  {/* Cart Items List */}
                  {cartItems.length > 0 ? (
                    <div className="space-y-4">
                      {cartItems.map((item) => (
                        <div
                          key={item.id}
                          className="bg-neutral-900/60 border border-neutral-800 p-4 rounded-2xl flex items-start gap-3.5"
                        >
                          {/* Image / Icon */}
                          <div className="w-14 h-14 rounded-xl overflow-hidden bg-neutral-800 flex-shrink-0">
                            {item.menuItem ? (
                              <img
                                src={item.menuItem.image}
                                alt={item.menuItem.name}
                                className="w-full h-full object-cover"
                                referrerPolicy="no-referrer"
                              />
                            ) : (
                              <div className="w-full h-full bg-brand-orange/10 flex items-center justify-center text-brand-orange text-lg font-extrabold font-serif">
                                H
                              </div>
                            )}
                          </div>

                          {/* Info & Adjusters */}
                          <div className="flex-grow space-y-1">
                            <div className="flex justify-between items-start gap-2">
                              <h4 className="font-display font-bold text-xs sm:text-sm text-white leading-tight line-clamp-1">
                                {item.menuItem ? item.menuItem.name : 'Nawab’s Customized Handi'}
                              </h4>
                              <button
                                type="button"
                                onClick={() => onRemoveItem(item.id)}
                                className="text-neutral-500 hover:text-red-400 transition-colors cursor-pointer flex-shrink-0"
                              >
                                <Trash2 className="w-4 h-4" />
                              </button>
                            </div>

                            {renderCartItemDesc(item)}

                            <div className="flex items-center justify-between pt-2">
                              <span className="text-xs font-bold text-neutral-300">₹{item.price * item.quantity}</span>
                              
                              {/* Quantity adjustments */}
                              <div className="flex items-center bg-neutral-950 border border-neutral-800 rounded-xl p-0.5">
                                <button
                                  type="button"
                                  onClick={() => onUpdateQty(item.id, item.quantity - 1)}
                                  className="p-1 hover:bg-neutral-900 rounded-md text-neutral-400"
                                >
                                  <Minus className="w-3 h-3" />
                                </button>
                                <span className="text-xs font-bold w-5 text-center">{item.quantity}</span>
                                <button
                                  type="button"
                                  onClick={() => onUpdateQty(item.id, item.quantity + 1)}
                                  className="p-1 hover:bg-neutral-900 rounded-md text-neutral-400"
                                >
                                  <Plus className="w-3 h-3" />
                                </button>
                              </div>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <div className="text-center py-16 space-y-4">
                      <ShoppingCart className="w-12 h-12 text-neutral-700 mx-auto" />
                      <p className="text-sm font-semibold text-neutral-400">Your cart is empty.</p>
                      <button
                        type="button"
                        onClick={onClose}
                        className="px-5 py-2 rounded-xl bg-neutral-900 hover:bg-neutral-800 text-brand-amber font-bold text-xs uppercase cursor-pointer"
                      >
                        Browse Delicacies
                      </button>
                    </div>
                  )}

                  {cartItems.length > 0 && (
                    <>
                      {/* Delivery Mode Toggle */}
                      <div className="space-y-3 pt-4 border-t border-neutral-800">
                        <span className="text-xs font-bold text-neutral-400 uppercase tracking-widest block">Delivery Method:</span>
                        <div className="grid grid-cols-2 gap-2.5">
                          <button
                            type="button"
                            onClick={() => setDeliveryType('delivery')}
                            className={`py-3 rounded-xl font-bold text-xs flex items-center justify-center space-x-1.5 border transition-all cursor-pointer ${
                              deliveryType === 'delivery'
                                ? 'bg-brand-orange border-transparent text-neutral-950 shadow-md shadow-orange-500/10'
                                : 'bg-neutral-900 border-neutral-800 text-neutral-400 hover:text-white'
                            }`}
                          >
                            <Truck className="w-4 h-4" />
                            <span>Home Delivery</span>
                          </button>
                          <button
                            type="button"
                            onClick={() => setDeliveryType('pickup')}
                            className={`py-3 rounded-xl font-bold text-xs flex items-center justify-center space-x-1.5 border transition-all cursor-pointer ${
                              deliveryType === 'pickup'
                                ? 'bg-brand-orange border-transparent text-neutral-950 shadow-md shadow-orange-500/10'
                                : 'bg-neutral-900 border-neutral-800 text-neutral-400 hover:text-white'
                            }`}
                          >
                            <Store className="w-4 h-4" />
                            <span>Self Pickup</span>
                          </button>
                        </div>
                      </div>

                      {/* Checkout Form */}
                      <form onSubmit={handleCheckout} className="space-y-4 pt-4 border-t border-neutral-800">
                        <span className="text-xs font-bold text-neutral-400 uppercase tracking-widest block">Nawab Details:</span>
                        
                        <div className="space-y-3">
                          <div className="relative">
                            <User className="absolute left-3.5 top-1/2 -translate-y-1/2 text-neutral-500 w-4 h-4" />
                            <input
                              type="text"
                              required
                              value={name}
                              onChange={(e) => setName(e.target.value)}
                              placeholder="Your Noble Name"
                              className="w-full pl-10 pr-3 py-2.5 bg-neutral-900 border border-neutral-800 rounded-xl text-xs text-white placeholder-neutral-500 focus:outline-none focus:border-brand-orange"
                            />
                          </div>
                          
                          <div className="relative">
                            <Phone className="absolute left-3.5 top-1/2 -translate-y-1/2 text-neutral-500 w-4 h-4" />
                            <input
                              type="tel"
                              required
                              value={phone}
                              onChange={(e) => setPhone(e.target.value)}
                              placeholder="Phone Number"
                              className="w-full pl-10 pr-3 py-2.5 bg-neutral-900 border border-neutral-800 rounded-xl text-xs text-white placeholder-neutral-500 focus:outline-none focus:border-brand-orange"
                            />
                          </div>

                          <div className="relative">
                            <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 text-neutral-500 w-4 h-4" />
                            <input
                              type="email"
                              required
                              value={email}
                              onChange={(e) => setEmail(e.target.value)}
                              placeholder="Email Address"
                              className="w-full pl-10 pr-3 py-2.5 bg-neutral-900 border border-neutral-800 rounded-xl text-xs text-white placeholder-neutral-500 focus:outline-none focus:border-brand-orange"
                            />
                          </div>

                          {deliveryType === 'delivery' && (
                            <div className="relative">
                              <MapPin className="absolute left-3.5 top-3.5 text-neutral-500 w-4 h-4" />
                              <textarea
                                required
                                value={address}
                                onChange={(e) => setAddress(e.target.value)}
                                placeholder="Delivery Address (House No, Street, Landmark)"
                                rows={2}
                                className="w-full pl-10 pr-3 py-2.5 bg-neutral-900 border border-neutral-800 rounded-xl text-xs text-white placeholder-neutral-500 focus:outline-none focus:border-brand-orange resize-none"
                              />
                            </div>
                          )}
                        </div>

                        {/* Payment Mode */}
                        <div className="space-y-2.5 pt-2">
                          <span className="text-xs font-bold text-neutral-400 uppercase tracking-widest block">Payment Method:</span>
                          <div className="grid grid-cols-3 gap-2">
                            {[
                              { id: 'cod', label: 'Cash on Dum' },
                              { id: 'card', label: 'Credit Card' },
                              { id: 'upi', label: 'Google Pay / UPI' }
                            ].map((pay) => (
                              <button
                                key={pay.id}
                                type="button"
                                onClick={() => setPaymentMethod(pay.id as any)}
                                className={`py-2 rounded-lg text-[10px] font-black tracking-wide border text-center cursor-pointer transition-colors ${
                                  paymentMethod === pay.id
                                    ? 'bg-neutral-800 border-brand-amber text-brand-amber'
                                    : 'bg-neutral-900/50 border-neutral-800 text-neutral-400 hover:text-white'
                                }`}
                              >
                                {pay.label}
                              </button>
                            ))}
                          </div>
                        </div>

                        {/* Promo coupon code */}
                        <div className="pt-3 border-t border-neutral-800/80">
                          <div className="flex gap-2">
                            <div className="relative flex-grow">
                              <Tag className="absolute left-3 top-1/2 -translate-y-1/2 text-neutral-500 w-3.5 h-3.5" />
                              <input
                                type="text"
                                value={coupon}
                                onChange={(e) => setCoupon(e.target.value)}
                                placeholder="Coupon (try DUMMAGIC)"
                                className="w-full pl-9 pr-2 py-2 bg-neutral-900 border border-neutral-800 rounded-xl text-xs text-white placeholder-neutral-500 focus:outline-none focus:border-brand-orange uppercase"
                              />
                            </div>
                            <button
                              type="button"
                              onClick={handleApplyCoupon}
                              className="px-4 py-2 bg-neutral-800 hover:bg-neutral-700 text-xs font-bold rounded-xl transition-colors cursor-pointer"
                            >
                              Apply
                            </button>
                          </div>
                          {discountApplied && (
                            <p className="text-[11px] text-emerald-400 font-bold mt-1.5 flex items-center">
                              <Percent className="w-3 h-3 mr-1" /> 15% Royal discount applied successfully!
                            </p>
                          )}
                        </div>

                        {formError && (
                          <p className="text-xs text-red-400 font-semibold bg-red-950/20 p-2.5 rounded-lg border border-red-900/20 flex items-center">
                            <ShieldAlert className="w-4 h-4 mr-1.5 flex-shrink-0" /> {formError}
                          </p>
                        )}

                        {/* Final Totals & Submit */}
                        <div className="pt-4 border-t border-neutral-800/80 space-y-2.5">
                          <div className="flex justify-between items-center text-xs text-neutral-400">
                            <span>Royal Subtotal</span>
                            <span className="font-mono">₹{subtotal}</span>
                          </div>
                          <div className="flex justify-between items-center text-xs text-neutral-400">
                            <span>GST & Saffron Tax (5%)</span>
                            <span className="font-mono">₹{tax}</span>
                          </div>
                          {deliveryType === 'delivery' && (
                            <div className="flex justify-between items-center text-xs text-neutral-400">
                              <span>Dum Delivery Fee</span>
                              <span className="font-mono">
                                {deliveryFee === 0 ? <strong className="text-emerald-400 font-bold">FREE</strong> : `₹${deliveryFee}`}
                              </span>
                            </div>
                          )}
                          {discountApplied && (
                            <div className="flex justify-between items-center text-xs text-emerald-400 font-bold">
                              <span>Discount (15%)</span>
                              <span className="font-mono">-₹{discount}</span>
                            </div>
                          )}

                          <div className="flex justify-between items-center text-sm font-black text-white pt-2 border-t border-neutral-900">
                            <span>Grand Total</span>
                            <span className="text-xl text-brand-orange font-mono">₹{total}</span>
                          </div>

                          <button
                            type="submit"
                            className="w-full py-4 bg-gradient-to-r from-brand-orange to-brand-amber hover:from-brand-orange hover:to-brand-red text-neutral-950 font-display font-black text-xs uppercase tracking-widest rounded-xl transition-all shadow-lg cursor-pointer"
                          >
                            Place Royal Order (₹{total})
                          </button>
                        </div>

                      </form>
                    </>
                  )}
                </div>
              ) : (
                <div className="space-y-6">
                  {/* Placed Orders list */}
                  {orders.length > 0 ? (
                    <div className="space-y-4">
                      {orders.map((order) => (
                        <div
                          key={order.id}
                          className="bg-neutral-900/60 border border-neutral-800 p-4 rounded-2xl space-y-3.5"
                        >
                          <div className="flex justify-between items-start border-b border-neutral-800/80 pb-2.5">
                            <div>
                              <h4 className="font-display font-bold text-xs text-brand-amber uppercase tracking-wider">Order {order.id}</h4>
                              <p className="text-[10px] text-neutral-500 font-medium">
                                {new Date(order.createdAt).toLocaleDateString()} at {new Date(order.createdAt).toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})}
                              </p>
                            </div>
                            
                            {/* Live Status Badge */}
                            <span className={`text-[10px] font-black px-2.5 py-1 rounded-full uppercase tracking-wider ${
                              order.status === 'completed'
                                ? 'bg-green-500/15 text-green-400 border border-green-500/30'
                                : order.status === 'out_for_delivery'
                                ? 'bg-sky-500/15 text-sky-400 border border-sky-500/30'
                                : 'bg-brand-orange/15 text-brand-orange border border-brand-orange/25 animate-pulse'
                            }`}>
                              {order.status === 'pending' ? 'Preparing Marinade' :
                               order.status === 'preparing' ? 'Sealing Handi' :
                               order.status === 'dum' ? 'Cooking Dum' :
                               order.status === 'out_for_delivery' ? 'On the Way' :
                               'Delivered'}
                            </span>
                          </div>

                          {/* Order items short list */}
                          <div className="space-y-1.5 max-h-28 overflow-y-auto pr-1">
                            {order.items.map((item, index) => (
                              <div key={index} className="flex justify-between text-[11px] text-neutral-300">
                                <span className="line-clamp-1">
                                  {item.quantity}x {item.menuItem ? item.menuItem.name : 'Custom Dum Handi'}
                                </span>
                                <span className="font-mono text-neutral-400">₹{item.price * item.quantity}</span>
                              </div>
                            ))}
                          </div>

                          <div className="flex justify-between items-center pt-2.5 border-t border-neutral-800/80 text-xs">
                            <div className="font-extrabold">
                              <span className="text-neutral-500 font-medium mr-1">Grand Total:</span>
                              <span className="text-white font-mono">₹{order.total}</span>
                            </div>

                            {order.status !== 'completed' ? (
                              <button
                                type="button"
                                onClick={() => onTrackOrder(order)}
                                className="px-3.5 py-1.5 bg-brand-orange hover:bg-brand-red text-neutral-950 font-display font-black text-[10px] uppercase tracking-wider rounded-lg transition-colors cursor-pointer"
                              >
                                Track Live
                              </button>
                            ) : (
                              <span className="text-[10px] text-neutral-500 font-bold uppercase tracking-wider">
                                Order Fulfilled
                              </span>
                            )}
                          </div>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <div className="text-center py-16 space-y-4">
                      <ClipboardList className="w-12 h-12 text-neutral-700 mx-auto" />
                      <p className="text-sm font-semibold text-neutral-400">No royal orders placed yet.</p>
                      <button
                        type="button"
                        onClick={() => setActiveDrawerTab('cart')}
                        className="px-5 py-2 rounded-xl bg-neutral-900 hover:bg-neutral-800 text-brand-amber font-bold text-xs uppercase cursor-pointer"
                      >
                        Start Ordering
                      </button>
                    </div>
                  )}
                </div>
              )}

            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
