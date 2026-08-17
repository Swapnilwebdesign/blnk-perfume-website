import { useState, useEffect, lazy, Suspense } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { AnimatePresence } from 'framer-motion';
import LocomotiveScroll from 'locomotive-scroll';

import { CartProvider } from './context/CartContext';
import { WishlistProvider } from './context/WishlistContext';
import MainLayout from './layouts/MainLayout';
import Loader from './components/Loader';

const Home = lazy(() => import('./pages/Home'));
const Shop = lazy(() => import('./pages/Shop'));
const About = lazy(() => import('./pages/About'));
const Cart = lazy(() => import('./pages/Cart'));
const CategoryPage = lazy(() => import('./pages/CategoryPage'));
const ProductDetails = lazy(() => import('./pages/ProductDetails'));
const Checkout = lazy(() => import('./pages/Checkout'));
const Contact = lazy(() => import('./pages/Contact'));
const Account = lazy(() => import('./pages/Account'));
const WishlistPage = lazy(() => import('./pages/WishlistPage'));

function App() {
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Initialize Locomotive Scroll for smooth scrolling
    const locomotiveScroll = new LocomotiveScroll();

    // Simulate initial loading time
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 2500); // Loader will show for 2.5 seconds

    return () => {
      clearTimeout(timer);
      locomotiveScroll.destroy();
    };
  }, []);

  return (
    <CartProvider>
      <WishlistProvider>
        {/* The AnimatePresence allows the Loader to animate out when it's removed from the DOM */}
        <AnimatePresence mode="wait">
          {isLoading && <Loader key="loader" />}
        </AnimatePresence>

        <Router>
          <MainLayout>
            <Suspense fallback={<div className="flex justify-center items-center min-h-screen bg-[#faf8f5]"><div className="w-8 h-8 border-2 border-[#14b8a6] border-t-transparent rounded-full animate-spin"></div></div>}>
              <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/shop" element={<Shop />} />
                <Route path="/about" element={<About />} />
                <Route path="/cart" element={<Cart />} />
                <Route path="/category/:categoryName" element={<CategoryPage />} />
                <Route path="/product/:slug" element={<ProductDetails />} />
                <Route path="/checkout" element={<Checkout />} />
                <Route path="/contact" element={<Contact />} />
                <Route path="/account" element={<Account />} />
                <Route path="/wishlist" element={<WishlistPage />} />
              </Routes>
            </Suspense>
          </MainLayout>
        </Router>
      </WishlistProvider>
    </CartProvider>
  );
}

export default App;
