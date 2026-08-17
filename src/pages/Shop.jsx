import { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { mockProducts } from '../utils/mockData';
import ProductCard from '../components/ProductCard';
import { RiFilter3Line, RiCloseLine, RiSearchLine } from '@remixicon/react';

const Shop = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const categoryParam = searchParams.get('category');

  // Filters State
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState(categoryParam || 'All');
  const [selectedFamily, setSelectedFamily] = useState('All');
  const [priceRange, setPriceRange] = useState(10000);
  const [minRating, setMinRating] = useState(0);
  const [sortBy, setSortBy] = useState('featured');
  const [visibleCount, setVisibleCount] = useState(8);

  const [isMobileFiltersOpen, setIsMobileFiltersOpen] = useState(false);

  // Sync category param from URL if it changes
  useEffect(() => {
    if (categoryParam) {
      setSelectedCategory(categoryParam);
    }
  }, [categoryParam]);

  // Extract unique scent families
  const scentFamilies = ['All', ...new Set(mockProducts.map((p) => p.scentFamily))];

  // Filtering Logic
  const filteredProducts = mockProducts.filter((product) => {
    const matchesSearch =
      product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      product.description.toLowerCase().includes(searchQuery.toLowerCase());

    const matchesCategory =
      selectedCategory === 'All' || product.category === selectedCategory;

    const matchesFamily =
      selectedFamily === 'All' || product.scentFamily === selectedFamily;

    // Get the base price of the item
    const basePrice = product.sizes[0].price;
    const matchesPrice = basePrice <= priceRange;

    const matchesRating = product.rating >= minRating;

    return matchesSearch && matchesCategory && matchesFamily && matchesPrice && matchesRating;
  });

  // Sorting Logic
  const sortedProducts = [...filteredProducts].sort((a, b) => {
    const aPrice = a.sizes[0].price;
    const bPrice = b.sizes[0].price;

    if (sortBy === 'price-low') return aPrice - bPrice;
    if (sortBy === 'price-high') return bPrice - aPrice;
    if (sortBy === 'rating') return b.rating - a.rating;
    return 0; // Default featured order (default array index)
  });

  const displayedProducts = sortedProducts.slice(0, visibleCount);

  const resetFilters = () => {
    setSearchQuery('');
    setSelectedCategory('All');
    setSelectedFamily('All');
    setPriceRange(10000);
    setMinRating(0);
    setSortBy('featured');
    setSearchParams({});
  };

  return (
    <div className="pt-24 md:pt-32 pb-20 bg-[#f5f0e6]">
      <div className="max-w-7xl mx-auto px-4 md:px-8">

        {/* Editorial Header */}
        <div className="border-b border-[#8b8070]/20 pb-8 mb-12 text-center md:text-left">
          <p className="text-[#8b8070] text-xs uppercase tracking-[0.3em] font-sans mb-2">The Collection</p>
          <h1 className="text-4xl md:text-5xl font-serif font-light text-[#0b2b2f] tracking-wide m-0">
            EXPLORE THE BOTTLED SCENTS
          </h1>
          <p className="text-sm font-sans font-light text-[#8b8070] mt-3 max-w-xl leading-relaxed">
            Filter through our curated concentrates, extracts, and limited-run ouds to find your bespoke signature.
          </p>
        </div>

        {/* Filters and Grid layout */}
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-10 items-start">

          {/* Desktop Left Sidebar Filters */}
          <aside className="hidden lg:block space-y-8 bg-[#faf8f5] p-6 border border-[#8b8070]/15 sticky top-32">
            <div className="flex justify-between items-center pb-4 border-b border-[#8b8070]/10">
              <h3 className="font-serif text-lg tracking-wider text-[#0b2b2f] font-medium">FILTERS</h3>
              <button
                onClick={resetFilters}
                className="text-[11px] font-sans uppercase tracking-widest text-[#8b8070] hover:text-[#14b8a6] transition-colors cursor-pointer"
              >
                Clear All
              </button>
            </div>

            {/* Search filter */}
            <div className="space-y-2">
              <label className="text-[10px] uppercase tracking-widest font-sans font-medium text-[#8b8070]">Search Keyword</label>
              <div className="flex items-center border border-[#8b8070]/30 px-3 py-2 bg-white rounded">
                <RiSearchLine className="w-4 h-4 text-[#8b8070] mr-2" />
                <input
                  type="text"
                  placeholder="e.g. Amber, Rose..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="bg-transparent border-none outline-none w-full text-xs font-sans placeholder-gray-400"
                />
              </div>
            </div>

            {/* Category Filter */}
            <div className="space-y-2">
              <label className="text-[10px] uppercase tracking-widest font-sans font-medium text-[#8b8070]">Gender Category</label>
              <div className="flex flex-col gap-1.5 text-sm font-sans">
                {['All', 'Men', 'Women', 'Unisex'].map((cat) => (
                  <button
                    key={cat}
                    onClick={() => setSelectedCategory(cat)}
                    className={`text-left py-1 text-xs uppercase tracking-wider cursor-pointer transition-colors ${selectedCategory === cat
                      ? 'text-[#14b8a6] font-semibold'
                      : 'text-[#8b8070] hover:text-[#0b2b2f]'
                      }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </div>

            {/* Scent Family Filter */}
            <div className="space-y-2">
              <label className="text-[10px] uppercase tracking-widest font-sans font-medium text-[#8b8070]">Scent Family</label>
              <div className="flex flex-col gap-1.5 text-sm font-sans">
                {scentFamilies.map((family) => (
                  <button
                    key={family}
                    onClick={() => setSelectedFamily(family)}
                    className={`text-left py-1 text-xs uppercase tracking-wider cursor-pointer transition-colors ${selectedFamily === family
                      ? 'text-[#14b8a6] font-semibold'
                      : 'text-[#8b8070] hover:text-[#0b2b2f]'
                      }`}
                  >
                    {family}
                  </button>
                ))}
              </div>
            </div>

            {/* Price Filter */}
            <div className="space-y-2">
              <div className="flex justify-between items-baseline">
                <label className="text-[10px] uppercase tracking-widest font-sans font-medium text-[#8b8070]">Max Base Price</label>
                <span className="text-xs font-bold text-[#0b2b2f]">₹{priceRange}</span>
              </div>
              <input
                type="range"
                min="500"
                max="10000"
                step="500"
                value={priceRange}
                onChange={(e) => setPriceRange(Number(e.target.value))}
                className="w-full accent-[#14b8a6] bg-gray-200 h-1 rounded"
              />
              <div className="flex justify-between text-[10px] text-[#8b8070] font-sans">
                <span>₹500</span>
                <span>₹10,000</span>
              </div>
            </div>

            {/* Rating Filter */}
            <div className="space-y-2">
              <label className="text-[10px] uppercase tracking-widest font-sans font-medium text-[#8b8070]">Minimum Rating</label>
              <div className="flex flex-col gap-1.5 text-xs font-sans">
                {[0, 4.6, 4.8, 4.9].map((rating) => (
                  <button
                    key={rating}
                    onClick={() => setMinRating(rating)}
                    className={`text-left py-1 cursor-pointer transition-colors ${minRating === rating ? 'text-[#14b8a6] font-semibold' : 'text-[#8b8070] hover:text-[#0b2b2f]'
                      }`}
                  >
                    {rating === 0 ? 'All Ratings' : `${rating}★ & Above`}
                  </button>
                ))}
              </div>
            </div>

          </aside>

          {/* Right Product Grid Area */}
          <div className="lg:col-span-3 space-y-8">

            {/* Topbar: Sorting & Counts */}
            <div className="flex flex-col sm:flex-row justify-between items-center bg-[#faf8f5] p-4 border border-[#8b8070]/15 gap-4">
              <p className="text-xs font-sans text-[#8b8070] tracking-wider">
                Showing <span className="font-semibold text-[#0b2b2f]">{sortedProducts.length}</span> luxury fragrances
              </p>

              <div className="flex items-center gap-4 w-full sm:w-auto justify-between sm:justify-end">
                {/* Mobile Filter Toggle */}
                <button
                  onClick={() => setIsMobileFiltersOpen(true)}
                  className="lg:hidden flex items-center gap-2 border border-[#8b8070]/30 px-4 py-2 rounded text-xs uppercase tracking-wider bg-white cursor-pointer"
                >
                  <RiFilter3Line className="w-4 h-4" /> Filters
                </button>

                <div className="flex items-center gap-2">
                  <label htmlFor="sort-by" className="text-xs font-sans text-[#8b8070] whitespace-nowrap">Sort By</label>
                  <select
                    id="sort-by"
                    value={sortBy}
                    onChange={(e) => setSortBy(e.target.value)}
                    className="border border-[#8b8070]/30 rounded px-2.5 py-1.5 bg-white text-xs font-sans cursor-pointer focus:outline-[#14b8a6]"
                  >
                    <option value="featured">Featured Selections</option>
                    <option value="price-low">Price: Low to High</option>
                    <option value="price-high">Price: High to Low</option>
                    <option value="rating">Highest Rated</option>
                  </select>
                </div>
              </div>
            </div>

            {/* Product Grid */}
            {displayedProducts.length === 0 ? (
              <div className="text-center py-24 bg-[#faf8f5] border border-[#8b8070]/15">
                <p className="font-serif text-2xl text-[#8b8070] font-light">No Fragrances Found</p>
                <p className="text-xs text-[#8b8070]/80 font-sans mt-2">Adjust your search parameters or reset filters to explore.</p>
                <button
                  onClick={resetFilters}
                  className="mt-6 px-6 py-2.5 bg-[#0b2b2f] text-white hover:bg-[#14b8a6] text-xs uppercase tracking-widest font-sans transition-colors cursor-pointer"
                >
                  Reset All Filters
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
                {displayedProducts.map((product) => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </div>
            )}

            {/* Load More Button */}
            {sortedProducts.length > displayedProducts.length && (
              <div className="text-center pt-8">
                <button
                  onClick={() => setVisibleCount((prev) => prev + 4)}
                  className="px-10 py-4 border border-[#0b2b2f] hover:border-[#14b8a6] hover:bg-[#0b2b2f] hover:text-white text-[#0b2b2f] text-xs uppercase tracking-widest font-sans font-medium transition-all duration-500 cursor-pointer"
                >
                  Load More Fragrances
                </button>
              </div>
            )}

          </div>

        </div>

      </div>

      {/* Slide-out Mobile Filters Drawer */}
      {isMobileFiltersOpen && (
        <div className="fixed inset-0 z-[150] lg:hidden flex">
          {/* Overlay background */}
          <div
            onClick={() => setIsMobileFiltersOpen(false)}
            className="absolute inset-0 bg-black/60 backdrop-blur-sm"
          />
          {/* Drawer container */}
          <div className="relative w-80 max-w-[85vw] h-full bg-[#f5f0e6] z-[151] p-6 shadow-2xl flex flex-col overflow-y-auto">
            <div className="flex justify-between items-center pb-4 border-b border-[#8b8070]/20 mb-6">
              <h3 className="font-serif text-lg tracking-wider text-[#0b2b2f]">Filters</h3>
              <button
                onClick={() => setIsMobileFiltersOpen(false)}
                className="p-1 cursor-pointer hover:text-[#14b8a6]"
              >
                <RiCloseLine className="w-6 h-6" />
              </button>
            </div>

            <div className="space-y-6 flex-1">

              {/* Search */}
              <div className="space-y-2">
                <label className="text-[10px] uppercase tracking-widest font-sans font-medium text-[#8b8070]">Search Keyword</label>
                <div className="flex items-center border border-[#8b8070]/30 px-3 py-2 bg-white rounded">
                  <RiSearchLine className="w-4 h-4 text-[#8b8070] mr-2" />
                  <input
                    type="text"
                    placeholder="e.g. Amber, Rose..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="bg-transparent border-none outline-none w-full text-xs font-sans"
                  />
                </div>
              </div>

              {/* Category */}
              <div className="space-y-2">
                <label className="text-[10px] uppercase tracking-widest font-sans font-medium text-[#8b8070]">Category</label>
                <div className="flex flex-wrap gap-2 text-xs font-sans">
                  {['All', 'Men', 'Women', 'Unisex'].map((cat) => (
                    <button
                      key={cat}
                      onClick={() => setSelectedCategory(cat)}
                      className={`px-3 py-1.5 border rounded cursor-pointer ${selectedCategory === cat
                        ? 'bg-[#0b2b2f] border-[#0b2b2f] text-white'
                        : 'border-[#8b8070]/40 text-[#8b8070]'
                        }`}
                    >
                      {cat}
                    </button>
                  ))}
                </div>
              </div>

              {/* Scent Family */}
              <div className="space-y-2">
                <label className="text-[10px] uppercase tracking-widest font-sans font-medium text-[#8b8070]">Scent Family</label>
                <div className="flex flex-wrap gap-2 text-xs font-sans">
                  {scentFamilies.map((family) => (
                    <button
                      key={family}
                      onClick={() => setSelectedFamily(family)}
                      className={`px-3 py-1.5 border rounded cursor-pointer ${selectedFamily === family
                        ? 'bg-[#0b2b2f] border-[#0b2b2f] text-white'
                        : 'border-[#8b8070]/40 text-[#8b8070]'
                        }`}
                    >
                      {family}
                    </button>
                  ))}
                </div>
              </div>

              {/* Price */}
              <div className="space-y-2">
                <div className="flex justify-between items-baseline">
                  <label className="text-[10px] uppercase tracking-widest font-sans font-medium text-[#8b8070]">Max Base Price</label>
                  <span className="text-xs font-bold text-[#0b2b2f]">₹{priceRange}</span>
                </div>
                <input
                  type="range"
                  min="500"
                  max="10000"
                  step="500"
                  value={priceRange}
                  onChange={(e) => setPriceRange(Number(e.target.value))}
                  className="w-full accent-[#14b8a6] bg-gray-200 h-1 rounded"
                />
              </div>

              {/* Rating */}
              <div className="space-y-2">
                <label className="text-[10px] uppercase tracking-widest font-sans font-medium text-[#8b8070]">Minimum Rating</label>
                <div className="flex flex-col gap-2 text-xs font-sans">
                  {[0, 4.6, 4.8, 4.9].map((rating) => (
                    <button
                      key={rating}
                      onClick={() => setMinRating(rating)}
                      className={`text-left py-1 cursor-pointer ${minRating === rating ? 'text-[#14b8a6] font-semibold' : 'text-[#8b8070]'
                        }`}
                    >
                      {rating === 0 ? 'All Ratings' : `${rating}★ & Above`}
                    </button>
                  ))}
                </div>
              </div>

            </div>

            <div className="pt-6 border-t border-[#8b8070]/20 mt-6 grid grid-cols-2 gap-4">
              <button
                onClick={() => {
                  resetFilters();
                  setIsMobileFiltersOpen(false);
                }}
                className="w-full py-2.5 border border-[#8b8070]/40 text-[#8b8070] text-xs uppercase tracking-widest font-sans font-medium"
              >
                Clear
              </button>
              <button
                onClick={() => setIsMobileFiltersOpen(false)}
                className="w-full py-2.5 bg-[#0b2b2f] text-white text-xs uppercase tracking-widest font-sans font-medium"
              >
                Apply
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
};

export default Shop;
