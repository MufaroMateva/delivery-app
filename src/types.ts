export interface Product {
  id: string;
  name: string;
  type: 'Lager' | 'Traditional';
  price: number; // in USD
  packSizes: string[];
  selectedPackSize: string;
  imageColor: string; // Background color gradient for visual premium card
  description: string;
  alcoholByVolume: string;
}

export interface CartItem {
  product: Product;
  packSize: string;
  quantity: number;
}

export type PaymentMethod = 'EcoCash' | 'Cash on Delivery' | 'Card';

export interface Order {
  id: string;
  items: CartItem[];
  subtotal: number;
  deliveryFee: number;
  total: number;
  address: string;
  coordinates: { lat: number; lng: number };
  paymentMethod: PaymentMethod;
  status: 'Placed' | 'Preparing' | 'Out for Delivery' | 'Delivered';
  eta: number; // in minutes
  timestamp: string;
}

export interface User {
  phoneNumber: string;
  isLoggedIn: boolean;
  ageVerified: boolean;
}
