import { MenuItem, Review } from './types';

export const MENU_ITEMS: MenuItem[] = [
  {
    id: 'b1',
    name: "Abdul's Signature Shahi Dum Biryani (Mutton)",
    description: "Chef Abdul's masterpiece. Ultra-premium, tender pasture-raised mutton slow-cooked 'dum style' in traditional clay handis for 6 hours, infused with double-saffron strands, secret spice mix, and ghee-crisped red onions. Served with custom Mirchi ka Salan and Raita.",
    price: 480,
    category: 'biryani',
    spiceLevel: 3,
    image: 'https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?auto=format&fit=crop&q=80&w=800',
    isPopular: true,
    isChefSpecial: true,
    isVeg: false,
    isGlutenFree: true,
    prepTimeMinutes: 35
  },
  {
    id: 'b2',
    name: 'Hyderabadi Kachhi Yakhni Chicken Biryani',
    description: "Authentic Hyderabadi classic. Raw succulent chicken pieces marinated in thick spice-yogurt overnight, layered with semi-cooked, long-grain basmati rice, mint, cilantro, and pure saffron. Slow-steamed to ultimate perfection.",
    price: 390,
    category: 'biryani',
    spiceLevel: 3,
    image: 'https://images.unsplash.com/photo-1633945274405-b6c8069047b0?auto=format&fit=crop&q=80&w=800',
    isPopular: true,
    isChefSpecial: false,
    isVeg: false,
    isGlutenFree: true,
    prepTimeMinutes: 25
  },
  {
    id: 'b3',
    name: 'Kolkata Royal Egg & Potato Dum Biryani',
    description: "A beloved classic. Extremely fragrant, mild basmati cooked with gold-seared boiled eggs, melt-in-the-mouth slow-boiled potato, cooked with a touch of kewra water and sweet mitha athar.",
    price: 290,
    category: 'biryani',
    spiceLevel: 1,
    image: 'https://images.unsplash.com/photo-1543353071-10c8ba85a904?auto=format&fit=crop&q=80&w=800',
    isPopular: false,
    isChefSpecial: false,
    isVeg: true,
    isGlutenFree: true,
    prepTimeMinutes: 20
  },
  {
    id: 'b4',
    name: 'Nawabi Zafrani Kathal (Jackfruit) Biryani',
    description: "The vegetarian's crown jewel. Tender baby jackfruit chunks marinated in royal Awadhi spices, layered with aromatic basmati, caramelized onions, rose petals, and whole spices, cooked under a flour dough seal.",
    price: 340,
    category: 'biryani',
    spiceLevel: 2,
    image: 'https://images.unsplash.com/photo-1645177625172-595e25c0 db0a?auto=format&fit=crop&q=80&w=800',
    isPopular: false,
    isChefSpecial: true,
    isVeg: true,
    isGlutenFree: true,
    prepTimeMinutes: 30
  },
  {
    id: 'b5',
    name: 'Malabar Ghee Prawn Biryani',
    description: "Coastal deliciousness. Fragrant, thin Jeerakasala (Kaima) rice cooked in pure ghee, layered with juicy tiger prawns in a spicy coconut-fennel gravy, roasted cashew nuts, and golden raisins.",
    price: 450,
    category: 'biryani',
    spiceLevel: 2,
    image: 'https://images.unsplash.com/photo-1512058564366-18510be2db19?auto=format&fit=crop&q=80&w=800',
    isPopular: true,
    isChefSpecial: false,
    isVeg: false,
    isGlutenFree: false,
    prepTimeMinutes: 30
  },
  {
    id: 'b6',
    name: 'Paneer Tikka Makhani Dum Biryani',
    description: "Chargrilled clay-oven paneer tikka cubes cooked in a rich, buttery, spiced tomato makhani gravy, layered with pristine saffron rice and fresh mint leaves.",
    price: 320,
    category: 'biryani',
    spiceLevel: 2,
    image: 'https://images.unsplash.com/photo-1596797038530-2c107229654b?auto=format&fit=crop&q=80&w=800',
    isPopular: false,
    isChefSpecial: false,
    isVeg: true,
    isGlutenFree: true,
    prepTimeMinutes: 25
  },
  {
    id: 's1',
    name: 'Crispy Curry-Leaf Chicken 65',
    description: "Bite-sized chicken nuggets marinated in curry leaf paste, yoghurt, and fiery southern spices, deep-fried to a deep red, crispy finish. Served with green chutney.",
    price: 240,
    category: 'sides',
    spiceLevel: 3,
    image: 'https://images.unsplash.com/photo-1610057099443-fde8c4d50f91?auto=format&fit=crop&q=80&w=800',
    isPopular: true,
    isChefSpecial: false,
    isVeg: false,
    isGlutenFree: true,
    prepTimeMinutes: 15
  },
  {
    id: 's2',
    name: 'Spicy Peanut Mirchi ka Salan',
    description: "A rich, classic accompaniment. Thick curry crafted with slow-roasted peanuts, sesame seeds, tamarind pulp, and deseeded whole long green chillies. Ideal companion to any Biryani.",
    price: 90,
    category: 'sides',
    spiceLevel: 2,
    image: 'https://images.unsplash.com/photo-1601050690597-df056fb4ce78?auto=format&fit=crop&q=80&w=800',
    isPopular: false,
    isChefSpecial: false,
    isVeg: true,
    isGlutenFree: true,
    prepTimeMinutes: 10
  },
  {
    id: 's3',
    name: 'Mint Raita with Roasted Cumin',
    description: "Cooling and refreshing. Thick whisked curd mixed with fresh mint paste, grated cucumbers, chopped green chillies, and dry-roasted crushed cumin seeds.",
    price: 60,
    category: 'sides',
    spiceLevel: 1,
    image: 'https://images.unsplash.com/photo-1485962398705-ef6a13c41e8f?auto=format&fit=crop&q=80&w=800',
    isPopular: false,
    isChefSpecial: false,
    isVeg: true,
    isGlutenFree: true,
    prepTimeMinutes: 5
  },
  {
    id: 'd1',
    name: 'Royal Shahi Tukda (Double ka Meetha)',
    description: "The dessert of emperors. Golden ghee-fried bread slices soaked in fragrant cardamom sugar syrup, drenched in thick, slow-reduced pistachio-cardamom Rabri, and gilded with pure edible silver foil (Vark).",
    price: 180,
    category: 'desserts',
    spiceLevel: 1,
    image: 'https://images.unsplash.com/photo-1601050690597-df056fb4ce78?auto=format&fit=crop&q=80&w=800', // standard close-up dessert
    isPopular: true,
    isChefSpecial: true,
    isVeg: true,
    isGlutenFree: false,
    prepTimeMinutes: 12
  },
  {
    id: 'd2',
    name: 'Zafrani Clay-Pot Phirni',
    description: "Classic slow-cooked ground basmati rice pudding sweetened and enriched with whole milk, infused with pure saffron strands, green cardamom, and almonds, set in traditional clay bowls (shakoras).",
    price: 140,
    category: 'desserts',
    spiceLevel: 1,
    image: 'https://images.unsplash.com/photo-1587314168485-3236d6710814?auto=format&fit=crop&q=80&w=800',
    isPopular: false,
    isChefSpecial: false,
    isVeg: true,
    isGlutenFree: true,
    prepTimeMinutes: 5
  },
  {
    id: 'dr1',
    name: 'Zafrani Mango Lassi Royale',
    description: "Thick, creamy yogurt lassi blended with sweet, fragrant Alphonso mango pulp, flavored with rosewater, and loaded with pistachio slivers and pure Kashmiri saffron strands.",
    price: 150,
    category: 'drinks',
    spiceLevel: 1,
    image: 'https://images.unsplash.com/photo-1571006882894-134024c527e4?auto=format&fit=crop&q=80&w=800',
    isPopular: true,
    isChefSpecial: true,
    isVeg: true,
    isGlutenFree: true,
    prepTimeMinutes: 8
  },
  {
    id: 'dr2',
    name: 'Fresh Lime Mint Cooler',
    description: "Ice-cold sparkling soda muddled with zesty fresh lime, crushed spearmint leaves, black salt, and roasted cumin powder. The ultimate digestive drink.",
    price: 90,
    category: 'drinks',
    spiceLevel: 1,
    image: 'https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?auto=format&fit=crop&q=80&w=800',
    isPopular: false,
    isChefSpecial: false,
    isVeg: true,
    isGlutenFree: true,
    prepTimeMinutes: 5
  }
];

