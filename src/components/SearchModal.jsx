import { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { RiSearchLine, RiCloseLine, RiArrowRightLine } from '@remixicon/react';
import { mockProducts } from '../utils/mockData';

const SearchModal = ({ onClose }) => {
  const navigate = useNavigate();
  const [query, setQuery] = useState('');
  const [results, setResults] = useState([]);
  const inputRef = useRef(null);

  // Auto-focus input on mount
  useEffect(() => {
    if (inputRef.current) {
      inputRef.current.focus();
    }
  }, []);

  // Filter products as user types
  useEffect(() => {
    if (query.trim() === '') {
      setResults([]);
      return;
    }
    const filtered = mockProducts.filter((product) =>
      product.name.toLowerCase().includes(query.toLowerCase()) ||
      product.scentFamily.toLowerCase().includes(query.toLowerCase()) ||
      product.category.toLowerCase().includes(query.toLowerCase())
    );
    setResults(filtered);
  }, [query]);

  // Prevent background scroll
  useEffect(() => {
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = '';
    };
  }, []);

  const handleResultClick = (slug) => {
    onClose();
    navigate(`/product/${slug}`);
  };

  return (
    <motion.div
      className="fixed inset-0 bg-[#0b2b2f]/98 z-[200] flex flex-col justify-start px-6 py-20 md:px-20"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
    >
      {/* Close Button */}
      <button
        onClick={onClose}
        className="absolute top-6 right-6 md:top-10 md:right-10 text-white/75 hover:text-white cursor-pointer transition-colors p-2"
        aria-label="Close search overlay"
      >
        <RiCloseLine className="w-8 h-8" />
      </button>

      <div className="max-w-4xl mx-auto w-full flex-1 flex flex-col">
        {/* Search Input Container */}
        <div className="relative border-b border-[#faf8f5]/20 pb-4 flex items-center">
          <RiSearchLine className="w-7 h-7 text-[#c5a880] mr-4" />
          <input
            ref={inputRef}
            type="text"
            placeholder="Search our luxury collection... (e.g. Oud, Woody, Rose)"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="w-full bg-transparent text-white border-none outline-none font-serif text-2xl md:text-3xl placeholder-white/40 tracking-wider font-light"
          />
        </div>

        {/* Dynamic Search Results */}
        <div className="flex-1 overflow-y-auto mt-10 pr-2">
          {query.trim() === '' ? (
            <div>
              <p className="text-xs uppercase tracking-[0.25em] text-[#c5a880] font-sans font-medium mb-6">Suggested Scent Families</p>
              <div className="flex flex-wrap gap-3">
                {['Oud', 'Woody', 'Floral', 'Fresh', 'Luxury'].map((family) => (
                  <button
                    key={family}
                    onClick={() => setQuery(family)}
                    className="px-5 py-2.5 bg-white/5 border border-white/10 hover:border-[#14b8a6] hover:bg-white/10 text-white rounded text-sm tracking-wider font-sans cursor-pointer transition-all duration-300"
                  >
                    {family}
                  </button>
                ))}
              </div>
            </div>
          ) : results.length === 0 ? (
            <div className="text-center py-20">
              <p className="font-serif text-xl text-white/50">No scents found matching "{query}"</p>
              <p className="text-sm font-sans text-[#b3aa9d] mt-2">Try looking for general families like 'Oud' or 'Floral'.</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {results.map((product) => (
                <div
                  key={product.id}
                  onClick={() => handleResultClick(product.slug)}
                  className="flex items-center gap-4 bg-white/5 border border-white/10 p-4 rounded hover:border-[#14b8a6] hover:bg-white/10 transition-all duration-300 cursor-pointer group"
                >
                  <img
                    src={product.images[0]}
                    alt={product.name}
                    className="w-16 h-20 object-cover border border-white/15"
                  />
                  <div className="flex-1">
                    <p className="text-[#c5a880] text-[10px] uppercase tracking-widest font-sans font-medium">
                      {product.scentFamily} • {product.category}
                    </p>
                    <h4 className="font-serif text-lg text-white mt-1 group-hover:text-[#14b8a6] transition-colors">{product.name}</h4>
                    <p className="text-sm font-semibold text-white/80 mt-1">₹{product.sizes[0].price}</p>
                  </div>
                  <RiArrowRightLine className="w-5 h-5 text-white/50 group-hover:text-[#14b8a6] group-hover:translate-x-1 transition-all" />
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </motion.div>
  );
};

export default SearchModal;
