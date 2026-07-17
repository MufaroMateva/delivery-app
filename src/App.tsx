import React, { useState, useEffect } from 'react';
import { Product, CartItem, Order, User, PaymentMethod } from './types';
import DeviceFrame from './components/DeviceFrame';
import AgeGate from './components/AgeGate';
import AuthScreen from './components/AuthScreen';
import BrandCatalogue from './components/BrandCatalogue';
import ProductDetailModal from './components/ProductDetailModal';
import CartView from './components/CartView';
import CheckoutView from './components/CheckoutView';
import LiveTrackingView from './components/LiveTrackingView';
import ProfileView from './components/ProfileView';
import BottomNavigation from './components/BottomNavigation';

export default function App() {
  // Load initial states from localStorage
  const [user, setUser] = useState<User>(() => {
    try {
      const saved = localStorage.getItem('delta_beverages_user');
      return saved ? JSON.parse(saved) : { phoneNumber: '', isLoggedIn: false, ageVerified: false };
    } catch {
      return { phoneNumber: '', isLoggedIn: false, ageVerified: false };
    }
  });

  const [cart, setCart] = useState<CartItem[]>(() => {
    try {
      const saved = localStorage.getItem('delta_beverages_cart');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  const [orderHistory, setOrderHistory] = useState<Order[]>(() => {
    try {
      const saved = localStorage.getItem('delta_beverages_order_history');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  const [activeOrder, setActiveOrder] = useState<Order | null>(() => {
    try {
      const saved = localStorage.getItem('delta_beverages_active_order');
      return saved ? JSON.parse(saved) : null;
    } catch {
      return null;
    }
  });

  // UI state managers
  const [currentScreen, setCurrentScreen] = useState<'agegate' | 'login' | 'main' | 'checkout' | 'tracking'>(() => {
    try {
      const savedUser = localStorage.getItem('delta_beverages_user');
      const u: User = savedUser ? JSON.parse(savedUser) : { phoneNumber: '', isLoggedIn: false, ageVerified: false };
      
      if (!u.ageVerified) return 'agegate';
      if (!u.isLoggedIn) return 'login';
      
      const savedActive = localStorage.getItem('delta_beverages_active_order');
      if (savedActive && JSON.parse(savedActive)) return 'tracking';
      
      return 'main';
    } catch {
      return 'agegate';
    }
  });

  const [activeTab, setActiveTab] = useState<'browse' | 'cart' | 'profile'>('browse');
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);

  // Sync state changes with localStorage
  useEffect(() => {
    localStorage.setItem('delta_beverages_user', JSON.stringify(user));
  }, [user]);

  useEffect(() => {
    localStorage.setItem('delta_beverages_cart', JSON.stringify(cart));
  }, [cart]);

  useEffect(() => {
    localStorage.setItem('delta_beverages_order_history', JSON.stringify(orderHistory));
  }, [orderHistory]);

  useEffect(() => {
    localStorage.setItem('delta_beverages_active_order', JSON.stringify(activeOrder));
  }, [activeOrder]);

  // Handle Age Verification complete
  const handleAgeVerified = () => {
    const updatedUser = { ...user, ageVerified: true };
    setUser(updatedUser);
    setCurrentScreen('login');
  };

  // Handle successful login
  const handleLoginSuccess = (phone: string) => {
    const updatedUser = { ...user, isLoggedIn: true, phoneNumber: phone };
    setUser(updatedUser);
    setCurrentScreen(activeOrder ? 'tracking' : 'main');
  };

  // Handle user logout
  const handleLogout = () => {
    const updatedUser = { ...user, isLoggedIn: false, phoneNumber: '' };
    setUser(updatedUser);
    setCart([]);
    setActiveOrder(null);
    setCurrentScreen('login');
    setActiveTab('browse');
  };

  // Stepper handlers & Cart mutations
  const handleAddToCart = (product: Product, packSize: string, quantity: number) => {
    setCart(prev => {
      const existingIdx = prev.findIndex(
        item => item.product.id === product.id && item.packSize === packSize
      );

      if (existingIdx > -1) {
        const updated = [...prev];
        updated[existingIdx] = {
          ...updated[existingIdx],
          quantity: quantity
        };
        return updated.filter(item => item.quantity > 0);
      } else {
        return [...prev, { product, packSize, quantity }];
      }
    });
  };

  const handleUpdateCartQuantity = (product: Product, packSize: string, change: number) => {
    setCart(prev => {
      const existingIdx = prev.findIndex(
        item => item.product.id === product.id && item.packSize === packSize
      );

      if (existingIdx > -1) {
        const updated = [...prev];
        const newQty = updated[existingIdx].quantity + change;
        if (newQty <= 0) {
          return updated.filter((_, idx) => idx !== existingIdx);
        } else {
          updated[existingIdx] = {
            ...updated[existingIdx],
            quantity: newQty
          };
          return updated;
        }
      } else if (change > 0) {
        return [...prev, { product, packSize, quantity: change }];
      }
      return prev;
    });
  };

  const handleRemoveCartItem = (productId: string, packSize: string) => {
    setCart(prev => prev.filter(item => !(item.product.id === productId && item.packSize === packSize)));
  };

  // Re-order past purchase items directly to cart
  const handleReorder = (items: CartItem[]) => {
    setCart(items);
    setActiveTab('cart');
    setCurrentScreen('main');
  };

  // Finalize checkout and trigger live rider tracking
  const handlePlaceOrder = (
    deliveryAddress: string,
    paymentMethod: PaymentMethod,
    coordinates: { lat: number; lng: number }
  ) => {
    // Math logic matching standard delivery fee computations
    const totalQty = cart.reduce((sum, item) => sum + item.quantity, 0);
    const subtotal = cart.reduce((sum, item) => {
      let unitPrice = item.product.price;
      if (item.packSize.includes('Quart') || item.packSize.includes('Scud') || item.packSize.includes('750ml')) {
        unitPrice = item.product.price * 1.5;
      } else if (item.packSize.includes('500ml') || item.packSize.includes('1L')) {
        unitPrice = item.product.price * 1.25;
      }
      return sum + (unitPrice * item.quantity);
    }, 0);

    const deliveryFee = totalQty >= 10 ? 0.00 : 3.00;
    const totalAmount = subtotal + deliveryFee;

    const newOrder: Order = {
      id: `DLT-${Math.floor(1000 + Math.random() * 9000)}`,
      items: [...cart],
      subtotal,
      deliveryFee,
      total: totalAmount,
      address: deliveryAddress,
      coordinates,
      paymentMethod,
      status: 'Placed',
      eta: 25,
      timestamp: new Date().toLocaleDateString('en-ZW', {
        day: 'numeric',
        month: 'short',
        year: 'numeric',
        hour: '2-digit',
        minute: '2-digit'
      })
    };

    setOrderHistory(prev => [newOrder, ...prev]);
    setActiveOrder(newOrder);
    setCart([]); // Clear shopping cart
    setCurrentScreen('tracking');
  };

  const handleNavigateHome = () => {
    setActiveOrder(null);
    setCurrentScreen('main');
    setActiveTab('profile'); // Send them to check history or browse
  };

  return (
    <DeviceFrame>
      {/* Dynamic Screen router */}
      {currentScreen === 'agegate' && (
        <AgeGate onVerified={handleAgeVerified} />
      )}

      {currentScreen === 'login' && (
        <AuthScreen onLoginSuccess={handleLoginSuccess} />
      )}

      {currentScreen === 'main' && (
        <div className="flex-1 flex flex-col h-full relative overflow-hidden">
          {/* Active Tab Router */}
          {activeTab === 'browse' && (
            <BrandCatalogue
              cart={cart}
              onAddToCart={handleAddToCart}
              onUpdateCartQuantity={handleUpdateCartQuantity}
              onSelectProduct={setSelectedProduct}
              onNavigateToCart={() => setActiveTab('cart')}
            />
          )}

          {activeTab === 'cart' && (
            <CartView
              cart={cart}
              onUpdateCartQuantity={handleUpdateCartQuantity}
              onRemoveItem={handleRemoveCartItem}
              onNavigateBack={() => setActiveTab('browse')}
              onProceedToCheckout={() => setCurrentScreen('checkout')}
            />
          )}

          {activeTab === 'profile' && (
            <ProfileView
              user={user}
              orderHistory={orderHistory}
              onReorder={handleReorder}
              onLogout={handleLogout}
              onNavigateHome={() => setActiveTab('browse')}
            />
          )}

          {/* Persistent Tab Bar in Catalogue Mode */}
          <BottomNavigation
            activeTab={activeTab}
            setActiveTab={setActiveTab}
            cart={cart}
          />

          {/* Product Slide Drawer Detail overlay */}
          {selectedProduct && (
            <ProductDetailModal
              product={selectedProduct}
              cart={cart}
              onClose={() => setSelectedProduct(null)}
              onAddToCart={handleAddToCart}
            />
          )}
        </div>
      )}

      {currentScreen === 'checkout' && (
        <CheckoutView
          cart={cart}
          onPlaceOrder={handlePlaceOrder}
          onNavigateBack={() => setCurrentScreen('main')}
        />
      )}

      {currentScreen === 'tracking' && (
        <LiveTrackingView
          order={activeOrder}
          onNavigateHome={handleNavigateHome}
        />
      )}
    </DeviceFrame>
  );
}