export const PRESET_REVIEWS: Review[] = [
  {
    id: 'r1',
    name: 'Rajesh Kumar',
    rating: 5,
    comment: "Abdul's Shahi Dum Mutton Biryani is absolute heaven! The meat is incredibly soft, fall-off-the-bone, and the saffron fragrance fills the entire room when you open the seal. Highly recommended!",
    date: '2026-06-20',
    biryaniType: "Abdul's Signature Shahi Dum Biryani (Mutton)",
    likes: 42,
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=120'
  },
  {
    id: 'r2',
    name: 'Priya Sharma',
    rating: 5,
    comment: "I love that they have a serious vegetarian selection. The jackfruit (Kathal) biryani is simply marvelous. It's so flavorful, and you don't miss the meat at all. Best Awadhi style biryani in town!",
    date: '2026-06-18',
    biryaniType: 'Nawabi Zafrani Kathal (Jackfruit) Biryani',
    likes: 28,
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=120'
  },
  {
    id: 'r3',
    name: 'Aditya Sen',
    rating: 4,
    comment: "Being a Kolkatan, I am very picky about egg and potato in biryani. Abdul's Kolkata Biryani hits the sweet spot! Extremely light on spices, very fragrant, and the potato is perfectly cooked and spiced.",
    date: '2026-06-15',
    biryaniType: 'Kolkata Royal Egg & Potato Dum Biryani',
    likes: 19,
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=120'
  }
];

export const EXTRAS_OPTIONS = [
  { id: 'fried_onions', name: 'Extra Crispy Fried Onions (Birista)', price: 20 },
  { id: 'boiled_egg', name: 'Golden Boiled Egg', price: 15 },
  { id: 'extra_saffron', name: 'Premium Saffron Drizzle', price: 40 },
  { id: 'roasted_cashews', name: 'Roasted Cashews & Raisins', price: 30 },
  { id: 'extra_raita', name: 'Extra Mint Raita Bowl', price: 25 },
  { id: 'extra_salan', name: 'Extra Mirchi ka Salan Bowl', price: 35 }
];
