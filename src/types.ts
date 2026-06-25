export interface MenuItem {
  id: string;
  name: string;
  description: string;
  price: number;
  category: 'biryani' | 'sides' | 'desserts' | 'drinks';
  spiceLevel: 1 | 2 | 3 | 4; // 1: Mild, 2: Medium, 3: Hot, 4: Volcanic
  image: string;
  isPopular?: boolean;
  isChefSpecial?: boolean;
  isVeg?: boolean;
  isGlutenFree?: boolean;
  prepTimeMinutes: number;
}

export interface CartItem {
  id: string; // can be menuItem.id or custom-id for custom plates
  menuItem?: MenuItem;
  customBiryani?: CustomBiryaniSelection;
  quantity: number;
  selectedSpiceLevel?: number;
  specialInstructions?: string;
  price: number; // total price for this cart item
}

export interface CustomBiryaniSelection {
  riceType: 'basmati' | 'jeerakasala';
  protein: 'chicken' | 'mutton' | 'paneer' | 'jackfruit' | 'egg';
  spiceLevel: 1 | 2 | 3 | 4;
  gravyStyle: 'hyderabadi-dum' | 'lucknowi-awadhi' | 'kolkata-style';
  extras: string[]; // e.g. "fried_onions", "boiled_egg", "extra_saffron", "roasted_cashews"
}

export interface OrderState {
  id: string;
  items: CartItem[];
  customerDetails: {
    name: string;
    phone: string;
    email: string;
    address?: string;
    deliveryType: 'delivery' | 'pickup';
  };
  subtotal: number;
  tax: number;
  deliveryFee: number;
  discount: number;
  total: number;
  status: 'pending' | 'preparing' | 'dum' | 'out_for_delivery' | 'completed';
  createdAt: string;
  paymentMethod: 'cod' | 'card' | 'upi';
}

export interface TableReservation {
  id: string;
  name: string;
  email: string;
  phone: string;
  date: string;
  time: string;
  guests: number;
  specialRequests?: string;
  status: 'confirmed' | 'pending';
}

export interface Review {
  id: string;
  name: string;
  rating: number; // 1-5
  comment: string;
  date: string;
  avatar?: string;
  biryaniType?: string;
  likes: number;
}
