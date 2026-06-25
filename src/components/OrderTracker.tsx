import React, { useState, useEffect } from 'react';
import { OrderState } from '../types';
import { Flame, Clock, Truck, ShieldCheck, Soup, Compass, CheckCircle2, AlertCircle } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface OrderTrackerProps {
  order: OrderState;
  onClose: () => void;
  onAdvanceStatus?: (orderId: string) => void;
}

export default function OrderTracker({ order, onClose, onAdvanceStatus }: OrderTrackerProps) {
  const [timeLeft, setTimeLeft] = useState<number>(25 * 60); // 25 minutes in seconds

  const statusToStep: Record<OrderState['status'], number> = {
    'pending': 0,
    'preparing': 1,
    'dum': 2,
    'out_for_delivery': 3,
    'completed': 4,
  };

  const currentStep = statusToStep[order.status] ?? 0;

  const steps = [
    {
      id: 0,
      label: 'Rice boiling & Marinade ready',
      desc: 'Basmati rice is boiled with whole cardamoms, cinnamon, and bay leaves while proteins marinate in rich royal spice yogurt.',
      icon: Soup
    },
    {
      id: 1,
      label: 'Clay Handi Sealed with Dough',
      desc: 'Layers of saffron milk, caramelized mint, and rice are sealed inside a heavy clay pot using kneaded whole-wheat dough.',
      icon: Compass
    },
    {
      id: 2,
      label: 'Slow Cooking under Charcoal (Dum)',
      desc: 'The handi sits over warm embers. Steam circulates, capturing pure, intense aromas in a pressure lock. (Active phase)',
      icon: Flame
    },
    {
      id: 3,
      label: 'Out for Royal Delivery',
      desc: 'The clay handi is packed inside a thick insulation bag and handed over to our delivery partner.',
      icon: Truck
    },
    {
      id: 4,
      label: 'Arrived at your Palace',
      desc: 'Delivered hot! Crack open the dough seal carefully to unleash the steam and release the saffron magic.',
      icon: CheckCircle2
    }
  ];

  // Timer countdown
  useEffect(() => {
    const timerInterval = setInterval(() => {
      setTimeLeft((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);

    return () => {
      clearInterval(timerInterval);
    };
  }, []);

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  return (
    <div className="bg-neutral-950 text-white py-16 px-4 sm:px-6 lg:px-8 min-h-[80vh] flex items-center justify-center relative overflow-hidden">
      {/* Decorative fire glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-brand-orange/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-4xl w-full bg-neutral-900 border border-neutral-800 p-6 sm:p-10 rounded-3xl relative z-10 shadow-2xl">
        
        {/* Tracker Header */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 pb-8 border-b border-neutral-800">
          <div>
            <span className="text-xs font-black text-brand-amber uppercase tracking-widest block mb-1">Live Royal Kitchen Feed</span>
            <h2 className="text-2xl sm:text-3xl font-serif font-black">Tracking Order {order.id}</h2>
            <p className="text-neutral-400 text-xs mt-1">Placed at: {new Date(order.createdAt).toLocaleTimeString()}</p>
          </div>

          <div className="bg-neutral-950 border border-neutral-800 px-6 py-4 rounded-2xl flex items-center space-x-4">
            <Clock className="w-8 h-8 text-brand-orange animate-pulse" />
            <div>
              <span className="text-[10px] text-neutral-500 font-extrabold uppercase tracking-widest block">Est. Feast Time</span>
              <span className="text-2xl font-mono font-black text-brand-amber">{currentStep === 4 ? 'ARRIVED!' : formatTime(timeLeft)}</span>
            </div>
          </div>
        </div>

        {/* Dynamic Simulated progress stepper */}
        <div className="py-10">
          <div className="relative">
            {/* Connector line */}
            <div className="absolute left-6 md:left-1/2 top-4 bottom-4 w-0.5 bg-neutral-800 md:-translate-x-1/2 z-0">
              <motion.div
                className="absolute top-0 bottom-0 left-0 right-0 bg-brand-orange rounded-full"
                style={{ originY: 0 }}
                animate={{ height: `${(currentStep / 4) * 100}%` }}
                transition={{ duration: 1 }}
              />
            </div>

            {/* Steps list */}
            <div className="space-y-10 relative z-10">
              {steps.map((step, idx) => {
                const StepIcon = step.icon;
                const isCompleted = idx < currentStep;
                const isActive = idx === currentStep;
                
                return (
                  <div
                    key={step.id}
                    className={`flex flex-row md:items-center gap-6 md:justify-between ${
                      idx % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'
                    }`}
                  >
                    {/* Circle icon */}
                    <div className="md:w-1/2 flex justify-start md:justify-end md:px-12">
                      <div className={`flex items-center gap-4 ${idx % 2 === 0 ? '' : 'md:flex-row-reverse'}`}>
                        <motion.div
                          className={`w-12 h-12 rounded-xl flex items-center justify-center border-2 transition-all ${
                            isCompleted
                              ? 'bg-brand-orange border-transparent text-neutral-950 shadow-md shadow-orange-500/10'
                              : isActive
                              ? 'bg-neutral-950 border-brand-orange text-brand-orange scale-110 ring-4 ring-orange-500/10'
                              : 'bg-neutral-900 border-neutral-800 text-neutral-500'
                          }`}
                          animate={isActive ? { scale: [1, 1.05, 1] } : {}}
                          transition={isActive ? { repeat: Infinity, duration: 2 } : {}}
                        >
                          <StepIcon className="w-5 h-5" />
                        </motion.div>
                        <div className="md:hidden">
                          <h4 className={`text-sm font-extrabold ${isActive ? 'text-brand-orange' : isCompleted ? 'text-neutral-200' : 'text-neutral-500'}`}>
                            {step.label}
                          </h4>
                          <p className="text-neutral-400 text-xs leading-relaxed mt-1">{step.desc}</p>
                        </div>
                      </div>
                    </div>

                    {/* Middle alignment space */}
                    <div className="hidden md:block w-0" />

                    {/* Step descriptions - Desktop only */}
                    <div className="hidden md:block md:w-1/2 px-12">
                      <div className="space-y-1">
                        <h4 className={`font-display font-extrabold text-base ${
                          isActive ? 'text-brand-orange' : isCompleted ? 'text-neutral-200' : 'text-neutral-500'
                        }`}>
                          {step.label}
                        </h4>
                        <p className="text-neutral-400 text-xs leading-relaxed max-w-sm">{step.desc}</p>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Cheat Code - Fast Forward (for fun interactive testing) */}
        {currentStep < 4 && (
          <div className="bg-neutral-950 p-4 rounded-2xl border border-neutral-800/80 flex flex-col sm:flex-row items-center justify-between gap-4 mt-6">
            <div className="flex items-center space-x-2.5">
              <AlertCircle className="w-5 h-5 text-brand-amber flex-shrink-0" />
              <p className="text-[11px] sm:text-xs text-neutral-400 leading-tight">
                Hungry and can’t wait? Chef Abdul can ignite the charcoal fires! Use the fast forward button.
              </p>
            </div>
            <button
              onClick={() => {
                if (onAdvanceStatus) {
                  onAdvanceStatus(order.id);
                }
              }}
              className="px-4 py-2 bg-neutral-900 border border-neutral-800 hover:border-brand-amber text-brand-amber text-xs font-bold rounded-xl whitespace-nowrap cursor-pointer transition-all"
            >
              🔥 Heat Up Charcoal (+1 Step)
            </button>
          </div>
        )}

        {/* Close Button */}
        <div className="pt-8 border-t border-neutral-800 flex justify-end gap-3 mt-8">
          <button
            onClick={onClose}
            className="px-6 py-3 bg-brand-orange hover:bg-brand-red text-neutral-950 font-display font-extrabold text-xs uppercase tracking-widest rounded-xl transition-all cursor-pointer"
          >
            {currentStep === 4 ? 'Acknowledge Delivery' : 'Return to Home'}
          </button>
        </div>

      </div>
    </div>
  );
}
