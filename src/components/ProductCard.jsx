import { memo } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { RiHeartFill, RiShoppingBagLine, RiArrowRightUpLine } from '@remixicon/react';
import { useCart } from '../context/CartContext';
import { useWishlist } from '../context/WishlistContext';

const getGradient = (family) => {
  switch (family) {
    case 'Floral': return 'from-pink-500 to-rose-300';
    case 'Woody': return 'from-[#0B2B2F] to-[#0B2B2F]';
    case 'Fresh': return 'from-blue-600 to-cyan-400';
    case 'Oud': return 'from-purple-900 to-fuchsia-800';
    case 'Luxury': return 'from-gray-300 to-gray-100';
    default: return 'from-[#1a1a1a] to-[#4a4a4a]';
  }
};

const ProductCard = memo(({ product }) => {
  const { addToCart } = useCart();
  const { toggleWishlist, isInWishlist } = useWishlist();

  const favorited = isInWishlist(product.id);
  const basePrice = product.sizes[0].price; // 50ml price

  // Create a comma-separated list of top notes for the card description
  const topNotes = product.notes?.top?.join(', ') || product.scentFamily;

  return (
    <motion.div
      className="flex flex-col gap-3 group w-full"
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
    >
      {/* Colored Image Container */}
      <div className={`relative aspect-[4/5] w-full rounded-[2rem] overflow-hidden bg-gradient-to-br ${getGradient(product.scentFamily)} shadow-lg transition-transform duration-500 group-hover:-translate-y-2`}>

        {/* Product Image */}
        <Link to={`/product/${product.slug}`} className="absolute inset-0 flex items-center justify-center">
          {/* Using object-contain since these are mock images from Unsplash and vary. Ideally, transparent PNGs are best here. */}
          <img
            src={product.images[0]}
            alt={product.name}
            loading="lazy"
            className="w-full h-full object-cover rounded-xl shadow-2xl transition-transform duration-700 ease-out group-hover:scale-105"
          />
        </Link>

        {/* Top Badges & Actions */}
        <div className="absolute top-4 left-4 right-4 flex justify-between items-start pointer-events-none">
          {/* HOT Badge */}
          <div className="flex gap-2 flex-wrap">
            {/* Scent Family Badge (Humesha) */}
            <span className="bg-[#0B2B2F]/80 backdrop-blur-sm text-white text-[10px] tracking-wider font-bold px-3 py-1.5 rounded-full pointer-events-auto shadow-md uppercase">
              {product.scentFamily}
            </span>

            {/* Best Seller Badge (Condition ke saath) */}
            {(product.isBestSeller || product.isFeatured) && (
              <span className="bg-[#c5a880] text-[#0B2B2F] text-[10px] tracking-wider font-bold px-3 py-1.5 rounded-full pointer-events-auto shadow-md uppercase">
                Best Seller
              </span>
            )}
          </div>


          {/* Quick Add Bag Button */}
          <button
            onClick={(e) => {
              e.preventDefault();
              addToCart(product, '50ml');
            }}
            className="w-9 h-9 bg-white rounded-full flex items-center justify-center text-gray-800 hover:bg-gray-100 hover:scale-110 transition-all shadow-md pointer-events-auto"
            aria-label="Add to cart"
          >
            <RiShoppingBagLine size={18} />
          </button>
        </div>

        {/* Bottom Glassmorphism Info Overlay */}
        <div className="absolute bottom-3 left-3 right-3 bg-[#114b5166] backdrop-blur-md border border-white/30 rounded-2xl p-4 flex justify-between items-center shadow-lg pointer-events-none overflow-hidden">
          <div className="flex-1 pr-2 min-w-0">
            <h3 className="text-white font-sans font-semibold text-lg leading-tight truncate">
              {product.name}
            </h3>
            <p className="text-white/90 text-[11px] mt-1 font-sans font-medium truncate">
              {topNotes}
            </p>
          </div>

          {/* Wishlist Button */}
          <button
            onClick={(e) => {
              e.preventDefault();
              toggleWishlist(product);
            }}
            className="w-9 h-9 shrink-0 bg-white rounded-full flex items-center justify-center shadow-md hover:scale-110 transition-transform pointer-events-auto"
            aria-label={favorited ? 'Remove from Wishlist' : 'Add to Wishlist'}
          >
            <RiHeartFill size={18} className={favorited ? "text-[#008080]" : "text-[#f97316]"} />
          </button>
        </div>
      </div>

      {/* Footer / Actions Container */}
      <div className="flex justify-between items-center px-1">
        {/* Buy Now Button */}
        <Link
          to={`/product/${product.slug}`}
          className="flex-1 max-w-[130px] sm:max-w-[140px] bg-[#1a1a1a] hover:bg-black text-white rounded-full flex items-center justify-between pl-5 pr-1 py-1 cursor-pointer transition-colors shadow-sm"
        >
          <span className="text-xs font-sans font-semibold tracking-wide">Buy Now</span>
          <div className="w-8 h-8 bg-white rounded-full flex items-center justify-center text-black shadow-sm group-hover:rotate-45 transition-transform duration-300">
            <RiArrowRightUpLine size={16} />
          </div>
        </Link>

        {/* Price Tag */}
        <div className="border border-[#1a1a1a] rounded-full px-4 sm:px-5 py-2.5 flex items-center justify-center bg-transparent">
          <span className="text-sm font-sans font-bold text-[#1a1a1a]">₹{basePrice}</span>
        </div>
      </div>
    </motion.div>
  );
});

export default ProductCard;
