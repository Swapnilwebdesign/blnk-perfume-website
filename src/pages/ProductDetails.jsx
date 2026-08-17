import { useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  RiHeartLine, RiHeartFill, RiShoppingBagLine, RiArrowLeftLine,
  RiStarFill, RiStarLine, RiArrowRightLine, RiLeafLine
} from '@remixicon/react';
import { mockProducts, mockReviews } from '../utils/mockData';
import ProductCard from '../components/ProductCard';
import { useCart } from '../context/CartContext';
import { useWishlist } from '../context/WishlistContext';

const getGradient = (family) => {
  switch (family) {
    case 'Floral': return 'from-pink-500 to-rose-300';
    case 'Woody': return 'from-[#4a3b32] to-[#8b7355]';
    case 'Fresh': return 'from-blue-600 to-cyan-400';
    case 'Oud': return 'from-purple-900 to-fuchsia-800';
    case 'Luxury': return 'from-gray-300 to-gray-100';
    default: return 'from-[#1a1a1a] to-[#4a4a4a]';
  }
};

const ProductDetails = () => {
  const { slug } = useParams();
  const navigate = useNavigate();
  const product = mockProducts.find((p) => p.slug === slug);

  const { addToCart } = useCart();
  const { toggleWishlist, isInWishlist } = useWishlist();

  const [selectedSize, setSelectedSize] = useState(product?.sizes[1]?.size || product?.sizes[0]?.size);
  const [quantity, setQuantity] = useState(1);
  const [activeImage, setActiveImage] = useState(0);
  const [activeTab, setActiveTab] = useState('description');
  const [addedFeedback, setAddedFeedback] = useState(false);

  if (!product) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-[#f5f0e6] text-center p-8 pt-32">
        <h1 className="font-serif text-4xl text-[#0b2b2f] mb-4">Fragrance Not Found</h1>
        <p className="text-[#8b8070] font-sans mb-8">The scent you're looking for may have been retired from our collection.</p>
        <Link to="/shop" className="px-8 py-3 bg-[#0b2b2f] text-white hover:bg-[#14b8a6] text-xs uppercase tracking-widest font-sans transition-colors">
          Return to Collection
        </Link>
      </div>
    );
  }

  const selectedSizeObj = product.sizes.find((s) => s.size === selectedSize) || product.sizes[0];
  const favorited = isInWishlist(product.id);
  const relatedProducts = mockProducts.filter(
    (p) => p.id !== product.id && (p.category === product.category || p.scentFamily === product.scentFamily)
  ).slice(0, 4);

  const handleAddToCart = () => {
    addToCart(product, selectedSize);
    setAddedFeedback(true);
    setTimeout(() => setAddedFeedback(false), 2500);
  };

  return (
    <div className="bg-[#f5f0e6] pt-24 md:pt-32">

      {/* Breadcrumb */}
      <div className="max-w-7xl mx-auto px-4 md:px-8 py-6">
        <nav className="flex items-center gap-2 text-[10px] uppercase tracking-widest font-sans text-[#8b8070]">
          <Link to="/" className="hover:text-[#14b8a6] transition-colors">Home</Link>
          <RiArrowRightLine className="w-3 h-3" />
          <Link to="/shop" className="hover:text-[#14b8a6] transition-colors">Collection</Link>
          <RiArrowRightLine className="w-3 h-3" />
          <span className="text-[#0b2b2f]">{product.name}</span>
        </nav>
      </div>

      {/* Main Product Layout */}
      <section className="max-w-7xl mx-auto px-4 md:px-8 pb-20">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 xl:gap-20">

          {/* Left: Image Gallery */}
          <div className="space-y-4">
            {/* Main Image */}
            <div className={`relative aspect-[4/5] w-full rounded-[2rem] overflow-hidden bg-gradient-to-br ${getGradient(product.scentFamily)} shadow-2xl`}>
              <AnimatePresence mode="wait">
                <motion.img
                  key={activeImage}
                  src={product.images[activeImage]}
                  alt={product.name}
                  className="absolute inset-0 w-full h-full object-cover p-0"
                  initial={{ opacity: 0, scale: 1.05 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.97 }}
                  transition={{ duration: 0.5 }}
                />
              </AnimatePresence>

              {/* Video placeholder badge */}
              <div className="absolute bottom-4 right-4 bg-black/40 backdrop-blur-md rounded-full text-white text-[9px] uppercase tracking-widest px-4 py-2 font-sans border border-white/20 shadow-lg">
                ▶ Scent Film Coming
              </div>
            </div>

            {/* Thumbnail Strip */}
            {product.images.length > 1 && (
              <div className="flex gap-4 px-2 mt-6">
                {product.images.map((img, idx) => (
                  <button
                    key={idx}
                    onClick={() => setActiveImage(idx)}
                    className={`w-20 aspect-[4/5] rounded-2xl overflow-hidden border-2 transition-all duration-300 cursor-pointer ${activeImage === idx ? 'border-[#1a1a1a] scale-105 shadow-lg' : 'border-transparent opacity-60 hover:opacity-100'
                      }`}
                  >
                    <img src={img} alt={`${product.name} view ${idx + 1}`} className="w-full h-full object-cover" />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Right: Product Info */}
          <div className="flex flex-col space-y-6">

            {/* Badges */}
            <div className="flex gap-2">
              {product.isBestSeller && (
                <span className="bg-[#0b2b2f] text-[#f5f0e6] text-[9px] uppercase tracking-widest px-2.5 py-1 font-sans">Best Seller</span>
              )}
              {product.isNew && (
                <span className="bg-[#14b8a6] text-white text-[9px] uppercase tracking-widest px-2.5 py-1 font-sans">New Arrival</span>
              )}
            </div>

            {/* Category & Family */}
            <p className="text-[#8b8070] text-xs uppercase tracking-[0.3em] font-sans">
              {product.scentFamily} • {product.category}
            </p>

            {/* Product Name */}
            <h1 className="font-serif text-4xl md:text-5xl font-light text-[#0b2b2f] tracking-wide leading-tight m-0">
              {product.name}
            </h1>

            {/* Rating */}
            <div className="flex items-center gap-3">
              <div className="flex text-[#c5a880] text-base">
                {[...Array(5)].map((_, i) => (
                  i < Math.floor(product.rating)
                    ? <RiStarFill key={i} className="w-4 h-4" />
                    : <RiStarLine key={i} className="w-4 h-4" />
                ))}
              </div>
              <span className="text-xs text-[#8b8070] font-sans">{product.rating} / 5.0 — {product.reviewCount} reviews</span>
            </div>

            {/* Divider */}
            <div className="h-[1px] bg-[#8b8070]/15 w-full" />

            {/* Price */}
            <div>
              <span className="font-serif text-3xl text-[#0b2b2f] font-medium">
                ₹{selectedSizeObj.price}
              </span>
              <span className="text-xs text-[#8b8070] font-sans ml-2 uppercase tracking-wider">
                {selectedSize} — Eau de Parfum
              </span>
            </div>

            {/* Size Selector */}
            <div className="space-y-3">
              <p className="text-[10px] uppercase tracking-widest text-[#8b8070] font-sans font-medium">Select Size</p>
              <div className="flex gap-3 flex-wrap">
                {product.sizes.map((sizeObj) => (
                  <button
                    key={sizeObj.size}
                    onClick={() => setSelectedSize(sizeObj.size)}
                    className={`px-6 py-3 rounded-full border text-xs font-sans font-semibold cursor-pointer transition-all duration-200 shadow-sm ${selectedSize === sizeObj.size
                        ? 'bg-[#1a1a1a] border-[#1a1a1a] text-white shadow-md'
                        : 'bg-white border-gray-200 text-gray-600 hover:border-gray-400 hover:text-black'
                      }`}
                  >
                    {sizeObj.size} — ₹{sizeObj.price}
                  </button>
                ))}
              </div>
            </div>

            {/* Quantity Selector */}
            <div className="space-y-3">
              <p className="text-[10px] uppercase tracking-widest text-[#8b8070] font-sans font-medium">Quantity</p>
              <div className="flex items-center border border-gray-200 rounded-full w-fit bg-white shadow-sm overflow-hidden">
                <button
                  onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                  className="px-5 py-2.5 text-gray-500 hover:text-black hover:bg-gray-50 transition-colors cursor-pointer text-lg leading-none"
                >
                  −
                </button>
                <span className="px-6 py-2.5 text-sm font-sans font-bold text-[#1a1a1a]">
                  {quantity}
                </span>
                <button
                  onClick={() => setQuantity((q) => q + 1)}
                  className="px-5 py-2.5 text-gray-500 hover:text-black hover:bg-gray-50 transition-colors cursor-pointer text-lg leading-none"
                >
                  +
                </button>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex gap-4 pt-4">
              <button
                onClick={handleAddToCart}
                className={`flex-1 py-4 rounded-full text-xs uppercase tracking-widest font-sans font-bold flex items-center justify-center gap-2 transition-all duration-300 cursor-pointer shadow-lg hover:scale-[1.02] active:scale-95 ${addedFeedback
                    ? 'bg-[#14b8a6] text-white shadow-[#14b8a6]/40'
                    : 'bg-[#1a1a1a] text-white hover:bg-black shadow-black/20'
                  }`}
              >
                <RiShoppingBagLine className="w-5 h-5" />
                {addedFeedback ? 'Added to Bag ✓' : 'Add to Bag'}
              </button>
              <button
                onClick={() => toggleWishlist(product)}
                className={`w-14 h-14 shrink-0 rounded-full flex items-center justify-center transition-all duration-300 cursor-pointer shadow-md hover:scale-110 ${favorited
                    ? 'bg-white text-[#e91e63] shadow-rose-200'
                    : 'bg-white text-gray-400 hover:text-black border border-gray-200'
                  }`}
                aria-label={favorited ? 'Remove from Wishlist' : 'Save to Wishlist'}
              >
                {favorited ? <RiHeartFill className="w-6 h-6" /> : <RiHeartLine className="w-6 h-6" />}
              </button>
            </div>

            {/* Buy Now */}
            <button
              onClick={() => {
                addToCart(product, selectedSize);
                navigate('/checkout');
              }}
              className="w-full py-4 rounded-full bg-white border-2 border-[#1a1a1a] text-[#1a1a1a] hover:bg-[#1a1a1a] hover:text-white text-xs uppercase tracking-widest font-sans font-bold transition-all duration-300 cursor-pointer shadow-sm hover:shadow-lg mt-2"
            >
              Buy Now — ₹{selectedSizeObj.price * quantity}
            </button>

            {/* Shipping Note */}
            <p className="text-[10px] text-[#8b8070] font-sans tracking-wider text-center border-t border-[#8b8070]/10 pt-4">
              ✦ Complimentary signature gift packaging included ✦ Free express shipping on orders over ₹12000
            </p>

            {/* Scent Pyramid */}
            <div className="bg-[#faf8f5] border border-[#8b8070]/15 p-6 space-y-5">
              <h3 className="font-serif text-base tracking-widest text-[#0b2b2f] uppercase flex items-center gap-2">
                <RiLeafLine className="w-4 h-4 text-[#14b8a6]" /> Olfactory Pyramid
              </h3>
              <div className="space-y-4">
                {[
                  { label: 'Top Notes', notes: product.notes.top, color: 'bg-[#14b8a6]/20 border-[#14b8a6]/30', textColor: 'text-[#14b8a6]' },
                  { label: 'Heart Notes', notes: product.notes.heart, color: 'bg-[#c5a880]/15 border-[#c5a880]/30', textColor: 'text-[#8b6a3e]' },
                  { label: 'Base Notes', notes: product.notes.base, color: 'bg-[#0b2b2f]/5 border-[#0b2b2f]/10', textColor: 'text-[#0b2b2f]' },
                ].map(({ label, notes, color, textColor }) => (
                  <div key={label} className={`flex gap-3 items-start p-3 border rounded ${color}`}>
                    <span className={`text-[10px] uppercase tracking-widest font-sans font-semibold whitespace-nowrap w-20 pt-0.5 ${textColor}`}>
                      {label}
                    </span>
                    <p className="text-xs text-[#0b2b2f] font-sans leading-relaxed">
                      {notes.join(' · ')}
                    </p>
                  </div>
                ))}
              </div>
            </div>

          </div>
        </div>

        {/* Description / Ingredients / Reviews Tabs */}
        <div className="mt-20 border-t border-[#8b8070]/15 pt-12">

          {/* Tab Buttons */}
          <div className="flex gap-0 border-b border-[#8b8070]/20 mb-10 overflow-x-auto">
            {['description', 'ingredients', 'reviews'].map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`px-6 py-4 text-[11px] uppercase tracking-widest font-sans font-medium whitespace-nowrap border-b-2 -mb-[2px] transition-all duration-300 cursor-pointer ${activeTab === tab
                    ? 'border-[#14b8a6] text-[#14b8a6]'
                    : 'border-transparent text-[#8b8070] hover:text-[#0b2b2f]'
                  }`}
              >
                {tab === 'reviews' ? `Reviews (${product.reviewCount})` : tab}
              </button>
            ))}
          </div>

          {/* Tab Content */}
          <div className="max-w-3xl">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeTab}
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.4 }}
              >
                {activeTab === 'description' && (
                  <div className="space-y-4">
                    <p className="font-sans text-sm md:text-base font-light text-[#8b8070] leading-relaxed">
                      {product.description}
                    </p>
                    <p className="font-sans text-sm font-light text-[#8b8070] leading-relaxed">
                      Each bottle of {product.name} is hand-filled, inspected, and sealed with a hand-tied ribbon in our Parisian atelier. The glass is mouth-blown using 100% recycled crystal and the cap is carved from sustainable rosewood.
                    </p>
                  </div>
                )}

                {activeTab === 'ingredients' && (
                  <div className="space-y-4">
                    <p className="text-[10px] text-[#8b8070] font-sans uppercase tracking-widest mb-2">Full Ingredient Declaration</p>
                    <p className="font-sans text-sm font-light text-[#8b8070] leading-relaxed">
                      {product.ingredients}
                    </p>
                    <p className="text-xs font-sans font-light text-[#8b8070]/70 italic mt-4">
                      BLNK certifies that all raw materials are sourced in compliance with IFRA (International Fragrance Association) safety standards and free of any animal-derived ingredients.
                    </p>
                  </div>
                )}

                {activeTab === 'reviews' && (
                  <div className="space-y-8">
                    {mockReviews.map((review) => (
                      <div key={review.id} className="pb-8 border-b border-[#8b8070]/10 last:border-0">
                        <div className="flex justify-between items-start mb-3">
                          <div>
                            <p className="font-sans font-semibold text-sm text-[#0b2b2f]">{review.author}</p>
                            <p className="text-[10px] text-[#b3aa9d] font-sans uppercase tracking-widest mt-0.5">{review.date}</p>
                          </div>
                          <div className="flex text-[#c5a880]">
                            {[...Array(5)].map((_, i) => (
                              i < review.rating
                                ? <RiStarFill key={i} className="w-3.5 h-3.5" />
                                : <RiStarLine key={i} className="w-3.5 h-3.5" />
                            ))}
                          </div>
                        </div>
                        <p className="font-sans text-sm font-light text-[#8b8070] leading-relaxed">
                          {review.comment}
                        </p>
                      </div>
                    ))}
                    <p className="text-[10px] font-sans text-center text-[#b3aa9d] uppercase tracking-widest pt-2">
                      Showing 3 of {product.reviewCount} curated reviews
                    </p>
                  </div>
                )}
              </motion.div>
            </AnimatePresence>
          </div>
        </div>

        {/* Related Products */}
        {relatedProducts.length > 0 && (
          <div className="mt-24 border-t border-[#8b8070]/15 pt-12">
            <div className="flex justify-between items-baseline mb-10">
              <div>
                <p className="text-[#8b8070] text-xs uppercase tracking-[0.3em] font-sans mb-1">You May Also Enjoy</p>
                <h2 className="font-serif text-3xl font-light text-[#0b2b2f] tracking-wide">Related Creations</h2>
              </div>
              <Link to="/shop" className="text-xs uppercase tracking-widest font-sans text-[#0b2b2f] hover:text-[#14b8a6] transition-colors flex items-center gap-1 group">
                View All <RiArrowRightLine className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </Link>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {relatedProducts.map((p) => (
                <ProductCard key={p.id} product={p} />
              ))}
            </div>
          </div>
        )}

      </section>
    </div>
  );
};

export default ProductDetails;
