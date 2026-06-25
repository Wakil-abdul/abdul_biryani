import React, { useState, useEffect } from 'react';
import { Review } from '../types';
import { PRESET_REVIEWS, MENU_ITEMS } from '../data';
import { Star, MessageSquare, Plus, ThumbsUp, Sparkles, Send, ShieldAlert } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export default function Reviews() {
  const [reviews, setReviews] = useState<Review[]>([]);
  const [name, setName] = useState('');
  const [rating, setRating] = useState<number>(5);
  const [hoveredRating, setHoveredRating] = useState<number | null>(null);
  const [comment, setComment] = useState('');
  const [biryaniType, setBiryaniType] = useState(MENU_ITEMS[0].name);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState(false);

  // Load reviews on mount
  useEffect(() => {
    const saved = localStorage.getItem('abduls_reviews');
    if (saved) {
      try {
        setReviews(JSON.parse(saved));
      } catch (e) {
        setReviews(PRESET_REVIEWS);
      }
    } else {
      setReviews(PRESET_REVIEWS);
    }
  }, []);

  const saveReviews = (updated: Review[]) => {
    setReviews(updated);
    localStorage.setItem('abduls_reviews', JSON.stringify(updated));
  };

  const handleLike = (id: string) => {
    const updated = reviews.map(rev => {
      if (rev.id === id) {
        return { ...rev, likes: rev.likes + 1 };
      }
      return rev;
    });
    saveReviews(updated);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !comment) {
      setError('Please fill out all required fields.');
      return;
    }

    const newReview: Review = {
      id: 'REV-' + Math.floor(1000 + Math.random() * 9000),
      name,
      rating,
      comment,
      biryaniType,
      date: new Date().toISOString().split('T')[0],
      likes: 0,
      avatar: `https://images.unsplash.com/photo-${[
        '1534528741775-53994a69daeb',
        '1539571696357-5a69c17a67c6',
        '1506794778202-cad84cf45f1d',
        '1494790108377-be9c29b29330'
      ][Math.floor(Math.random() * 4)]}?auto=format&fit=crop&q=80&w=120`
    };

    const updated = [newReview, ...reviews];
    saveReviews(updated);

    // Reset Form
    setName('');
    setComment('');
    setRating(5);
    setBiryaniType(MENU_ITEMS[0].name);
    setError('');

    // Trigger Success State
    setSuccess(true);
    setTimeout(() => setSuccess(false), 3000);
  };

  // Calculate Average Rating
  const averageRating = reviews.length > 0
    ? (reviews.reduce((sum, r) => sum + r.rating, 0) / reviews.length).toFixed(1)
    : '5.0';

  return (
    <div className="bg-neutral-900 text-white py-16 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
      {/* Background decorations */}
      <div className="absolute top-1/4 -left-24 w-80 h-80 bg-orange-600/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-1/4 -right-24 w-80 h-80 bg-amber-600/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-6xl mx-auto relative z-10">
        
        {/* Header */}
        <div className="text-center space-y-4 mb-12">
          <div className="inline-flex items-center space-x-1.5 bg-neutral-800 border border-orange-500/30 text-brand-amber px-3 py-1 rounded-full text-xs font-semibold tracking-wider uppercase">
            <Sparkles className="w-3.5 h-3.5 fill-brand-amber" />
            <span>Nawab Feedback</span>
          </div>
          <h2 className="text-3xl sm:text-4.5xl font-serif font-extrabold tracking-tight">
            The Royal Guest Book
          </h2>
          <p className="text-neutral-400 max-w-xl mx-auto text-sm sm:text-base">
            Read stories of spice-hunting, ghee-loving gastrophiles who dined under Chef Abdul's handi roof. Tell us about your royal experience!
          </p>
        </div>

        {/* Dashboard Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          {/* Average Rating Block */}
          <div className="bg-neutral-950 border border-neutral-800/80 rounded-2xl p-6 text-center space-y-2">
            <span className="text-[10px] text-neutral-500 font-extrabold uppercase tracking-widest block">Average Rating</span>
            <div className="flex items-center justify-center space-x-2">
              <span className="text-4xl font-display font-black text-white">{averageRating}</span>
              <span className="text-xl font-bold text-neutral-400">/ 5.0</span>
            </div>
            <div className="flex justify-center text-brand-orange">
              {[1, 2, 3, 4, 5].map((star) => (
                <Star
                  key={star}
                  className={`w-4 h-4 ${
                    star <= Math.round(Number(averageRating)) ? 'fill-brand-orange text-brand-orange' : 'text-neutral-700'
                  }`}
                />
              ))}
            </div>
            <p className="text-xs text-neutral-400 font-medium">Based on {reviews.length} royal decrees</p>
          </div>

          {/* Specialities Block */}
          <div className="bg-neutral-950 border border-neutral-800/80 rounded-2xl p-6 text-center space-y-2">
            <span className="text-[10px] text-neutral-500 font-extrabold uppercase tracking-widest block">Signature Highlight</span>
            <p className="text-base sm:text-lg font-serif font-bold text-brand-amber leading-tight pt-1">
              "Abdul's Shahi Mutton Handi"
            </p>
            <p className="text-xs text-neutral-400 max-w-xs mx-auto">
              Highly praised for fall-off-the-bone tenderness and deep-infused pure saffron threads.
            </p>
          </div>

          {/* Community stats */}
          <div className="bg-neutral-950 border border-neutral-800/80 rounded-2xl p-6 text-center space-y-2">
            <span className="text-[10px] text-neutral-500 font-extrabold uppercase tracking-widest block">Purity Standard</span>
            <span className="text-4xl font-display font-black text-brand-orange">100%</span>
            <p className="text-xs text-neutral-400">
              Desi Ghee, Zero MSG, halal certified proteins, and freshly hand-kneaded sealing dough daily.
            </p>
          </div>
        </div>

        {/* Reviews Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          
          {/* Write Review Panel - Left */}
          <div className="lg:col-span-5 bg-neutral-950 border border-neutral-800/80 rounded-3xl p-6 sm:p-8 space-y-6">
            <h3 className="text-lg font-serif font-bold text-white flex items-center gap-2">
              <MessageSquare className="w-5 h-5 text-brand-orange" />
              <span>Leave Your Decree</span>
            </h3>

            <form onSubmit={handleSubmit} className="space-y-4">
              
              {/* Star Rating selector */}
              <div className="space-y-1.5">
                <label className="text-[11px] font-bold text-neutral-400 uppercase tracking-wider block">Royal Rating</label>
                <div className="flex space-x-2">
                  {[1, 2, 3, 4, 5].map((star) => {
                    const isSelected = star <= rating;
                    const isHovered = hoveredRating !== null && star <= hoveredRating;
                    return (
                      <button
                        type="button"
                        key={star}
                        onClick={() => setRating(star)}
                        onMouseEnter={() => setHoveredRating(star)}
                        onMouseLeave={() => setHoveredRating(null)}
                        className="text-neutral-600 hover:text-brand-orange transition-all cursor-pointer"
                      >
                        <Star
                          className={`w-7 h-7 ${
                            isHovered || isSelected ? 'text-brand-orange fill-brand-orange' : 'text-neutral-700'
                          }`}
                        />
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Name */}
              <div className="space-y-1.5">
                <label className="text-[11px] font-bold text-neutral-400 uppercase tracking-wider block">Your Name / Title</label>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="E.g. Nawab Asif Ali"
                  className="w-full bg-neutral-900 border border-neutral-800 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-brand-orange placeholder-neutral-600 text-white transition-all"
                />
              </div>

              {/* Biryani Select */}
              <div className="space-y-1.5">
                <label className="text-[11px] font-bold text-neutral-400 uppercase tracking-wider block">Delicacy tasted</label>
                <select
                  value={biryaniType}
                  onChange={(e) => setBiryaniType(e.target.value)}
                  className="w-full bg-neutral-900 border border-neutral-800 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-brand-orange text-neutral-300 cursor-pointer"
                >
                  {MENU_ITEMS.map(item => (
                    <option key={item.id} value={item.name}>{item.name}</option>
                  ))}
                </select>
              </div>

              {/* Review Comment */}
              <div className="space-y-1.5">
                <label className="text-[11px] font-bold text-neutral-400 uppercase tracking-wider block">Your Experience Decree</label>
                <textarea
                  required
                  value={comment}
                  onChange={(e) => setComment(e.target.value)}
                  placeholder="Tell other food lovers about the fragrance, rice length, soft meats, or raita cooler..."
                  rows={4}
                  className="w-full bg-neutral-900 border border-neutral-800 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-brand-orange placeholder-neutral-600 text-white transition-all resize-none"
                />
              </div>

              {error && (
                <p className="text-xs text-red-400 font-semibold bg-red-950/20 p-2.5 rounded-lg border border-red-900/20 flex items-center">
                  <ShieldAlert className="w-4 h-4 mr-1.5" /> {error}
                </p>
              )}

              <button
                type="submit"
                className="w-full py-3.5 bg-gradient-to-r from-brand-orange to-brand-amber hover:from-brand-orange hover:to-brand-red text-neutral-950 font-display font-black text-xs uppercase tracking-widest rounded-xl transition-all shadow-md flex items-center justify-center space-x-2 cursor-pointer"
              >
                <Send className="w-4 h-4" />
                <span>Submit Feedback</span>
              </button>

            </form>

            <AnimatePresence>
              {success && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 10 }}
                  className="bg-emerald-500/10 border border-emerald-500/20 p-4 rounded-xl flex items-start space-x-2 text-emerald-400 text-xs font-semibold"
                >
                  <span>✓</span>
                  <span>Decree recorded successfully! Thank you for sharing your experience.</span>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Live Reviews List - Right */}
          <div className="lg:col-span-7 space-y-6 max-h-[550px] overflow-y-auto pr-2">
            <h3 className="text-lg font-serif font-bold text-neutral-400">Feed of Live decrees:</h3>
            
            {reviews.map((rev) => (
              <div
                key={rev.id}
                className="bg-neutral-950 border border-neutral-850 p-5 rounded-3xl space-y-4 relative"
              >
                <div className="flex items-start gap-3">
                  {/* Avatar */}
                  <div className="w-10 h-10 rounded-full overflow-hidden flex-shrink-0 bg-neutral-800 border border-neutral-700">
                    <img
                      src={rev.avatar || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=120'}
                      alt={rev.name}
                      className="w-full h-full object-cover"
                      referrerPolicy="no-referrer"
                    />
                  </div>

                  {/* Top line */}
                  <div className="flex-grow space-y-0.5">
                    <div className="flex items-center justify-between">
                      <h4 className="font-display font-bold text-sm text-white">{rev.name}</h4>
                      <span className="text-[10px] text-neutral-500 font-mono font-bold">{rev.date}</span>
                    </div>

                    <div className="flex items-center space-x-2">
                      <div className="flex text-brand-orange">
                        {[1, 2, 3, 4, 5].map((star) => (
                          <Star
                            key={star}
                            className={`w-3.5 h-3.5 ${
                              star <= rev.rating ? 'fill-brand-orange text-brand-orange' : 'text-neutral-700'
                            }`}
                          />
                        ))}
                      </div>
                      <span className="text-[10px] text-neutral-500 font-semibold uppercase tracking-wider block">
                        Verified Feast
                      </span>
                    </div>
                  </div>
                </div>

                {/* Delicacy Tag */}
                {rev.biryaniType && (
                  <p className="text-[10px] bg-neutral-900 border border-neutral-800 text-neutral-400 px-3 py-1 rounded-lg inline-block font-bold">
                    Dish: {rev.biryaniType}
                  </p>
                )}

                {/* Comment */}
                <p className="text-xs sm:text-sm text-neutral-300 leading-relaxed font-light">
                  "{rev.comment}"
                </p>

                {/* Likes action */}
                <div className="flex justify-between items-center pt-2 border-t border-neutral-900 text-xs">
                  <span className="text-neutral-500 text-[10px] font-mono">ID: {rev.id}</span>
                  
                  <button
                    onClick={() => handleLike(rev.id)}
                    className="flex items-center space-x-1.5 text-neutral-400 hover:text-brand-orange transition-colors cursor-pointer group"
                  >
                    <ThumbsUp className="w-3.5 h-3.5 group-hover:scale-110 transition-transform" />
                    <span className="font-bold text-[11px]">{rev.likes} Likes</span>
                  </button>
                </div>
              </div>
            ))}
          </div>

        </div>
      </div>
    </div>
  );
}
