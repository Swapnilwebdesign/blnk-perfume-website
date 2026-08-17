import { useParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { mockProducts } from '../utils/mockData';
import ProductCard from '../components/ProductCard';
import { RiArrowRightLine } from '@remixicon/react';

const categoryMeta = {
  Men:     { headline: 'The Masculine Collection', sub: 'Commanding, deep, and seductive compositions for the discerning gentleman.', img: 'https://images.unsplash.com/photo-1523293182086-7651a899d37f?q=80&w=1600&auto=format&fit=crop' },
  Women:   { headline: 'The Feminine Collection', sub: 'Luminous, sensual, and floral expressions curated for the modern woman.', img: 'https://images.unsplash.com/photo-1616949755610-8c9bbc08f138?q=80&w=1600&auto=format&fit=crop' },
  Unisex:  { headline: 'The Unisex Collection', sub: 'Beyond boundaries. Transcendental scent journeys without gender constraints.', img: 'https://images.unsplash.com/photo-1594035910387-fea47794261f?q=80&w=1600&auto=format&fit=crop' },
  Oud:     { headline: 'The Oud Collection', sub: 'Precious resinous woods from the jungles of Cambodia and the Arabian Peninsula.', img: 'https://images.unsplash.com/photo-1588405748373-122b2321bc31?q=80&w=1600&auto=format&fit=crop' },
  Fresh:   { headline: 'The Fresh Collection', sub: 'Bright citrus zests and crisp marine accords for vibrant, spirited days.', img: 'https://images.unsplash.com/photo-1615655404746-8f0413b07842?q=80&w=1600&auto=format&fit=crop' },
  Woody:   { headline: 'The Woody Collection', sub: 'Earthy vetiver roots, cedar forests and warm sandalwood dunes.', img: 'https://images.unsplash.com/photo-1541643600914-78b084683601?q=80&w=1600&auto=format&fit=crop' },
  Floral:  { headline: 'The Floral Collection', sub: 'Velvety rose fields, jasmine-laced night air and powder-soft iris petals.', img: 'https://images.unsplash.com/photo-1592945403244-b3fbafd7f539?q=80&w=1600&auto=format&fit=crop' },
  Luxury:  { headline: 'The Luxury Collection', sub: 'Ultra-rare concentrated essences. The apex of Maison d\'Aura craftsmanship.', img: 'https://images.unsplash.com/photo-1594035910387-fea47794261f?q=80&w=1600&auto=format&fit=crop' },
};

const CategoryPage = () => {
  const { category } = useParams();
  const meta = categoryMeta[category];

  // Match by category name OR scent family
  const products = mockProducts.filter(
    (p) => p.category === category || p.scentFamily === category
  );

  return (
    <div className="bg-[#f5f0e6] min-h-screen">

      {/* Hero Banner */}
      <section className="relative h-[45vh] md:h-[55vh] flex items-end overflow-hidden bg-[#0b2b2f]">
        {meta?.img && (
          <>
            <motion.img
              src={meta.img}
              alt={category}
              className="absolute inset-0 w-full h-full object-cover opacity-35"
              initial={{ scale: 1.12 }}
              animate={{ scale: 1 }}
              transition={{ duration: 1.8, ease: [0.16, 1, 0.3, 1] }}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#0b2b2f] via-[#0b2b2f]/30 to-transparent" />
          </>
        )}

        <div className="relative z-10 max-w-7xl mx-auto px-4 md:px-8 pb-12 w-full">
          <nav className="flex items-center gap-2 text-[10px] uppercase tracking-widest font-sans text-white/40 mb-4">
            <Link to="/" className="hover:text-[#14b8a6] transition-colors">Home</Link>
            <RiArrowRightLine className="w-3 h-3" />
            <Link to="/shop" className="hover:text-[#14b8a6] transition-colors">Shop</Link>
            <RiArrowRightLine className="w-3 h-3" />
            <span className="text-white/80">{category}</span>
          </nav>

          <p className="text-[#c5a880] text-xs uppercase tracking-[0.35em] font-sans mb-3">
            Scent Family — {category}
          </p>
          <h1 className="font-serif text-4xl md:text-6xl font-light text-[#faf8f5] tracking-wide leading-tight m-0">
            {meta?.headline || `${category} Collection`}
          </h1>
          {meta?.sub && (
            <p className="text-sm text-white/60 font-sans font-light max-w-lg mt-3 leading-relaxed">
              {meta.sub}
            </p>
          )}
        </div>
      </section>

      {/* Products Grid */}
      <section className="max-w-7xl mx-auto px-4 md:px-8 py-16 md:py-20">

        <div className="flex justify-between items-baseline mb-10 pb-6 border-b border-[#8b8070]/15">
          <p className="text-xs text-[#8b8070] font-sans tracking-wider">
            <span className="font-semibold text-[#0b2b2f]">{products.length}</span> fragrances in this collection
          </p>
          <Link to="/shop" className="text-xs uppercase tracking-widest font-sans text-[#0b2b2f] hover:text-[#14b8a6] transition-colors group flex items-center gap-1">
            View All Scents <RiArrowRightLine className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>

        {products.length === 0 ? (
          <div className="text-center py-24">
            <h2 className="font-serif text-2xl text-[#8b8070] font-light mb-4">
              No Fragrances Found in "{category}"
            </h2>
            <p className="text-sm text-[#8b8070] font-sans mb-8">
              This collection may be coming soon. Explore our full range below.
            </p>
            <Link
              to="/shop"
              className="px-8 py-3.5 bg-[#0b2b2f] text-white hover:bg-[#14b8a6] text-xs uppercase tracking-widest font-sans transition-colors"
            >
              Back to Shop
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
            {products.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        )}
      </section>
    </div>
  );
};

export default CategoryPage;
