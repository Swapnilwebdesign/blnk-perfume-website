import { Link } from 'react-router-dom';
import { useState } from 'react';
import { RiInstagramLine, RiPinterestLine, RiYoutubeLine, RiFacebookBoxLine } from '@remixicon/react';

const Footer = () => {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (email.trim() === '') return;
    setSubscribed(true);
    setEmail('');
    setTimeout(() => setSubscribed(false), 5000);
  };

  return (
    <footer className="bg-[#0b2b2f] text-[#f5f0e6] pt-16 pb-8 border-t border-[#dfd8cb]/10">
      <div className="max-w-7xl mx-auto px-4 md:px-8">

        {/* Top Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 pb-12 ">

          {/* Brand Intro & Newsletter */}
          <div className="lg:col-span-1 space-y-6">
            <Link to="/" className="inline-block">
              <h2 className="text-2xl font-serif font-light tracking-[0.2em] text-[#faf8f5]">
                BLNK
              </h2>
            </Link>
            <p className="text-sm font-sans font-light text-[#dfd8cb] leading-relaxed max-w-sm">
              An elite international fragrance house crafting haute couture perfume experiences in Paris. Designed for the olfactory connoisseur who values invisible luxury.
            </p>

            {/* Embedded Newsletter */}
            <form onSubmit={handleSubscribe} className="space-y-3 pt-2">
              <label htmlFor="footer-email" className="block text-[11px] uppercase tracking-widest text-[#c5a880] font-sans font-medium">
                Subscribe to our Olfactory Letters
              </label>
              <div className="flex border-b border-[#faf8f5]/30 focus-within:border-[#14b8a6] transition-colors pb-1 max-w-sm">
                <input
                  id="footer-email"
                  type="email"
                  placeholder="Enter your email address"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="bg-transparent border-none outline-none w-full text-xs font-sans text-white placeholder-white/40 tracking-wider"
                  required
                />
                <button
                  type="submit"
                  className="text-xs uppercase tracking-widest font-sans font-medium hover:text-[#14b8a6] transition-colors cursor-pointer whitespace-nowrap ml-4"
                >
                  {subscribed ? 'Subscribed' : 'Join'}
                </button>
              </div>
              {subscribed && (
                <p className="text-[10px] text-[#14b8a6] font-sans">
                  Welcome to the Maison. Your invite will arrive shortly.
                </p>
              )}
            </form>
          </div>

          {/* Quick Links */}
          <div className="space-y-4">
            <h4 className="font-serif text-sm uppercase tracking-wider text-[#c5a880] font-medium">
              Boutique
            </h4>
            <ul className="space-y-2.5 text-xs font-sans font-light text-white/75">
              <li>
                <Link to="/shop" className="hover:text-[#14b8a6] transition-colors">
                  Shop All Fragrances
                </Link>
              </li>
              <li>
                <Link to="/category/Men" className="hover:text-[#14b8a6] transition-colors">
                  Men's Collection
                </Link>
              </li>
              <li>
                <Link to="/category/Women" className="hover:text-[#14b8a6] transition-colors">
                  Women's Collection
                </Link>
              </li>
              <li>
                <Link to="/category/Unisex" className="hover:text-[#14b8a6] transition-colors">
                  Unisex Blends
                </Link>
              </li>
              <li>
                <Link to="/category/Oud" className="hover:text-[#14b8a6] transition-colors">
                  Oud Collections
                </Link>
              </li>
            </ul>
          </div>

          {/* Customer Care */}
          <div className="space-y-4">
            <h4 className="font-serif text-sm uppercase tracking-wider text-[#c5a880] font-medium">
              Customer Care
            </h4>
            <ul className="space-y-2.5 text-xs font-sans font-light text-white/75">
              <li>
                <Link to="/contact" className="hover:text-[#14b8a6] transition-colors">
                  Olfactory Consultations
                </Link>
              </li>
              <li>
                <Link to="/about" className="hover:text-[#14b8a6] transition-colors">
                  Fragrance Heritage
                </Link>
              </li>
              <li>
                <Link to="/contact" className="hover:text-[#14b8a6] transition-colors">
                  Store Locators
                </Link>
              </li>
              <li>
                <Link to="/account" className="hover:text-[#14b8a6] transition-colors">
                  Membership Tier Benefits
                </Link>
              </li>
              <li>
                <Link to="/about" className="hover:text-[#14b8a6] transition-colors">
                  Sustainability & Sourcing
                </Link>
              </li>
            </ul>
          </div>

          {/* Socials & Location */}
          <div className="space-y-6">
            <div className="space-y-4">
              <h4 className="font-serif text-sm uppercase tracking-wider text-[#c5a880] font-medium">
                The House Socials
              </h4>
              <div className="flex gap-4 text-white/75">
                <a href="https://instagram.com" target="_blank" rel="noreferrer" className="hover:text-[#14b8a6] transition-colors p-1" aria-label="Instagram">
                  <RiInstagramLine className="w-5 h-5" />
                </a>
                <a href="https://pinterest.com" target="_blank" rel="noreferrer" className="hover:text-[#14b8a6] transition-colors p-1" aria-label="Pinterest">
                  <RiPinterestLine className="w-5 h-5" />
                </a>
                <a href="https://youtube.com" target="_blank" rel="noreferrer" className="hover:text-[#14b8a6] transition-colors p-1" aria-label="YouTube">
                  <RiYoutubeLine className="w-5 h-5" />
                </a>
                <a href="https://facebook.com" target="_blank" rel="noreferrer" className="hover:text-[#14b8a6] transition-colors p-1" aria-label="Facebook">
                  <RiFacebookBoxLine className="w-5 h-5" />
                </a>
              </div>
            </div>

            <div className="space-y-1">
              <p className="text-[10px] uppercase font-sans tracking-widest text-[#c5a880]">
                BLNK Studio
              </p>

              <p className="text-xs font-sans font-light text-white/60">
                Mumbai, Maharashtra, India
              </p>
            </div>
          </div>

        </div>

        {/* Copyright */}
        <div className="mt-16 pt-8 border-t border-[#faf8f5]/10 flex flex-col md:flex-row justify-between items-center gap-4 text-xs font-sans text-[#dfd8cb]/60">
          <p>© 2026 BLNK. All rights reserved.</p>
          <div className="flex items-center gap-2">
            <Link to="/about" className="hover:text-[#14b8a6] transition-colors">Privacy Policy</Link>
            <Link to="/about" className="hover:text-[#14b8a6] transition-colors">Terms of Service</Link>
            <Link to="/about" className="hover:text-[#14b8a6] transition-colors">Accessibility Statement</Link>
          </div>
        </div>

      </div>
    </footer>
  );
};

export default Footer;
