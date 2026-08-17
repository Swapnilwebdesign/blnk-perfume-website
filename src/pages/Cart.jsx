import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { RiShoppingBagLine, RiAddLine, RiSubtractLine, RiDeleteBinLine, RiArrowRightLine } from '@remixicon/react';
import { useCart } from '../context/CartContext';

const Cart = () => {
  const { cartItems, updateQuantity, removeFromCart, clearCart, cartSubtotal } = useCart();
  const navigate = useNavigate();

  const shipping = cartSubtotal >= 12000 ? 0 : 960;
  const tax = parseFloat((cartSubtotal * 0.08).toFixed(2));
  const total = cartSubtotal + shipping + tax;

  if (cartItems.length === 0) {
    return (
      <div className="min-h-screen bg-[#f5f0e6] flex flex-col items-center justify-center text-center px-4 pt-32">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="space-y-6"
        >
          <RiShoppingBagLine className="w-16 h-16 text-[#8b8070] mx-auto" />
          <h1 className="font-serif text-4xl text-[#0b2b2f] font-light m-0">Your Bag is Empty</h1>
          <p className="text-[#8b8070] font-sans text-sm max-w-sm mx-auto leading-relaxed">
            Your fragrance collection awaits. Explore our curated selection of luxury scents.
          </p>
          <Link
            to="/shop"
            className="inline-block px-10 py-4 bg-[#0b2b2f] text-white hover:bg-[#14b8a6] text-xs uppercase tracking-widest font-sans font-medium transition-all duration-300"
          >
            Explore the Collection
          </Link>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#f5f0e6] pt-28 md:pt-36 pb-20">
      <div className="max-w-6xl mx-auto px-4 md:px-8">

        {/* Header */}
        <div className="mb-12 pb-6 border-b border-[#8b8070]/20">
          <p className="text-[#8b8070] text-xs uppercase tracking-[0.3em] font-sans mb-2">Your Order</p>
          <h1 className="font-serif text-4xl md:text-5xl font-light text-[#0b2b2f] tracking-wide m-0">
            FRAGRANCE BAG <span className="text-[#8b8070] text-2xl">({cartItems.length})</span>
          </h1>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-10 xl:gap-16">

          {/* Cart Items List */}
          <div className="lg:col-span-2 space-y-6">
            {cartItems.map((item, i) => (
              <motion.div
                key={`${item.id}-${item.size}`}
                className="flex gap-5 md:gap-8 bg-[#faf8f5] border border-[#8b8070]/15 p-5 md:p-6"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5, delay: i * 0.08 }}
              >
                {/* Image */}
                <Link to={`/product/${item.slug}`} className="flex-shrink-0">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-24 h-32 md:w-28 md:h-36 object-cover border border-[#8b8070]/15"
                  />
                </Link>

                {/* Details */}
                <div className="flex-1 flex flex-col justify-between min-w-0">
                  <div>
                    <p className="text-[10px] font-sans uppercase tracking-widest text-[#8b8070]">
                      {item.scentFamily} · Eau de Parfum
                    </p>
                    <Link to={`/product/${item.slug}`} className="font-serif text-lg md:text-xl text-[#0b2b2f] tracking-wide hover:text-[#14b8a6] transition-colors block mt-1">
                      {item.name}
                    </Link>
                    <p className="text-xs text-[#8b8070] font-sans mt-1">{item.size}</p>
                  </div>

                  <div className="flex items-center justify-between mt-5 flex-wrap gap-3">
                    {/* Quantity Control */}
                    <div className="flex items-center border border-[#8b8070]/30 bg-white">
                      <button
                        onClick={() => updateQuantity(item.id, item.size, item.quantity - 1)}
                        className="px-3 py-2 text-[#8b8070] hover:text-[#14b8a6] transition-colors cursor-pointer"
                      >
                        <RiSubtractLine className="w-3.5 h-3.5" />
                      </button>
                      <span className="px-4 py-2 text-sm font-sans font-semibold text-[#0b2b2f] border-x border-[#8b8070]/20 min-w-[2.5rem] text-center">
                        {item.quantity}
                      </span>
                      <button
                        onClick={() => updateQuantity(item.id, item.size, item.quantity + 1)}
                        className="px-3 py-2 text-[#8b8070] hover:text-[#14b8a6] transition-colors cursor-pointer"
                      >
                        <RiAddLine className="w-3.5 h-3.5" />
                      </button>
                    </div>

                    {/* Price & Remove */}
                    <div className="flex items-center gap-4">
                      <span className="font-sans font-bold text-base text-[#0b2b2f]">
                        ₹{(item.price * item.quantity).toFixed(2)}
                      </span>
                      <button
                        onClick={() => removeFromCart(item.id, item.size)}
                        className="text-[#8b8070] hover:text-red-500 transition-colors cursor-pointer flex items-center gap-1 text-xs font-sans"
                        aria-label="Remove item"
                      >
                        <RiDeleteBinLine className="w-4 h-4" />
                        <span className="hidden sm:inline">Remove</span>
                      </button>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}

            {/* Clear Cart */}
            <div className="flex justify-end pt-2">
              <button
                onClick={clearCart}
                className="text-[11px] uppercase tracking-widest font-sans text-[#8b8070] hover:text-red-500 transition-colors cursor-pointer border-b border-[#8b8070]/30 pb-0.5"
              >
                Clear Entire Bag
              </button>
            </div>
          </div>

          {/* Order Summary Panel */}
          <div className="lg:col-span-1">
            <div className="bg-[#faf8f5] border border-[#8b8070]/15 p-6 space-y-5 sticky top-28">
              <h3 className="font-serif text-xl tracking-wider text-[#0b2b2f] pb-4 border-b border-[#8b8070]/15">
                ORDER SUMMARY
              </h3>

              <div className="space-y-3 text-sm font-sans">
                <div className="flex justify-between text-[#8b8070]">
                  <span>Subtotal</span>
                  <span className="font-medium text-[#0b2b2f]">₹{cartSubtotal.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-[#8b8070]">
                  <span>Shipping</span>
                  <span className={shipping === 0 ? 'text-[#14b8a6] font-medium' : 'font-medium text-[#0b2b2f]'}>
                    {shipping === 0 ? 'Complimentary' : `₹${shipping.toFixed(2)}`}
                  </span>
                </div>
                <div className="flex justify-between text-[#8b8070]">
                  <span>Estimated Tax (8%)</span>
                  <span className="font-medium text-[#0b2b2f]">₹{tax.toFixed(2)}</span>
                </div>
              </div>

              {cartSubtotal < 12000 && (
                <div className="text-[10px] font-sans text-[#8b8070] bg-[#f5f0e6] border border-[#c5a880]/30 p-3 leading-relaxed">
                  ✦ Add <span className="font-semibold text-[#0b2b2f]">₹{(12000 - cartSubtotal).toFixed(2)}</span> more for complimentary shipping.
                </div>
              )}

              {/* Promo Code */}
              <div className="border-t border-[#8b8070]/15 pt-5 space-y-2">
                <label className="text-[10px] uppercase tracking-widest font-sans text-[#8b8070] font-medium block">
                  Promotional Code
                </label>
                <div className="flex border border-[#8b8070]/30">
                  <input
                    type="text"
                    placeholder="Enter code..."
                    className="flex-1 bg-white px-3 py-2 text-xs font-sans focus:outline-none"
                  />
                  <button className="bg-[#0b2b2f] text-white px-4 text-[10px] uppercase tracking-widest font-sans hover:bg-[#14b8a6] transition-colors cursor-pointer whitespace-nowrap">
                    Apply
                  </button>
                </div>
              </div>

              {/* Total */}
              <div className="border-t border-[#8b8070]/15 pt-5">
                <div className="flex justify-between items-baseline">
                  <span className="font-serif text-lg text-[#0b2b2f]">Total</span>
                  <span className="font-sans text-xl font-bold text-[#0b2b2f]">₹{total.toFixed(2)}</span>
                </div>
              </div>

              {/* Checkout Buttons */}
              <button
                onClick={() => navigate('/checkout')}
                className="w-full py-4 bg-[#0b2b2f] text-white hover:bg-[#14b8a6] text-xs uppercase tracking-widest font-sans font-semibold transition-all duration-300 flex items-center justify-center gap-2 cursor-pointer mt-2 shadow-lg"
              >
                Proceed to Checkout <RiArrowRightLine className="w-4 h-4" />
              </button>

              <Link
                to="/shop"
                className="block text-center text-xs uppercase tracking-widest font-sans text-[#8b8070] hover:text-[#0b2b2f] transition-colors py-2 cursor-pointer"
              >
                ← Continue Shopping
              </Link>

              {/* Guarantees */}
              <div className="border-t border-[#8b8070]/10 pt-4 space-y-1">
                {['Encrypted Secure Checkout', 'Free Returns within 14 Days', 'Complimentary Gift Packaging'].map((item) => (
                  <p key={item} className="text-[10px] font-sans text-[#8b8070] tracking-wide">✦ {item}</p>
                ))}
              </div>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};

export default Cart;
