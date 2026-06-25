import React from 'react';
import { Award, ShieldCheck, Heart, ChefHat, Users, Flame, Utensils, Sparkles } from 'lucide-react';
import { motion } from 'motion/react';

export default function AboutUs() {
  const values = [
    {
      icon: ChefHat,
      title: "Generational Recipe",
      desc: "Our spices are direct descendents of royal Mughal spice ratios, blended in-house without machine heat to preserve natural oils."
    },
    {
      icon: Flame,
      title: "100% Charcoal Dum",
      desc: "We strictly never use gas or electrical steamers. Every clay pot sits over dying charcoal embers for authentic slow cooked vapor pressure."
    },
    {
      icon: ShieldCheck,
      title: "Pristine Ingredients",
      desc: "From 2-year double-aged Basmati to single-farm organic ghee and pure Kashmiri saffron threads, we compromise on absolutely nothing."
    },
    {
      icon: Users,
      title: "The Guest is Sovereign",
      desc: "Following the ancient principle of 'Atithi Devo Bhava', we serve every single client with the devotion fit for a royalty."
    }
  ];

  const timeline = [
    {
      year: "1986",
      title: "The First Clay Pot",
      desc: "Master Chef Abdul started a humble roadside stall in old Lucknow, cooking just one single handi of mutton biryani per day."
    },
    {
      year: "1998",
      title: "The Royal Invitation",
      desc: "Invited to cater for royal banquets, establishing our legacy as the premier choice for authentic slow-cooked dum delicacies."
    },
    {
      year: "2010",
      title: "Preserving the Heritage",
      desc: "Opened our signature flagship Palace, introducing a custom-built mud and charcoal kitchen to keep the traditional wood-fire method alive."
    },
    {
      year: "2026",
      title: "Modern Delivery, Ancient Taste",
      desc: "Adapting modern hygienic packaging with clay-pot delivery, letting you break the sealed flour dough right at your dining table."
    }
  ];

  return (
    <div className="bg-neutral-950 text-white min-h-screen py-16">
      {/* Outer Banner */}
      <div className="relative overflow-hidden bg-neutral-900 border-b border-orange-500/10 py-24 px-4 sm:px-6 lg:px-8 text-center">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-96 h-96 bg-brand-orange/10 rounded-full blur-3xl pointer-events-none" />
        <div className="relative z-10 max-w-3xl mx-auto space-y-4">
          <span className="text-xs font-black tracking-widest text-brand-amber uppercase block">Our Legacy & Mission</span>
          <h1 className="text-4xl sm:text-5xl font-serif font-black tracking-tight leading-tight">
            The Legend of <span className="text-brand-orange italic font-normal">Abdul's Biryani</span>
          </h1>
          <p className="text-neutral-400 text-sm sm:text-base max-w-xl mx-auto">
            Decades of slow-cooking, secret spice formulations, and clay-pot dedication that brings the genuine taste of Lucknow's grandest banquets straight to your plate.
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 space-y-32">
        {/* Story Section */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-6 space-y-6">
            <div className="inline-flex items-center space-x-1.5 bg-neutral-900 border border-brand-orange/30 text-brand-amber px-3 py-1 rounded-full text-xs font-bold uppercase">
              <Sparkles className="w-3.5 h-3.5" />
              <span>40 Years of Culinary Craft</span>
            </div>
            <h2 className="text-3xl sm:text-4.5xl font-serif font-black tracking-tight text-white leading-tight">
              Honoring the Ancient <br />
              <span className="text-brand-orange italic font-normal">Traditions of Lucknow</span>
            </h2>
            <p className="text-neutral-400 text-sm sm:text-base leading-relaxed font-light">
              It takes years of discipline to understand the behavior of steam. Unlike commercial kitchens that boil meat and rice separately and toss them in yellow dye, Master Chef Abdul’s method relies strictly on the slow heat of embers.
            </p>
            <p className="text-neutral-400 text-sm sm:text-base leading-relaxed font-light">
              Each handi is sealed with freshly kneaded wheat dough (atta). As the heat rises, the dough solidifies, locking in all moisture, aroma, and the pure flavors of marinated meat and spices. The meat tenderizes within its own fats, resulting in a biryani that is wonderfully fragrant and perfectly moist.
            </p>
            <div className="p-5 bg-neutral-900 border border-neutral-850 rounded-2.5xl flex items-start gap-4">
              <Award className="w-6 h-6 text-brand-orange flex-shrink-0 mt-0.5" />
              <div>
                <h4 className="font-display font-extrabold text-sm text-white">The Royal Seal of Purity</h4>
                <p className="text-xs text-neutral-400 mt-1 leading-relaxed">
                  Every clay pot is individually seasoned and hand-packed. We guarantee that no artificial coloring, MSGs, or vegetable trans-fats ever enter our royal kitchen.
                </p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-6 relative">
            <div className="aspect-[4/3] rounded-3.5xl overflow-hidden border border-neutral-800 shadow-2xl relative">
              <img 
                src="https://images.unsplash.com/photo-1543353071-10c8ba85a904?auto=format&fit=crop&q=80&w=800" 
                alt="Serving authentic royal Biryani"
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-neutral-950/60 to-transparent" />
            </div>
            {/* Abs Card */}
            <div className="absolute -bottom-6 -left-6 bg-brand-orange text-neutral-950 p-5 rounded-2.5xl shadow-xl flex items-center space-x-3.5 max-w-xs">
              <Utensils className="w-8 h-8 flex-shrink-0" />
              <div>
                <h4 className="font-display font-black text-xs uppercase tracking-wider">True Lucknowi Heritage</h4>
                <p className="text-[10px] text-neutral-900 font-bold mt-0.5">Slow-steamed to perfection inside real clay handis.</p>
              </div>
            </div>
          </div>
        </div>

        {/* Our Core Values */}
        <div className="space-y-12">
          <div className="text-center space-y-4 max-w-xl mx-auto">
            <span className="text-xs font-black tracking-widest text-brand-amber uppercase block">Our Philosophy</span>
            <h2 className="text-2xl sm:text-4xl font-serif font-black">Four Golden Pillars of our Kitchen</h2>
            <p className="text-neutral-400 text-xs sm:text-sm">We believe that great food requires absolute honesty in preparation, uncompromised materials, and infinite patience.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((v, i) => {
              const Icon = v.icon;
              return (
                <div key={i} className="bg-neutral-900/40 border border-neutral-850 p-6 rounded-2.5xl space-y-4">
                  <div className="w-10 h-10 rounded-xl bg-brand-orange/10 flex items-center justify-center text-brand-orange border border-brand-orange/20">
                    <Icon className="w-5 h-5" />
                  </div>
                  <h3 className="font-display font-extrabold text-sm text-brand-amber">{v.title}</h3>
                  <p className="text-xs text-neutral-400 leading-relaxed font-light">{v.desc}</p>
                </div>
              );
            })}
          </div>
        </div>

        {/* Timeline Journey */}
        <div className="space-y-16">
          <div className="text-center space-y-4 max-w-xl mx-auto">
            <span className="text-xs font-black tracking-widest text-brand-amber uppercase block">Our Journey</span>
            <h2 className="text-2xl sm:text-4xl font-serif font-black">Timeline of Imperial Flavors</h2>
            <p className="text-neutral-400 text-xs sm:text-sm">Trace the history of Master Chef Abdul's original clay-oven kitchen from Lucknow to your doorstep.</p>
          </div>

          <div className="relative border-l-2 border-neutral-800 ml-4 md:ml-32 space-y-12">
            {timeline.map((item, i) => (
              <div key={i} className="relative pl-8 sm:pl-12">
                {/* Timeline circle */}
                <span className="absolute -left-3 top-1.5 w-6 h-6 rounded-full bg-neutral-950 border-4 border-brand-orange flex items-center justify-center shadow-md shadow-brand-orange/20" />
                
                {/* Year Label */}
                <div className="absolute -left-16 sm:-left-32 top-1 w-12 text-right hidden sm:block">
                  <span className="text-lg font-black font-mono text-brand-orange">{item.year}</span>
                </div>

                <div className="space-y-1.5 max-w-2xl bg-neutral-900/60 p-5 border border-neutral-850 rounded-2.5xl">
                  <span className="text-xs font-bold text-brand-orange block sm:hidden">{item.year}</span>
                  <h3 className="font-display font-extrabold text-sm text-white">{item.title}</h3>
                  <p className="text-xs text-neutral-400 leading-relaxed font-light">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Call to action */}
        <div className="bg-gradient-to-r from-orange-600/10 to-amber-600/5 border border-orange-500/20 rounded-3.5xl p-8 sm:p-12 text-center space-y-6 relative overflow-hidden">
          <div className="absolute inset-0 bg-brand-orange/5 rounded-full blur-3xl pointer-events-none" />
          <h2 className="text-2xl sm:text-3.5xl font-serif font-black tracking-tight text-white max-w-xl mx-auto leading-tight">
            Ready to Taste the Royal Legacy?
          </h2>
          <p className="text-neutral-400 text-xs sm:text-sm max-w-md mx-auto leading-relaxed">
            Every order is fresh-cooked inside its individual clay handi and wheat-dough sealed. Experience Lucknow's true culinary art.
          </p>
          <div>
            <span className="inline-block px-4 py-2 bg-neutral-950/80 rounded-full border border-neutral-800 text-[10px] uppercase font-bold text-brand-amber">
              Open daily: 11:00 AM - 11:30 PM
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
