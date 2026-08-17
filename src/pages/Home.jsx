import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Pagination, Autoplay } from 'swiper/modules';

import video from "../assets/heroBG.mp4"

// Swiper styles
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';

import { mockProducts } from '../utils/mockData';
import ProductCard from '../components/ProductCard';
import VideoShowcaseCards from '../components/VideoShowcaseCards';
import PerfumeScene from '../three/PerfumeScene';
import FAQ from '../components/FAQ';
import { RiMailSendLine, RiArrowRightLine } from '@remixicon/react';

const Home = () => {
  const featuredProducts = mockProducts.filter((p) => p.isFeatured);
  const bestSellers = mockProducts.filter((p) => p.isBestSeller);

  const categoryBlocks = [
    { name: 'Men', desc: 'Powerful & Sophisticated', img: 'https://i.pinimg.com/736x/fb/d1/14/fbd1146f7b16cd9285af8cf4f01ef87c.jpg', path: '/category/Men' },
    { name: 'Women', desc: 'Elegant & Intimate', img: 'https://i.pinimg.com/736x/3f/6f/31/3f6f310b557932dff54106513a17785b.jpg', path: '/category/Women' },
    { name: 'Unisex', desc: 'Balanced & Transcendental', img: 'https://i.pinimg.com/1200x/80/5f/d3/805fd38485fa4ba39da8b0d6354c7fb9.jpg', path: '/category/Unisex' },
    { name: 'Oud', desc: 'Rare & Captivating Resin', img: 'https://i.pinimg.com/736x/a2/6e/1c/a26e1ce06134841363f39370f0098d58.jpg', path: '/category/Oud' },
    { name: 'Fresh', desc: 'Vibrant Citrus & Marine', img: 'https://i.pinimg.com/1200x/11/07/1f/11071ff82a0c3d80f3374032f05574d7.jpg', path: '/category/Fresh' },
    { name: 'Woody', desc: 'Earthy Cedar & Sandalwood', img: 'https://i.pinimg.com/736x/f9/a9/e4/f9a9e4de0923258cd9f5107bf744d102.jpg', path: '/category/Woody' },
    { name: 'Floral', desc: 'Blossoming Velvet Petals', img: 'https://i.pinimg.com/736x/88/53/80/885380f1581a7c13aa19b4d8f77d2aa6.jpg', path: '/category/Floral' },
    { name: 'Luxury', desc: 'Intense Haute Custom Oud', img: 'https://i.pinimg.com/736x/e5/21/38/e521380b30e77c2995f6f15d0ba76da1.jpg', path: '/category/Luxury' }
  ];

  return (
    <div className="w-full">
      {/* 1. Cinematic Hero Section */}
      <section className="relative w-full h-screen overflow-hidden flex items-center bg-[#050505]">

        {/* Background Video with Premium Image Fallback */}
        <div className="absolute inset-0 z-0">
          <video
            autoPlay
            loop
            muted
            playsInline
            preload="metadata"
            className="w-full h-full object-cover opacity-70 scale-105"
            // Fallback poster/image styling is handled via background image CSS behind the video
            poster="https://images.unsplash.com/photo-1594035910387-fea47794261f?q=80&w=1600&auto=format&fit=crop"
          >
            <source src={video} type="video/mp4" />
          </video>
          {/* Deep Teal Luxury Overlay */}
          <div className="absolute inset-0 " />
        </div>

        {/* Hero Content */}
        <div className="relative z-10 max-w-7xl mx-auto px-4 md:px-8 w-full text-white pt-20">
          <div className="max-w-2xl space-y-6">
            <motion.p
              className="text-[#c5a880] text-xs md:text-sm uppercase tracking-[0.5em] font-sans"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, ease: 'easeOut' }}
            >
              BLNK
            </motion.p>

            <motion.h1
              className="text-5xl md:text-7xl font-serif font-bold tracking-wide text-[#f5f0e6] leading-[1.1] md:leading-[1.05]"
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1.2, delay: 0.2, ease: 'easeOut' }}
            >
              The Royal <br />
              <span className="font-serif text-[#c5a880]">Essence of India</span>
            </motion.h1>

            <motion.p
              className="text-sm md:text-base text-white/70 font-sans font-light leading-relaxed max-w-lg"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1.2, delay: 0.4, ease: 'easeOut' }}
            >
              Indulge in rare botanical essences and precious oud formulations created for the true olfactory pioneer. Hand-blended, bottled, and sealed in Kannauj, India.
            </motion.p>

            <motion.div
              className="flex flex-wrap gap-4 pt-4"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1.2, delay: 0.6, ease: 'easeOut' }}
            >
              <Link
                to="/shop"
                className="px-8 py-4 bg-[#c5a880] hover:bg-[#0B2B2F] active:bg-[#0B2B2F] text-[#000000] hover:text-[#0b2b2f] hover:text-white active:text-white text-xs uppercase tracking-widest font-sans font-medium transition-all duration-300q shadow-xl cursor-pointer"
              >
                Shop Now
              </Link>
              <a
                href="#experience"
                className="px-8 py-4 border border-white/60 hover:border-[#0B2B2F] hover:bg-white/10 active:border-[#0B2B2F] active:bg-white/10 text-white text-xs uppercase tracking-widest font-sans font-medium transition-all duration-300 cursor-pointer"
              >
                Explore Scent
              </a>
            </motion.div>
          </div>
        </div>

        {/* Scroll Indicator */}
        {/* <div className="absolute bottom-10 left-1/2 transform -translate-x-1/2 flex flex-col items-center gap-2 text-white/50 text-[10px] uppercase tracking-widest font-sans z-10 animate-bounce">
          <span>Scroll Down</span>
          <div className="w-[1px] h-8 bg-white/30" />
        </div> */}
      </section>

      {/* 2. Featured Collection */}
      <section className="py-20 md:py-28 bg-[#faf8f5]">
        <div className="max-w-7xl mx-auto px-4 md:px-8">

          <div className="flex flex-col md:flex-row justify-between items-baseline mb-12 md:mb-16">
            <div>
              <p className="text-[#8b8070] text-xs uppercase tracking-[0.3em] font-sans mb-2">Curated Selections</p>
              <h2 className="text-2xl md:text-4xl text-[#0b2b2f] tracking-wide font-serif font-bold">
                THE ROYAL COLLECTION
              </h2>
            </div>
            <Link
              to="/shop"
              className="group text-xs uppercase tracking-widest text-[#0b2b2f] hover:text-[#14b8a6] font-sans font-medium flex items-center gap-1 mt-4 md:mt-0 transition-colors"
            >
              Explore Full Collection <RiArrowRightLine className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>

          {/* Swiper.js Slider */}
          <div className="relative px-2">
            <Swiper
              modules={[Navigation, Pagination, Autoplay]}
              spaceBetween={24}
              slidesPerView={1}
              navigation
              pagination={{ clickable: true }}
              autoplay={{ delay: 5000, disableOnInteraction: false }}
              breakpoints={{
                480: { slidesPerView: 1.5 },
                768: { slidesPerView: 2.5 },
                1024: { slidesPerView: 4 }
              }}
              className="pb-16"
            >
              {featuredProducts.map((product) => (
                <SwiperSlide key={product.id}>
                  <ProductCard product={product} />
                </SwiperSlide>
              ))}
            </Swiper>
          </div>

        </div>
      </section>

      {/* VIDEO SHOWCASE SECTION */}
      <section className="py-20 md:py-28 bg-[#0b2b2f] overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 md:px-8">

          {/* Heading */}
          <div className="text-center max-w-2xl mx-auto mb-14 space-y-3">
            <p className="text-[#c5a880] text-xs uppercase tracking-[0.4em] font-sans">Sensory Immersion</p>
            <h2 className="text-2xl md:text-4xl font-serif font-bold text-[#faf8f5] uppercase tracking-wide">
              See the <span className=" text-[#c5a880]">Signature</span>
            </h2>
            <p className="text-sm font-sans font-light text-white/55 leading-relaxed">
              Each fragrance is a world of its own. Witness the art of scent in motion.
            </p>
          </div>

          {/* Video Cards Grid */}
          <VideoShowcaseCards products={mockProducts} />

        </div>
      </section>

      {/* 3. 3D Experience Section */}
      <PerfumeScene />


      {/* 4. Fragrance Story Section */}
      <section className="py-20 md:py-32 bg-[#f5f0e6] overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 md:gap-16 items-center">

            {/* Left Column: Editorial Text */}
            <div className="lg:col-span-5 space-y-6 md:pr-6">
              <p className="text-[#8b8070] text-xs uppercase tracking-[0.3em] font-sans">
                The Heritage Craft
              </p>

              <h2 className="text-4xl md:text-5xl font-serif font-bold text-[#0b2b2f] tracking-wide leading-tight">
                A Symphony of <br />
                <span className="text-[#c5a880]">Rare Essences</span>
              </h2>

              <p className="text-sm md:text-base font-sans font-light text-[#8b8070] leading-relaxed">
                BLNK fragrances are composed using precious ingredients harvested under strict ethical guidelines. From the blooming rose fields of Kannauj to the deep jungles of Assam, our master perfumers distill nature’s finest secrets.
              </p>

              <p className="text-xs md:text-sm font-sans font-light italic text-[#0b2b2f]/80 leading-relaxed border-l-2 border-[#c5a880] pl-4">
                "We do not just create fragrances. We bottle the royal heritage of India, preserving it as a lingering, golden signature." <br />
                <span className="text-[10px] not-italic uppercase tracking-widest text-[#8b8070] font-sans font-medium block mt-2">
                  — Team BLNK
                </span>
              </p>

              <div className="pt-4">
                <Link
                  to="/about"
                  className="px-8 py-3.5 border border-[#0b2b2f] hover:border-[#14b8a6] hover:bg-[#0b2b2f] hover:text-white text-[#0b2b2f] text-xs uppercase tracking-widest font-sans font-medium transition-all duration-500 cursor-pointer"
                >
                  Our Philosophy
                </Link>
              </div>
            </div>

            {/* Right Column: Parallax Image Panel */}
            <div className="lg:col-span-7 relative flex justify-center">
              <div className="relative w-full max-w-lg aspect-[3/3] overflow-hidden border border-[#8b8070]/20 shadow-2xl">
                <motion.img
                  src="https://images.unsplash.com/photo-1658647362351-e4bc75c66cfd?fm=jpg&q=60&w=3000&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
                  alt="Crafting luxury perfume ingredients"
                  loading="lazy"
                  className="w-full h-full object-cover"
                  initial={{ scale: 1.15 }}
                  whileInView={{ scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 1.5, ease: [0.16, 1, 0.3, 1] }}
                />
                <div className="absolute inset-0 bg-[#0b2b2f]/10" />
              </div>

              {/* Overlapping small detail image */}
              <div className="absolute bottom-[-40px] left-[-30px] hidden md:block w-48 aspect-[3/4] overflow-hidden border-4 border-[#f5f0e6] shadow-xl">
                <img
                  src="https://images.unsplash.com/photo-1733660227083-12b78ad0073d?fm=jpg&q=60&w=3000&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
                  alt="Perfume bottle close up"
                  loading="lazy"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* 5. Best Sellers Section (Carousel) */}
      <section className="py-20 md:py-28 bg-[#faf8f5] border-t border-[#8b8070]/10">
        <div className="max-w-7xl mx-auto px-4 md:px-8">

          <div className="flex flex-col md:flex-row justify-between items-baseline mb-12">
            <div>
              <p className="text-[#8b8070] text-xs uppercase tracking-[0.3em] font-sans mb-2">Bespoke Masterpieces</p>
              <h2 className="text-2xl md:text-3xl text-[#0b2b2f] tracking-wide font-serif font-bold">
                OUR BEST SELLERS
              </h2>
            </div>
          </div>

          {/* Swiper.js Slider */}
          <div className="relative px-2">
            <Swiper
              modules={[Navigation, Pagination, Autoplay]}
              spaceBetween={24}
              slidesPerView={1}
              navigation
              pagination={{ clickable: true }}
              autoplay={{ delay: 5000, disableOnInteraction: false }}
              breakpoints={{
                480: { slidesPerView: 1.5 },
                768: { slidesPerView: 2.5 },
                1024: { slidesPerView: 4 }
              }}
              className="pb-16"
            >
              {bestSellers.map((product) => (
                <SwiperSlide key={product.id}>
                  <ProductCard product={product} />
                </SwiperSlide>
              ))}
            </Swiper>
          </div>

        </div>
      </section>

      {/* 6. Scent Families Grid */}
      <section className="py-20 md:py-28 bg-[#0b2b2f] text-white">
        <div className="max-w-7xl mx-auto px-4 md:px-8">

          <div className="text-center max-w-xl mx-auto mb-16 space-y-3">
            <p className="text-[#c5a880] text-xs uppercase tracking-[0.3em] font-sans">Olfactory Profiles</p>
            <h2 className="text-2xl md:text-3xl font-serif font-bold tracking-wide text-[#faf8f5]">
              CATEGORIES & CONCENTRATIONS
            </h2>
            <div className="h-[1px] w-24 bg-[#c5a880]/30 mx-auto" />
          </div>

          <Swiper
            modules={[Autoplay]}
            spaceBetween={16}
            slidesPerView={2}
            loop={true}
            autoplay={{ delay: 3000, disableOnInteraction: false }}
            breakpoints={{
              640: { slidesPerView: 2, spaceBetween: 16 },
              768: { slidesPerView: 3, spaceBetween: 20 },
              1024: { slidesPerView: 4, spaceBetween: 24 },
            }}
            className="w-full"
          >
            {categoryBlocks.map((block) => (
              <SwiperSlide key={block.name}>
                <Link
                  to={block.path}
                  className="group relative aspect-[4/5] overflow-hidden rounded-[2rem] flex flex-col justify-end cursor-pointer shadow-lg hover:shadow-2xl transition-shadow duration-500 block"
                >
                  {/* Background Image */}
                  <img
                    src={block.img}
                    alt={block.name}
                    loading="lazy"
                    className="absolute inset-0 w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 ease-[0.16,1,0.3,1]"
                  />
                  {/* Overlay shadow */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />

                  {/* Content - glassmorphism bottom label */}
                  <div className="relative z-10 m-3">
                    <div className="bg-white/15 backdrop-blur-md border border-white/25 rounded-2xl px-4 py-3 text-center group-hover:bg-white/25 transition-colors duration-500">
                      <h3 className="font-serif text-lg md:text-xl text-white tracking-wide font-bold">
                        {block.name}
                      </h3>
                      <p className="text-[9px] md:text-[10px] text-white/80 uppercase tracking-widest font-sans font-medium mt-0.5">
                        {block.desc}
                      </p>
                    </div>
                  </div>
                </Link>
              </SwiperSlide>
            ))}
          </Swiper>

        </div>
      </section>

      {/* 7. Brand Story (More Than A Fragrance) */}
      <section className="py-20 md:py-32 bg-[#f5f0e6]">
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">

            {/* Image Box */}
            <div className="order-2 lg:order-1 relative aspect-[1/1] lg:aspect-[3/3] w-full overflow-hidden border border-[#8b8070]/25 shadow-xl">
              <img
                src="https://i.pinimg.com/736x/8d/ff/70/8dff706c80956efd08ebd34c728764bb.jpg"
                alt="BLNK artistic layout"
                loading="lazy"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-[#0b2b2f]/5" />
            </div>

            {/* Text Box */}
            <div className="order-1 lg:order-2 space-y-6">
              <p className="text-[#8b8070] text-xs uppercase tracking-[0.3em] font-sans">
                MORE THAN A FRAGRANCE
              </p>

              <h2 className="text-4xl md:text-5xl font-serif font-bold text-[#0b2b2f] tracking-wide leading-tight">
                A New Fragrance, <br />
                <span className=" text-[#c5a880]">Rooted in India</span>
              </h2>

              <p className="text-sm md:text-base font-sans font-light text-[#8b8070] leading-relaxed">
                BLNK was created with a simple idea — to make fragrances that feel personal, modern and easy to remember.</p>

              <p className="text-sm md:text-base font-sans font-light text-[#8b8070] leading-relaxed">
                Inspired by India’s rich fragrance culture and made for today, we bring together familiar notes with a contemporary approach. Every BLNK scent is designed to have its own character, while still feeling effortless to wear.</p>

              <div className="pt-4 flex items-center gap-8">
                <div>
                  <h4 className="font-serif text-3xl text-[#0b2b2f]">01</h4>
                  <p className="text-[10px] uppercase font-sans tracking-widest text-[#8b8070] mt-1">NEW FRAGRANCE HOUSE</p>
                </div>
                <div className="h-10 w-[1px] bg-[#8b8070]/20" />
                <div>
                  <h4 className="font-serif text-3xl text-[#0b2b2f]">100%</h4>
                  <p className="text-[10px] uppercase font-sans tracking-widest text-[#8b8070] mt-1">INDIAN ROOTS</p>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* 8. FAQ Section */}
      <FAQ />

      {/* 9. Newsletter Section */}
      <section className="py-20 md:py-24 bg-[#0b2b2f] text-white border-t border-[#dfd8cb]/10">
        <div className="max-w-5xl mx-auto px-4 md:px-8 text-center space-y-6">
          <p className="text-[#c5a880] text-xs uppercase tracking-[0.4em] font-sans">The Correspondence</p>
          <h2 className="text-2xl md:text-4xl font-serif font-bold tracking-wide text-[#faf8f5]">
            JOIN OUR ROYAL CLUB
          </h2>
          <p className="text-sm font-sans font-light text-[#b3aa9d] max-w-lg mx-auto leading-relaxed">
            Gain early privileges to limited olfactory batch releases, private flagship events, and bespoke consultations with our master perfumers.
          </p>

          <div className="max-w-md mx-auto pt-4">
            <form className="flex border-b border-[#faf8f5]/20 focus-within:border-[#14b8a6] transition-colors pb-2">
              <input
                type="email"
                placeholder="Enter your email address"
                className="bg-transparent border-none outline-none w-full text-sm font-sans text-white placeholder-white/30 tracking-wider text-center"
                required
              />
              <button
                type="submit"
                className="text-xs uppercase tracking-widest font-sans font-semibold text-[#c5a880] hover:text-[#14b8a6] transition-colors cursor-pointer whitespace-nowrap px-4"
              >
                Subscribe
              </button>
            </form>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
