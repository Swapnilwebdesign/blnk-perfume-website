import { useState, useEffect } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  RiMenuLine,
  RiCloseLine,
  RiSearchLine,
  RiHeartLine,
  RiShoppingBagLine,
  RiUserLine,
  RiAddLine,
  RiSubtractLine,
  RiDeleteBinLine,
  RiArrowRightLine
} from '@remixicon/react';
import { useCart } from '../context/CartContext';
import { useWishlist } from '../context/WishlistContext';
import SearchModal from './SearchModal';

const Navbar = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { cartItems, isCartOpen, setIsCartOpen, updateQuantity, removeFromCart, cartSubtotal, cartCount, addToCart } = useCart();
  const { wishlistItems, isWishlistOpen, setIsWishlistOpen, toggleWishlist } = useWishlist();

  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);

  // Detect scroll to style navbar
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close menus when route changes
  useEffect(() => {
    setIsMobileMenuOpen(false);
    setIsCartOpen(false);
    setIsWishlistOpen(false);
  }, [location.pathname]);

  const navLinks = [
    // { name: 'Shop All', path: '/shop' },
    { name: 'Men', path: '/category/Men' },
    { name: 'Women', path: '/category/Women' },
    { name: 'Unisex', path: '/category/Unisex' },
    { name: 'Oud Special', path: '/category/Oud' },
    // { name: 'About', path: '/about' },
    { name: 'Contact', path: '/contact' }
  ];

  const isHome = location.pathname === '/';

  return (
    <>
      <header
        className={`fixed top-0 left-0 w-full z-50 transition-all duration-500 ${isScrolled || !isHome
          ? 'bg-[#0b2b2f]/95 border-b border-[#dfd8cb]/10 py-3 shadow-lg backdrop-blur-md'
          : 'bg-transparent py-5'
          }`}
      >
        <div className="max-w-7xl mx-auto px-4 md:px-8 flex items-center justify-between">

          {/* Left: Desktop Nav Links & Mobile Menu Toggle */}
          <div className="flex items-center gap-6">
            <button
              onClick={() => setIsMobileMenuOpen(true)}
              className="lg:hidden text-white hover:text-[#14b8a6] transition-colors cursor-pointer"
              aria-label="Open mobile menu"
            >
              <RiMenuLine className="w-6 h-6" />
            </button>

            <nav className="hidden lg:flex items-center gap-6">
              {navLinks.map((link) => (
                <Link
                  key={link.name}
                  to={link.path}
                  className="text-xs uppercase tracking-[0.2em] font-sans font-medium text-white/80 hover:text-white hover:scale-105 transition-all duration-300 relative group"
                >
                  {link.name}
                  <span className="absolute bottom-[-4px] left-0 w-0 h-[1px] bg-[#14b8a6] transition-all duration-300 group-hover:w-full" />
                </Link>
              ))}
            </nav>
          </div>

          {/* Center: Brand Logo */}
          <div className="text-center absolute left-1/2 transform -translate-x-1/2">
            <Link to="/" className="inline-block">
              <h2 className="text-xl md:text-2xl lg:text-3xl font-serif font-bold tracking-[0.25em] text-[#faf8f5] transition-all duration-300 hover:text-[#c5a880]">
                BLNK
              </h2>
            </Link>
          </div>

          {/* Right: Interaction Icons */}
          <div className="flex items-center gap-3 md:gap-5">
            <button
              onClick={() => setIsSearchOpen(true)}
              className="text-[#f5f0e6] hover:text-[#14b8a6] transition-all duration-300 p-1 cursor-pointer"
              aria-label="Search fragrances"
            >
              <RiSearchLine className="w-5 h-5 md:w-6 h-6" />
            </button>

            <button
              onClick={() => setIsWishlistOpen(true)}
              className="text-[#f5f0e6] hover:text-[#14b8a6] transition-all duration-300 p-1 relative cursor-pointer"
              aria-label="Wishlist"
            >
              <RiHeartLine className="w-5 h-5 md:w-6 h-6" />
              {wishlistItems.length > 0 && (
                <span className="absolute -top-1 -right-1 bg-[#14b8a6] text-white text-[9px] w-4 h-4 rounded-full flex items-center justify-center font-sans font-bold">
                  {wishlistItems.length}
                </span>
              )}
            </button>

            <button
              onClick={() => setIsCartOpen(true)}
              className="text-[#f5f0e6] hover:text-[#14b8a6] transition-all duration-300 p-1 relative cursor-pointer"
              aria-label="Shopping Cart"
            >
              <RiShoppingBagLine className="w-5 h-5 md:w-6 h-6" />
              {cartCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-[#14b8a6] text-white text-[9px] w-4 h-4 rounded-full flex items-center justify-center font-sans font-bold animate-pulse">
                  {cartCount}
                </span>
              )}
            </button>

            <Link
              to="/account"
              className="hidden md:inline-block text-[#f5f0e6] hover:text-[#14b8a6] transition-all duration-300 p-1"
              aria-label="My Account"
            >
              <RiUserLine className="w-6 h-6" />
            </Link>
          </div>
        </div>
      </header>

      {/* Global Search Overlay */}
      <AnimatePresence>
        {isSearchOpen && <SearchModal onClose={() => setIsSearchOpen(false)} />}
      </AnimatePresence>

      {/* Slide-out Cart Drawer (Right) */}
      <AnimatePresence>
        {isCartOpen && (
          <>
            <motion.div
              className="fixed inset-0 bg-black/60 backdrop-blur-sm z-[100]"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsCartOpen(false)}
            />
            <motion.div
              className="fixed top-0 right-0 h-full w-full sm:w-[450px] bg-[#f5f0e6] z-[101] shadow-2xl flex flex-col border-l border-[#8b8070]/20"
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'tween', duration: 0.4 }}
            >
              <div className="p-6 border-b border-[#8b8070]/20 flex justify-between items-center bg-[#0b2b2f] text-white">
                <h3 className="font-serif text-xl tracking-wider">YOUR FRAGRANCE BAG ({cartCount})</h3>
                <button
                  onClick={() => setIsCartOpen(false)}
                  className="p-1 hover:text-[#14b8a6] transition-colors cursor-pointer"
                >
                  <RiCloseLine className="w-6 h-6" />
                </button>
              </div>

              {/* Cart List */}
              <div className="flex-1 overflow-y-auto p-6 space-y-6">
                {cartItems.length === 0 ? (
                  <div className="text-center py-20 flex flex-col items-center">
                    <RiShoppingBagLine className="w-12 h-12 text-[#8b8070] mb-4" />
                    <p className="font-serif text-lg text-[#8b8070]">Your bag is currently empty.</p>
                    <button
                      onClick={() => {
                        setIsCartOpen(false);
                        navigate('/shop');
                      }}
                      className="mt-6 px-6 py-2 bg-[#0b2b2f] text-white hover:bg-[#14b8a6] text-xs uppercase tracking-widest font-sans transition-all duration-300 cursor-pointer"
                    >
                      Shop Fragrances
                    </button>
                  </div>
                ) : (
                  cartItems.map((item) => (
                    <div key={`${item.id}-${item.size}`} className="flex gap-4 pb-6 border-b border-[#8b8070]/10">
                      <img
                        src={item.image}
                        alt={item.name}
                        className="w-20 h-24 object-cover border border-[#8b8070]/20"
                      />
                      <div className="flex-1 flex flex-col justify-between">
                        <div>
                          <div className="flex justify-between">
                            <h4 className="font-serif text-base tracking-wide text-[#0b2b2f] font-medium">{item.name}</h4>
                            <span className="font-sans text-sm font-semibold text-[#0b2b2f]">₹{item.price * item.quantity}</span>
                          </div>
                          <p className="text-[11px] text-[#8b8070] font-sans uppercase tracking-widest mt-0.5">
                            {item.scentFamily} • {item.size}
                          </p>
                        </div>

                        <div className="flex justify-between items-center mt-4">
                          <div className="flex items-center border border-[#8b8070]/40 px-2 py-1 rounded bg-white">
                            <button
                              onClick={() => updateQuantity(item.id, item.size, item.quantity - 1)}
                              className="p-0.5 hover:text-[#14b8a6] transition-colors cursor-pointer"
                            >
                              <RiSubtractLine className="w-3.5 h-3.5" />
                            </button>
                            <span className="px-3 font-sans text-xs">{item.quantity}</span>
                            <button
                              onClick={() => updateQuantity(item.id, item.size, item.quantity + 1)}
                              className="p-0.5 hover:text-[#14b8a6] transition-colors cursor-pointer"
                            >
                              <RiAddLine className="w-3.5 h-3.5" />
                            </button>
                          </div>

                          <button
                            onClick={() => removeFromCart(item.id, item.size)}
                            className="text-[#8b8070] hover:text-red-600 transition-colors flex items-center gap-1 text-[11px] font-sans cursor-pointer"
                          >
                            <RiDeleteBinLine className="w-4 h-4" /> Remove
                          </button>
                        </div>
                      </div>
                    </div>
                  ))
                )}
              </div>

              {/* Cart Summary */}
              {cartItems.length > 0 && (
                <div className="p-6 border-t border-[#8b8070]/20 bg-[#faf8f5]">
                  <div className="space-y-2 mb-6">
                    <div className="flex justify-between text-xs text-[#8b8070] font-sans">
                      <span>Standard Shipping</span>
                      <span>Complimentary</span>
                    </div>
                    <div className="flex justify-between text-base font-medium font-serif text-[#0b2b2f]">
                      <span>Subtotal</span>
                      <span>₹{cartSubtotal}</span>
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <button
                      onClick={() => {
                        setIsCartOpen(false);
                        navigate('/cart');
                      }}
                      className="w-full py-3 border border-[#0b2b2f] text-[#0b2b2f] hover:bg-[#0b2b2f] hover:text-white text-xs uppercase tracking-widest font-sans transition-all duration-300 text-center cursor-pointer"
                    >
                      View Bag
                    </button>
                    <button
                      onClick={() => {
                        setIsCartOpen(false);
                        navigate('/checkout');
                      }}
                      className="w-full py-3 bg-[#0b2b2f] text-white hover:bg-[#14b8a6] text-xs uppercase tracking-widest font-sans transition-all duration-300 text-center flex items-center justify-center gap-2 cursor-pointer"
                    >
                      Checkout <RiArrowRightLine className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              )}
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* Slide-out Wishlist Drawer (Right) */}
      <AnimatePresence>
        {isWishlistOpen && (
          <>
            <motion.div
              className="fixed inset-0 bg-black/60 backdrop-blur-sm z-[100]"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsWishlistOpen(false)}
            />
            <motion.div
              className="fixed top-0 right-0 h-full w-full sm:w-[450px] bg-[#f5f0e6] z-[101] shadow-2xl flex flex-col border-l border-[#8b8070]/20"
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'tween', duration: 0.4 }}
            >
              <div className="p-6 border-b border-[#8b8070]/20 flex justify-between items-center bg-[#0b2b2f] text-white">
                <h3 className="font-serif text-xl tracking-wider">YOUR WISHLIST ({wishlistItems.length})</h3>
                <button
                  onClick={() => setIsWishlistOpen(false)}
                  className="p-1 hover:text-[#14b8a6] transition-colors cursor-pointer"
                >
                  <RiCloseLine className="w-6 h-6" />
                </button>
              </div>

              {/* Wishlist List */}
              <div className="flex-1 overflow-y-auto p-6 space-y-6">
                {wishlistItems.length === 0 ? (
                  <div className="text-center py-20 flex flex-col items-center">
                    <RiHeartLine className="w-12 h-12 text-[#8b8070] mb-4" />
                    <p className="font-serif text-lg text-[#8b8070]">Your wishlist is currently empty.</p>
                    <button
                      onClick={() => {
                        setIsWishlistOpen(false);
                        navigate('/shop');
                      }}
                      className="mt-6 px-6 py-2 bg-[#0b2b2f] text-white hover:bg-[#14b8a6] text-xs uppercase tracking-widest font-sans transition-all duration-300 cursor-pointer"
                    >
                      Explore Fragrances
                    </button>
                  </div>
                ) : (
                  wishlistItems.map((product) => (
                    <div key={product.id} className="flex gap-4 pb-6 border-b border-[#8b8070]/10">
                      <img
                        src={product.images[0]}
                        alt={product.name}
                        className="w-20 h-24 object-cover border border-[#8b8070]/20"
                      />
                      <div className="flex-1 flex flex-col justify-between">
                        <div>
                          <div className="flex justify-between">
                            <h4 className="font-serif text-base tracking-wide text-[#0b2b2f] font-medium">{product.name}</h4>
                            <span className="font-sans text-sm font-semibold text-[#0b2b2f]">₹{product.sizes[0].price}</span>
                          </div>
                          <p className="text-[11px] text-[#8b8070] font-sans uppercase tracking-widest mt-0.5">
                            {product.scentFamily} • {product.category}
                          </p>
                        </div>

                        <div className="flex gap-3 justify-end mt-4">
                          <button
                            onClick={() => toggleWishlist(product)}
                            className="text-xs text-[#8b8070] hover:text-red-600 transition-colors py-1 px-2 border border-[#8b8070]/30 rounded cursor-pointer"
                          >
                            Remove
                          </button>
                          <button
                            onClick={() => {
                              addToCart(product, '100ml');
                              setIsWishlistOpen(false);
                            }}
                            className="text-xs bg-[#0b2b2f] text-white hover:bg-[#14b8a6] transition-colors py-1.5 px-3 rounded cursor-pointer font-sans uppercase tracking-wider"
                          >
                            Add To Cart
                          </button>
                        </div>
                      </div>
                    </div>
                  ))
                )}
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* Slide-out Mobile Menu (Left) */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <>
            <motion.div
              className="fixed inset-0 bg-black/60 backdrop-blur-sm z-[100]"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsMobileMenuOpen(false)}
            />
            <motion.div
              className="fixed top-0 left-0 h-full w-[280px] bg-[#0b2b2f] text-white z-[101] shadow-2xl flex flex-col p-6 border-r border-[#dfd8cb]/10"
              initial={{ x: '-100%' }}
              animate={{ x: 0 }}
              exit={{ x: '-100%' }}
              transition={{ type: 'tween', duration: 0.3 }}
            >
              <div className="flex justify-between items-center mb-10">
                <h3 className="font-serif text-lg tracking-widest text-[#c5a880]">BLNK</h3>
                <button
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="p-1 hover:text-[#14b8a6] transition-colors cursor-pointer"
                >
                  <RiCloseLine className="w-6 h-6" />
                </button>
              </div>

              <nav className="flex-1 flex flex-col gap-6 text-sm uppercase tracking-widest font-sans font-light">
                {navLinks.map((link) => (
                  <Link
                    key={link.name}
                    to={link.path}
                    onClick={() => setIsMobileMenuOpen(false)}
                    className="hover:text-[#14b8a6] transition-colors py-2 border-b border-[#dfd8cb]/5"
                  >
                    {link.name}
                  </Link>
                ))}
                <Link
                  to="/account"
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="hover:text-[#14b8a6] transition-colors py-2 border-b border-[#dfd8cb]/5 flex items-center gap-2"
                >
                  <RiUserLine className="w-5 h-5" /> Account Profile
                </Link>
                <Link
                  to="/wishlist"
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="hover:text-[#14b8a6] transition-colors py-2 border-b border-[#dfd8cb]/5 flex items-center gap-2"
                >
                  <RiHeartLine className="w-5 h-5" /> My Wishlist
                </Link>
              </nav>

              <div className="mt-auto border-t border-[#dfd8cb]/10 pt-6 text-[10px] text-[#b3aa9d] tracking-widest uppercase">
                <p>Indian Fragrance House</p>
                <p className="mt-1">© 2026 BLNK</p>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
};

export default Navbar;
