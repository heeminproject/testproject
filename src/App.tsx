import React, { useState, useEffect } from 'react';
import { ActiveScreen, Product, CartItem } from './types';

// Components
import Header from './components/Header';
import Footer from './components/Footer';

// Views
import HomeView from './components/HomeView';
import BrandStoryView from './components/BrandStoryView';
import ProductsView from './components/ProductsView';
import ProductDetailView from './components/ProductDetailView';
import CartView from './components/CartView';
import OrderConfirmationView from './components/OrderConfirmationView';
import LoginView from './components/LoginView';
import MyPageView from './components/MyPageView';
import ReviewsView from './components/ReviewsView';
import MediaEventsView from './components/MediaEventsView';

export default function App() {
  const [activeScreen, setActiveScreen] = useState<ActiveScreen>(ActiveScreen.Home);
  const [selectedProductId, setSelectedProductId] = useState<string | null>(null);

  // Persistent States
  const [cart, setCart] = useState<CartItem[]>(() => {
    const saved = localStorage.getItem('dadameal_cart');
    return saved ? JSON.parse(saved) : [];
  });

  const [isLoggedIn, setIsLoggedIn] = useState<boolean>(() => {
    return localStorage.getItem('dadameal_logged_in') === 'true';
  });

  const [userEmail, setUserEmail] = useState<string | null>(() => {
    return localStorage.getItem('dadameal_user_email');
  });

  const [orders, setOrders] = useState<any[]>(() => {
    const saved = localStorage.getItem('dadameal_orders');
    return saved ? JSON.parse(saved) : [];
  });

  const [lastOrder, setLastOrder] = useState<any | null>(null);

  // Sync state with localStorage
  useEffect(() => {
    localStorage.setItem('dadameal_cart', JSON.stringify(cart));
  }, [cart]);

  useEffect(() => {
    localStorage.setItem('dadameal_orders', JSON.stringify(orders));
  }, [orders]);

  // Actions
  const addToCart = (product: Product, option = '보통맛', quantity = 1) => {
    setCart((prevCart) => {
      const existingIdx = prevCart.findIndex(
        (item) => item.product.id === product.id && item.selectedOption === option
      );

      if (existingIdx > -1) {
        const nextCart = [...prevCart];
        nextCart[existingIdx].quantity += quantity;
        return nextCart;
      } else {
        return [...prevCart, { product, selectedOption: option, quantity }];
      }
    });
  };

  const updateCartQuantity = (index: number, delta: number) => {
    setCart((prevCart) => {
      const nextCart = [...prevCart];
      nextCart[index].quantity += delta;
      if (nextCart[index].quantity < 1) {
        nextCart.splice(index, 1);
      }
      return nextCart;
    });
  };

  const removeFromCart = (index: number) => {
    setCart((prevCart) => {
      const nextCart = [...prevCart];
      nextCart.splice(index, 1);
      return nextCart;
    });
  };

  const clearCart = () => {
    setCart([]);
  };

  const handlePlaceOrder = (shippingDetails: {
    name: string;
    phone: string;
    address: string;
    memo: string;
  }) => {
    const orderId = `DDM-${new Date().toISOString().slice(0, 10).replace(/-/g, '')}-${Math.floor(
      1000 + Math.random() * 9000
    )}`;

    const totalProductPrice = cart.reduce((acc, item) => {
      let optionPrice = 0;
      if (item.selectedOption.includes('매운맛')) optionPrice = 500;
      if (item.selectedOption.includes('초매운맛')) optionPrice = 1000;
      return acc + (item.product.price + optionPrice) * item.quantity;
    }, 0);

    const shippingFee = totalProductPrice >= 40000 ? 0 : 3000;

    const newOrder = {
      orderId,
      date: new Date().toLocaleDateString(),
      name: shippingDetails.name,
      phone: shippingDetails.phone,
      address: shippingDetails.address,
      memo: shippingDetails.memo,
      items: cart.map((item) => ({
        name: item.product.name,
        quantity: item.quantity,
        option: item.selectedOption,
        price: item.product.price,
      })),
      totalPaid: totalProductPrice + shippingFee,
      status: '결제완료',
    };

    setOrders((prevOrders) => [newOrder, ...prevOrders]);
    setLastOrder(newOrder);
    clearCart();
    setActiveScreen(ActiveScreen.OrderConfirmation);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleLoginSuccess = (email: string) => {
    setIsLoggedIn(true);
    setUserEmail(email);
    localStorage.setItem('dadameal_logged_in', 'true');
    localStorage.setItem('dadameal_user_email', email);
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
    setUserEmail(null);
    localStorage.removeItem('dadameal_logged_in');
    localStorage.removeItem('dadameal_user_email');
    setActiveScreen(ActiveScreen.Home);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const cartCount = cart.reduce((acc, item) => acc + item.quantity, 0);

  // Render proper screen view
  const renderScreen = () => {
    switch (activeScreen) {
      case ActiveScreen.Home:
        return (
          <HomeView
            setActiveScreen={setActiveScreen}
            setSelectedProductId={setSelectedProductId}
            addToCart={addToCart}
          />
        );
      case ActiveScreen.BrandStory:
        return <BrandStoryView setActiveScreen={setActiveScreen} />;
      case ActiveScreen.Products:
        return (
          <ProductsView
            setActiveScreen={setActiveScreen}
            setSelectedProductId={setSelectedProductId}
            addToCart={addToCart}
          />
        );
      case ActiveScreen.ProductDetail:
        return (
          <ProductDetailView
            productId={selectedProductId}
            setActiveScreen={setActiveScreen}
            addToCart={addToCart}
          />
        );
      case ActiveScreen.Cart:
        return (
          <CartView
            cart={cart}
            updateCartQuantity={updateCartQuantity}
            removeFromCart={removeFromCart}
            clearCart={clearCart}
            onPlaceOrder={handlePlaceOrder}
            setActiveScreen={setActiveScreen}
          />
        );
      case ActiveScreen.OrderConfirmation:
        return (
          <OrderConfirmationView orderDetails={lastOrder} setActiveScreen={setActiveScreen} />
        );
      case ActiveScreen.Login:
        return <LoginView onLoginSuccess={handleLoginSuccess} setActiveScreen={setActiveScreen} />;
      case ActiveScreen.MyPage:
        return (
          <MyPageView
            userEmail={userEmail}
            orders={orders}
            setActiveScreen={setActiveScreen}
            setSelectedProductId={setSelectedProductId}
          />
        );
      case ActiveScreen.Reviews:
        return <ReviewsView />;
      case ActiveScreen.MediaEvents:
        return <MediaEventsView />;
      default:
        return (
          <HomeView
            setActiveScreen={setActiveScreen}
            setSelectedProductId={setSelectedProductId}
            addToCart={addToCart}
          />
        );
    }
  };

  return (
    <div className="flex flex-col min-h-screen">
      <Header
        activeScreen={activeScreen}
        setActiveScreen={setActiveScreen}
        setSelectedProductId={setSelectedProductId}
        cartCount={cartCount}
        isLoggedIn={isLoggedIn}
        onLogout={handleLogout}
        userEmail={userEmail}
      />
      <main className="flex-grow">{renderScreen()}</main>
      <Footer setActiveScreen={setActiveScreen} />
    </div>
  );
}
