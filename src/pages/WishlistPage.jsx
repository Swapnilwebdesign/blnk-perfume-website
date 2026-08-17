import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { RiHeartLine, RiShoppingBagLine } from '@remixicon/react';
import { useWishlist } from '../context/WishlistContext';
import { useCart } from '../context/CartContext';
import ProductCard from '../components/ProductCard';

const WishlistPage = () => {
  const { wishlistItems } = useWishlist();
  const { addToCart } = useCart();

  if (wishlistItems.length === 0) {
    return (
      <div className="min-h-screen bg-[#f5f0e6] flex flex-col items-center justify-center text-center px-4 pt-32">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="space-y-6"
        >
          <RiHeartLine className="w-16 h-16 text-[#8b8070] mx-auto" />
          <h1 className="font-serif text-4xl text-[#0b2b2f] font-light m-0">Your Wishlist is Empty</h1>
          <p className="text-[#8b8070] font-sans text-sm max-w-sm mx-auto leading-relaxed">
            Curate your personal collection of desired fragrances.
          </p>
          <Link
            to="/shop"
            className="inline-block px-10 py-4 bg-[#0b2b2f] text-white hover:bg-[#14b8a6] text-xs uppercase tracking-widest font-sans font-medium transition-all duration-300"
          >
            Discover Scents
          </Link>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#f5f0e6] pt-28 md:pt-36 pb-20">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        
        {/* Header */}
        <div className="mb-12 pb-6 border-b border-[#8b8070]/20 flex justify-between items-baseline">
          <div>
            <p className="text-[#8b8070] text-xs uppercase tracking-[0.3em] font-sans mb-2">Curated Selections</p>
            <h1 className="font-serif text-4xl md:text-5xl font-light text-[#0b2b2f] tracking-wide m-0">
              MY WISHLIST <span className="text-[#8b8070] text-2xl">({wishlistItems.length})</span>
            </h1>
          </div>
        </div>

        {/* Wishlist Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {wishlistItems.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>

      </div>
    </div>
  );
};

export default WishlistPage;
