import React, { useState } from 'react';
import { MapPin, Phone, Mail, Clock, Send, Sparkles, CheckCircle2, AlertTriangle, ShieldAlert } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export default function ContactUs() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [subject, setSubject] = useState('catering');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !email || !message) {
      setError('Noble Guest, please fill in all the required credentials.');
      return;
    }
    setError('');
    // Simulate API request
    setSubmitted(true);
  };

  const handleReset = () => {
    setName('');
    setEmail('');
    setPhone('');
    setSubject('catering');
    setMessage('');
    setSubmitted(false);
  };

  const contactOptions = [
    {
      icon: Phone,
      title: "Royal Hotline",
      desc: "Instant orders or private dining",
      details: "+91 98765 43210 / +91 98765 43211"
    },
    {
      icon: Mail,
      title: "Electronic Mail",
      desc: "For banquets, catering & feedback",
      details: "nawab@abdulsbiryani.com"
    },
    {
      icon: MapPin,
      title: "The Palace Coordinates",
      desc: "Visit our grand heritage flagship",
      details: "12, Saffron Heights, Hazratganj, Lucknow, UP - 226001"
    },
    {
      icon: Clock,
      title: "Emperor's Hours",
      desc: "Available for dining and royal delivery",
      details: "Monday - Sunday: 11:00 AM - 11:30 PM"
    }
  ];

  return (
    <div className="bg-neutral-950 text-white min-h-screen py-16">
      {/* Outer Header */}
      <div className="relative overflow-hidden bg-neutral-900 border-b border-orange-500/10 py-24 px-4 sm:px-6 lg:px-8 text-center">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-96 h-96 bg-brand-orange/10 rounded-full blur-3xl pointer-events-none" />
        <div className="relative z-10 max-w-3xl mx-auto space-y-4">
          <span className="text-xs font-black tracking-widest text-brand-amber uppercase block">Get In Touch</span>
          <h1 className="text-4xl sm:text-5xl font-serif font-black tracking-tight leading-tight">
            Connect with <span className="text-brand-orange italic font-normal">the Palace Kitchen</span>
          </h1>
          <p className="text-neutral-400 text-sm sm:text-base max-w-xl mx-auto">
            Whether you have a query about bulk catering for an imperial wedding, feedback on our dum spice levels, or just want to send greetings, our doors are always open.
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          
          {/* Coordinates Block */}
          <div className="lg:col-span-5 space-y-8">
            <div className="space-y-4">
              <span className="text-xs font-black tracking-widest text-brand-amber uppercase block">Contact Information</span>
              <h2 className="text-2xl sm:text-3xl font-serif font-black text-white">Our Royal Coordinates</h2>
              <p className="text-neutral-400 text-xs sm:text-sm leading-relaxed">
                Connect directly with our chefs or general managers. We handle wedding menus, private premium banquets, and customized dry-spice hampers.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-6">
              {contactOptions.map((opt, i) => {
                const Icon = opt.icon;
                return (
                  <div key={i} className="bg-neutral-900/60 border border-neutral-850 p-5 rounded-2.5xl flex items-start gap-4">
                    <div className="w-10 h-10 rounded-xl bg-brand-orange/10 flex items-center justify-center text-brand-orange border border-brand-orange/20 flex-shrink-0">
                      <Icon className="w-5 h-5" />
                    </div>
                    <div>
                      <h4 className="font-display font-bold text-xs sm:text-sm text-brand-amber">{opt.title}</h4>
                      <p className="text-[11px] text-neutral-400 mt-0.5">{opt.desc}</p>
                      <p className="text-xs text-white font-mono font-medium mt-1.5 leading-relaxed">{opt.details}</p>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Micro Map Mock */}
            <div className="bg-neutral-900 border border-neutral-850 p-6 rounded-3.5xl space-y-4">
              <h4 className="font-display font-extrabold text-xs text-white uppercase tracking-wider">Heritage Landmark</h4>
              <p className="text-xs text-neutral-400">Located directly opposite the old heritage gate of Hazratganj. Ample secure valet parking is available for all visiting guest carriages.</p>
              <div className="h-40 rounded-2xl bg-neutral-950 border border-neutral-800 relative overflow-hidden flex items-center justify-center text-center">
                <div className="absolute inset-0 bg-[radial-gradient(#262626_1px,transparent_1px)] bg-[size:16px_16px] opacity-40" />
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 flex flex-col items-center space-y-2">
                  <div className="relative">
                    <MapPin className="w-8 h-8 text-brand-orange fill-brand-orange/20 animate-bounce" />
                    <span className="absolute -bottom-1 left-1 w-6 h-1.5 bg-neutral-900/60 rounded-full filter blur-sm" />
                  </div>
                  <span className="text-xs font-bold text-brand-amber">Abdul's Palace Flagship</span>
                  <span className="text-[10px] text-neutral-500">Hazratganj, Lucknow</span>
                </div>
              </div>
            </div>
          </div>

          {/* Form Block */}
          <div className="lg:col-span-7 bg-neutral-900/40 border border-neutral-850 p-6 sm:p-10 rounded-3.5xl relative">
            <div className="absolute top-4 right-4 text-neutral-800">
              <Sparkles className="w-12 h-12" />
            </div>

            <AnimatePresence mode="wait">
              {!submitted ? (
                <motion.form 
                  key="form"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  onSubmit={handleSubmit} 
                  className="space-y-6"
                >
                  <div className="space-y-2">
                    <h3 className="font-display font-black text-lg sm:text-xl text-white">Send an Imperial Message</h3>
                    <p className="text-xs text-neutral-400">Fill in the fields below and we shall reply to your scroll within 24 royal hours.</p>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                      <label className="text-xs font-bold text-neutral-400 uppercase tracking-widest block">Noble Name <span className="text-brand-orange">*</span></label>
                      <input
                        type="text"
                        required
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Nawab / Begum Name"
                        className="w-full px-4 py-3 bg-neutral-950 border border-neutral-800 rounded-xl text-xs text-white placeholder-neutral-500 focus:outline-none focus:border-brand-orange font-medium"
                      />
                    </div>
                    <div className="space-y-1.5">
                      <label className="text-xs font-bold text-neutral-400 uppercase tracking-widest block">Email Address <span className="text-brand-orange">*</span></label>
                      <input
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="e.g. nawab@domain.com"
                        className="w-full px-4 py-3 bg-neutral-950 border border-neutral-800 rounded-xl text-xs text-white placeholder-neutral-500 focus:outline-none focus:border-brand-orange font-mono"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                      <label className="text-xs font-bold text-neutral-400 uppercase tracking-widest block">Phone Number</label>
                      <input
                        type="tel"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="e.g. +91 98765 XXXXX"
                        className="w-full px-4 py-3 bg-neutral-950 border border-neutral-800 rounded-xl text-xs text-white placeholder-neutral-500 focus:outline-none focus:border-brand-orange font-mono"
                      />
                    </div>
                    <div className="space-y-1.5">
                      <label className="text-xs font-bold text-neutral-400 uppercase tracking-widest block">Subject of Scroll</label>
                      <select
                        value={subject}
                        onChange={(e) => setSubject(e.target.value)}
                        className="w-full px-4 py-3 bg-neutral-950 border border-neutral-800 rounded-xl text-xs text-white focus:outline-none focus:border-brand-orange font-medium appearance-none cursor-pointer"
                      >
                        <option value="catering">Bulk Imperial Catering (50+ handis)</option>
                        <option value="feedback">Kitchen / Taste Feedback</option>
                        <option value="franchise">Franchise & Palace Partnerships</option>
                        <option value="other">General Banqueting Inquiry</option>
                      </select>
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-neutral-400 uppercase tracking-widest block">Your Message <span className="text-brand-orange">*</span></label>
                    <textarea
                      required
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="Write your noble message or catering specifications here..."
                      rows={5}
                      className="w-full px-4 py-3 bg-neutral-950 border border-neutral-800 rounded-xl text-xs text-white placeholder-neutral-500 focus:outline-none focus:border-brand-orange resize-none font-medium leading-relaxed"
                    />
                  </div>

                  {error && (
                    <div className="p-3 bg-red-950/20 border border-red-900/30 text-xs text-red-400 font-semibold rounded-xl flex items-center gap-2">
                      <ShieldAlert className="w-4 h-4 text-red-400 flex-shrink-0" />
                      <span>{error}</span>
                    </div>
                  )}

                  <button
                    type="submit"
                    className="w-full py-4 bg-gradient-to-r from-brand-orange to-brand-amber hover:from-brand-orange hover:to-brand-red text-neutral-950 font-display font-black text-xs uppercase tracking-widest rounded-xl transition-all shadow-md cursor-pointer flex items-center justify-center space-x-2"
                  >
                    <Send className="w-3.5 h-3.5" />
                    <span>Send Royal Message</span>
                  </button>
                </motion.form>
              ) : (
                <motion.div 
                  key="success"
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  className="py-16 text-center space-y-6 flex flex-col items-center justify-center h-full"
                >
                  <div className="w-16 h-16 rounded-full bg-emerald-500/10 border-2 border-emerald-500 flex items-center justify-center text-emerald-500 animate-bounce">
                    <CheckCircle2 className="w-8 h-8" />
                  </div>
                  
                  <div className="space-y-2.5 max-w-md">
                    <h3 className="font-display font-black text-xl text-white">Scroll Dispatched Successfully!</h3>
                    <p className="text-xs text-neutral-400 leading-relaxed">
                      Thank you, noble <strong className="text-brand-amber font-bold">{name}</strong>. Your catering & feedback scroll has been successfully carried to our Palace Kitchen. Chef Abdul's personal scroll-keeper will review and get back to you shortly.
                    </p>
                  </div>

                  <div className="pt-4 flex gap-3">
                    <button
                      type="button"
                      onClick={handleReset}
                      className="px-5 py-2.5 bg-neutral-900 border border-neutral-800 text-neutral-400 hover:text-white font-bold text-xs uppercase rounded-xl transition-colors cursor-pointer"
                    >
                      Send Another Message
                    </button>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

        </div>
      </div>
    </div>
  );
}
