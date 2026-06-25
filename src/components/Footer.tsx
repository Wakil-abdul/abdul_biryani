import React from 'react';
import { Flame, MapPin, Phone, Mail, Clock, Award, ShieldAlert } from 'lucide-react';
import { motion } from 'motion/react';

interface FooterProps {
  setActiveTab: (tab: string) => void;
}

export default function Footer({ setActiveTab }: FooterProps) {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-neutral-950 text-white border-t border-neutral-900 pt-16 pb-8 relative overflow-hidden">
      <div className="absolute top-0 left-1/4 w-80 h-80 bg-orange-600/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10 pb-12 border-b border-neutral-900">
          
          {/* Logo / Brand Info */}
          <div className="space-y-4">
            <div className="flex items-center space-x-2.5 cursor-pointer" onClick={() => setActiveTab('home')}>
              <div className="w-10 h-10 bg-gradient-to-tr from-brand-orange to-brand-amber rounded-xl flex items-center justify-center shadow-lg shadow-orange-500/10">
                <span className="text-lg font-black text-neutral-950">A</span>
              </div>
              <div>
                <span className="font-display font-black text-lg tracking-tight bg-gradient-to-r from-white via-brand-amber to-brand-orange bg-clip-text text-transparent">
                  Abdul's Biryani
                </span>
                <p className="text-[9px] uppercase tracking-widest text-orange-400 font-medium">The Art of Dum Cooking</p>
              </div>
            </div>
            <p className="text-neutral-400 text-xs leading-relaxed font-light">
              We slow-cook with high-grade Kashmiri saffron, pure organic ghee, and freshly layered marinades inside traditional clay pots under flour seals. Taste the emperor’s royal feast today.
            </p>
          </div>

          {/* Quick Links */}
          <div className="space-y-4">
            <h4 className="text-xs font-black text-white uppercase tracking-widest block border-b border-neutral-900 pb-2">The Palace Menu</h4>
            <ul className="space-y-2 text-xs text-neutral-400 font-medium">
              <li>
                <button onClick={() => setActiveTab('menu')} className="hover:text-brand-orange transition-colors cursor-pointer text-left">
                  Explore Traditional Menu
                </button>
              </li>
              <li>
                <button onClick={() => setActiveTab('about')} className="hover:text-brand-orange transition-colors cursor-pointer text-left">
                  About Us & Legacy
                </button>
              </li>
              <li>
                <button onClick={() => setActiveTab('contact')} className="hover:text-brand-orange transition-colors cursor-pointer text-left">
                  Contact Us & Catering
                </button>
              </li>
            </ul>
          </div>

          {/* Timing details */}
          <div className="space-y-4">
            <h4 className="text-xs font-black text-white uppercase tracking-widest block border-b border-neutral-900 pb-2">Royal Hours</h4>
            <div className="space-y-3 text-xs text-neutral-400">
              <div className="flex items-start space-x-2">
                <Clock className="w-4 h-4 text-brand-orange flex-shrink-0 mt-0.5" />
                <div>
                  <p className="font-bold text-neutral-300">Daily Lunch Service</p>
                  <p className="text-[11px] text-neutral-500">11:30 AM — 3:30 PM</p>
                </div>
              </div>
              <div className="flex items-start space-x-2">
                <Clock className="w-4 h-4 text-brand-orange flex-shrink-0 mt-0.5" />
                <div>
                  <p className="font-bold text-neutral-300">Daily Dinner Service</p>
                  <p className="text-[11px] text-neutral-500">6:30 PM — 11:30 PM</p>
                </div>
              </div>
            </div>
          </div>

          {/* Contact Details */}
          <div className="space-y-4">
            <h4 className="text-xs font-black text-white uppercase tracking-widest block border-b border-neutral-900 pb-2">Contact Palace</h4>
            <div className="space-y-3 text-xs text-neutral-400">
              <div className="flex items-start space-x-2">
                <MapPin className="w-4 h-4 text-brand-orange flex-shrink-0 mt-0.5" />
                <span className="leading-relaxed">102 Royal Handi Boulevard, Charminar Lane, Hyderabad, Telangana, 500002</span>
              </div>
              <div className="flex items-center space-x-2">
                <Phone className="w-4 h-4 text-brand-orange flex-shrink-0" />
                <span>+91 98765 43210</span>
              </div>
              <div className="flex items-center space-x-2">
                <Mail className="w-4 h-4 text-brand-orange flex-shrink-0" />
                <span>dining@abdulsbiryani.com</span>
              </div>
            </div>
          </div>

        </div>

        {/* Outer credit bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-neutral-500 font-medium">
          <p>© {currentYear} Abdul's Biryani. All royal rights reserved.</p>
          <div className="flex items-center space-x-4">
            <span className="flex items-center space-x-1 hover:text-white transition-colors cursor-pointer">
              <Award className="w-3.5 h-3.5 text-brand-orange" />
              <span>100% Ghee & Halal Guaranteed</span>
            </span>
            <span>|</span>
            <span className="hover:text-white transition-colors cursor-pointer">Terms of Feast</span>
          </div>
        </div>

      </div>
    </footer>
  );
}
