import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { RiLockPasswordLine, RiArrowRightLine } from '@remixicon/react';
import { useCart } from '../context/CartContext';

const Checkout = () => {
  const { cartItems, cartSubtotal, clearCart } = useCart();
  const navigate = useNavigate();

  const [isProcessing, setIsProcessing] = useState(false);
  const [orderComplete, setOrderComplete] = useState(false);

  const shipping = cartSubtotal >= 12000 ? 0 : 960;
  const tax = parseFloat((cartSubtotal * 0.08).toFixed(2));
  const total = cartSubtotal + shipping + tax;

  const handleCheckout = (e) => {
    e.preventDefault();
    setIsProcessing(true);
    // Simulate payment processing
    setTimeout(() => {
      setIsProcessing(false);
      setOrderComplete(true);
      clearCart();
    }, 2500);
  };

  if (cartItems.length === 0 && !orderComplete) {
    return (
      <div className="min-h-screen bg-[#f5f0e6] flex flex-col items-center justify-center text-center px-4 pt-32">
        <h1 className="font-serif text-3xl md:text-4xl text-[#0b2b2f] mb-4">Checkout Unavailable</h1>
        <p className="text-[#8b8070] font-sans mb-8">Your bag is empty. Please add items to your cart before proceeding.</p>
        <button onClick={() => navigate('/shop')} className="px-8 py-3 bg-[#0b2b2f] text-white hover:bg-[#14b8a6] text-xs uppercase tracking-widest font-sans transition-colors cursor-pointer">
          Return to Shop
        </button>
      </div>
    );
  }

  if (orderComplete) {
    return (
      <div className="min-h-screen bg-[#f5f0e6] flex flex-col items-center justify-center text-center px-4 pt-32 pb-20">
        <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} className="bg-[#faf8f5] border border-[#8b8070]/15 p-12 max-w-lg shadow-xl">
          <p className="text-[#c5a880] text-xs uppercase tracking-[0.3em] font-sans mb-4">Merci Beaucoup</p>
          <h1 className="font-serif text-4xl text-[#0b2b2f] mb-6 tracking-wide">Order Confirmed</h1>
          <p className="text-sm font-sans font-light text-[#8b8070] leading-relaxed mb-8">
            Your signature scent is being prepared in our atelier. You will receive an email confirmation shortly with your tracking details.
          </p>
          <button onClick={() => navigate('/')} className="px-10 py-4 bg-[#0b2b2f] text-white hover:bg-[#14b8a6] text-xs uppercase tracking-widest font-sans font-medium transition-colors cursor-pointer w-full">
            Return to Home
          </button>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#f5f0e6] pt-28 md:pt-36 pb-20">
      <div className="max-w-6xl mx-auto px-4 md:px-8">
        
        <div className="mb-10 text-center md:text-left border-b border-[#8b8070]/20 pb-6">
          <p className="text-[#8b8070] text-xs uppercase tracking-[0.3em] font-sans mb-2">Secure Payment</p>
          <h1 className="font-serif text-4xl font-light text-[#0b2b2f] tracking-wide">CHECKOUT</h1>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20">
          {/* Form Side */}
          <div className="space-y-10">
            <form onSubmit={handleCheckout} className="space-y-8">
              
              {/* Contact Info */}
              <div className="space-y-4">
                <h3 className="font-serif text-xl tracking-wider text-[#0b2b2f] border-b border-[#8b8070]/15 pb-2">1. Contact Information</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <input type="text" placeholder="First Name *" required className="bg-white border border-[#8b8070]/30 px-4 py-3 text-sm font-sans focus:outline-none focus:border-[#14b8a6]" />
                  <input type="text" placeholder="Last Name *" required className="bg-white border border-[#8b8070]/30 px-4 py-3 text-sm font-sans focus:outline-none focus:border-[#14b8a6]" />
                  <input type="email" placeholder="Email Address *" required className="md:col-span-2 bg-white border border-[#8b8070]/30 px-4 py-3 text-sm font-sans focus:outline-none focus:border-[#14b8a6]" />
                </div>
              </div>

              {/* Shipping Address */}
              <div className="space-y-4">
                <h3 className="font-serif text-xl tracking-wider text-[#0b2b2f] border-b border-[#8b8070]/15 pb-2">2. Shipping Address</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <input type="text" placeholder="Street Address *" required className="md:col-span-2 bg-white border border-[#8b8070]/30 px-4 py-3 text-sm font-sans focus:outline-none focus:border-[#14b8a6]" />
                  <input type="text" placeholder="Apartment, suite, etc. (optional)" className="md:col-span-2 bg-white border border-[#8b8070]/30 px-4 py-3 text-sm font-sans focus:outline-none focus:border-[#14b8a6]" />
                  <input type="text" placeholder="City *" required className="bg-white border border-[#8b8070]/30 px-4 py-3 text-sm font-sans focus:outline-none focus:border-[#14b8a6]" />
                  <input type="text" placeholder="State / Province *" required className="bg-white border border-[#8b8070]/30 px-4 py-3 text-sm font-sans focus:outline-none focus:border-[#14b8a6]" />
                  <input type="text" placeholder="ZIP / Postal Code *" required className="bg-white border border-[#8b8070]/30 px-4 py-3 text-sm font-sans focus:outline-none focus:border-[#14b8a6]" />
                  <input type="text" placeholder="Country *" required className="bg-white border border-[#8b8070]/30 px-4 py-3 text-sm font-sans focus:outline-none focus:border-[#14b8a6]" />
                </div>
              </div>

              {/* Payment Info */}
              <div className="space-y-4">
                <div className="flex justify-between items-center border-b border-[#8b8070]/15 pb-2">
                  <h3 className="font-serif text-xl tracking-wider text-[#0b2b2f]">3. Payment Method</h3>
                  <RiLockPasswordLine className="w-5 h-5 text-[#8b8070]" />
                </div>
                <div className="bg-white border border-[#8b8070]/30 p-5 space-y-4 shadow-sm">
                  <div className="flex gap-4">
                    <input type="text" placeholder="Card Number *" required className="flex-1 border-b border-[#8b8070]/30 bg-transparent px-2 py-2 text-sm font-sans focus:outline-none focus:border-[#14b8a6]" />
                  </div>
                  <div className="grid grid-cols-2 gap-6">
                    <input type="text" placeholder="MM / YY *" required className="border-b border-[#8b8070]/30 bg-transparent px-2 py-2 text-sm font-sans focus:outline-none focus:border-[#14b8a6]" />
                    <input type="text" placeholder="CVC *" required className="border-b border-[#8b8070]/30 bg-transparent px-2 py-2 text-sm font-sans focus:outline-none focus:border-[#14b8a6]" />
                  </div>
                </div>
              </div>

              <button
                type="submit"
                disabled={isProcessing}
                className={`w-full py-5 text-xs uppercase tracking-widest font-sans font-semibold transition-all duration-300 flex items-center justify-center gap-2 cursor-pointer shadow-lg mt-6
                  ${isProcessing ? 'bg-[#8b8070] text-white opacity-80 cursor-wait' : 'bg-[#0b2b2f] text-white hover:bg-[#14b8a6]'}`}
              >
                {isProcessing ? 'Processing Order...' : `Pay ₹${total.toFixed(2)}`} <RiArrowRightLine className="w-4 h-4" />
              </button>
            </form>
          </div>

          {/* Order Summary Side */}
          <div className="lg:col-span-1">
            <div className="bg-[#faf8f5] border border-[#8b8070]/15 p-6 md:p-8 space-y-6 sticky top-28">
              <h3 className="font-serif text-lg tracking-wider text-[#0b2b2f] border-b border-[#8b8070]/15 pb-4">ORDER SUMMARY</h3>
              
              <div className="space-y-4 overflow-y-auto max-h-64 pr-2">
                {cartItems.map((item) => (
                  <div key={`${item.id}-${item.size}`} className="flex gap-4">
                    <div className="relative">
                      <img src={item.image} alt={item.name} className="w-16 h-20 object-cover border border-[#8b8070]/20" />
                      <span className="absolute -top-2 -right-2 bg-[#0b2b2f] text-white text-[10px] w-5 h-5 rounded-full flex items-center justify-center font-sans">
                        {item.quantity}
                      </span>
                    </div>
                    <div className="flex-1">
                      <h4 className="font-serif text-sm tracking-wide text-[#0b2b2f]">{item.name}</h4>
                      <p className="text-[10px] text-[#8b8070] font-sans uppercase tracking-widest mt-1">{item.size}</p>
                      <p className="font-sans text-sm font-semibold text-[#0b2b2f] mt-1">₹{item.price * item.quantity}</p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="border-t border-[#8b8070]/15 pt-5 space-y-3 text-sm font-sans">
                <div className="flex justify-between text-[#8b8070]">
                  <span>Subtotal</span>
                  <span className="font-medium text-[#0b2b2f]">₹{cartSubtotal.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-[#8b8070]">
                  <span>Shipping</span>
                  <span className="font-medium text-[#0b2b2f]">{shipping === 0 ? 'Free' : `₹${shipping.toFixed(2)}`}</span>
                </div>
                <div className="flex justify-between text-[#8b8070]">
                  <span>Tax</span>
                  <span className="font-medium text-[#0b2b2f]">₹{tax.toFixed(2)}</span>
                </div>
              </div>

              <div className="border-t border-[#8b8070]/15 pt-5">
                <div className="flex justify-between items-baseline">
                  <span className="font-serif text-lg text-[#0b2b2f]">Total</span>
                  <span className="font-sans text-xl font-bold text-[#0b2b2f]">₹{total.toFixed(2)}</span>
                </div>
              </div>

            </div>
          </div>

        </div>
      </div>
    </div>
  );
};

export default Checkout;
