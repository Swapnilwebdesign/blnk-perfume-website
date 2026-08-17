import { useState, useRef, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion, useInView } from 'framer-motion';
import { RiShoppingBagLine, RiArrowRightSLine, RiArrowLeftSLine } from '@remixicon/react';
import { useCart } from '../context/CartContext';
import video1 from '../assets/vid1.mp4';
import video2 from '../assets/vid2.mp4';
import video3 from '../assets/vid3.mp4';
import video4 from '../assets/vid4.mp4';

// Map each product to a video + poster image
// Using video2.mp4 from assets for all cards (replace with individual product videos as needed)
const PRODUCT_VIDEOS = [
  {
    videoSrc: video1,
    poster: 'https://images.unsplash.com/photo-1541643600914-78b084683601?q=80&w=600&auto=format&fit=crop',
  },
  {
    videoSrc: video2,
    poster: 'https://images.unsplash.com/photo-1592945403244-b3fbafd7f539?q=80&w=600&auto=format&fit=crop',
  },
  {
    videoSrc: video3,
    poster: 'https://images.unsplash.com/photo-1523293182086-7651a899d37f?q=80&w=600&auto=format&fit=crop',
  },
  {
    videoSrc: video4,
    poster: 'https://images.unsplash.com/photo-1588405748373-122b2321bc31?q=80&w=600&auto=format&fit=crop',
  },
];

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

const VideoProductCard = ({ product, index }) => {
  const [isHovered, setIsHovered] = useState(false);
  const [videoError, setVideoError] = useState(false);
  const { addToCart } = useCart();

  const videoContainerRef = useRef(null);
  const videoRef = useRef(null);
  const isInView = useInView(videoContainerRef, { margin: "200px 0px" });

  useEffect(() => {
    if (videoRef.current) {
      if (isInView) {
        videoRef.current.play().catch(e => console.log("Video play failed:", e));
      } else {
        videoRef.current.pause();
      }
    }
  }, [isInView]);

  const videoData = PRODUCT_VIDEOS[index % PRODUCT_VIDEOS.length];
  const basePrice = product.sizes?.[0]?.price ?? 0;
  const topNotes = product.notes?.top?.join(', ') || product.scentFamily;

  const handleAddToCart = (e) => {
    e.preventDefault();
    e.stopPropagation();
    addToCart({
      id: product.id,
      name: product.name,
      price: basePrice,
      image: product.images[0],
      size: product.sizes?.[0]?.size ?? '50ml',
      scentFamily: product.scentFamily,
    });
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, delay: index * 0.1 }}
      className="group flex flex-col gap-3"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Video Card Container */}
      <div ref={videoContainerRef} className={`relative aspect-[4/5] my-10 w-full rounded-[2rem] overflow-hidden bg-gradient-to-br ${getGradient(product.scentFamily)} shadow-lg transition-transform duration-500 group-hover:-translate-y-1 border-2 border-[#F5F5DC]`}>

        {/* Video / Fallback Image */}
        <Link to={`/product/${product.slug}`} className="absolute inset-0 z-10">
          {!videoError ? (
            <video
              ref={videoRef}
              src={videoData.videoSrc}
              muted
              loop
              autoPlay
              playsInline
              preload="metadata"
              onError={() => setVideoError(true)}
              className="absolute inset-0 w-full h-full object-cover"
            />
          ) : (
            <img
              src={videoData.poster}
              alt={product.name}
              className="absolute inset-0 w-full h-full object-cover"
            />
          )}
        </Link>

      </div>
    </motion.div>
  );
};

import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Pagination, Autoplay } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';

const VideoShowcaseCards = ({ products }) => {
  const prevRef = useRef(null);
  const nextRef = useRef(null);

  // Pick first 4 products with isFeatured or isBestSeller for showcase
  const showcaseProducts = products
    .filter((p) => p.isFeatured || p.isBestSeller)
    .slice(0, 4);

  // If less than 4, pad with remaining products
  const padded = showcaseProducts.length >= 4
    ? showcaseProducts
    : [...showcaseProducts, ...products.filter(p => !showcaseProducts.includes(p))].slice(0, 4);

  return (
    <div className="relative px-2 group/swiper">
      <Swiper
        modules={[Navigation, Pagination, Autoplay]}
        spaceBetween={24}
        slidesPerView={1}
        navigation={{
          prevEl: prevRef.current,
          nextEl: nextRef.current,
        }}
        onBeforeInit={(swiper) => {
          swiper.params.navigation.prevEl = prevRef.current;
          swiper.params.navigation.nextEl = nextRef.current;
        }}
        pagination={{ clickable: true }}
        autoplay={{ delay: 6000, disableOnInteraction: false }}
        breakpoints={{
          480: { slidesPerView: 1.2 },
          768: { slidesPerView: 2.2 },
          1024: { slidesPerView: 4 }
        }}
        className="pb-16 video-swiper"
      >
        {padded.map((product, index) => (
          <SwiperSlide key={product.id}>
            <VideoProductCard product={product} index={index} />
          </SwiperSlide>
        ))}
      </Swiper>

      {/* Custom Nav Buttons */}
      <button
        ref={prevRef}
        className="custom-swiper-btn absolute left-0 top-1/2 -translate-y-1/2 z-50 w-12 h-12 rounded-full border border-[#c5a880] bg-[#0b2b2f]/80 backdrop-blur-md flex items-center justify-center transition-all duration-300 hover:bg-[#c5a880] hover:border-[#c5a880] group/btn cursor-pointer opacity-0 group-hover/swiper:opacity-100"
      >
        <RiArrowLeftSLine className="w-6 h-6 text-[#c5a880] group-hover/btn:text-[#0b2b2f] transition-colors" />
      </button>
      <button
        ref={nextRef}
        className="custom-swiper-btn absolute right-0 top-1/2 -translate-y-1/2 z-50 w-12 h-12 rounded-full border border-[#c5a880] bg-[#0b2b2f]/80 backdrop-blur-md flex items-center justify-center transition-all duration-300 hover:bg-[#c5a880] hover:border-[#c5a880] group/btn cursor-pointer opacity-0 group-hover/swiper:opacity-100"
      >
        <RiArrowRightSLine className="w-6 h-6 text-[#c5a880] group-hover/btn:text-[#0b2b2f] transition-colors" />
      </button>
    </div>
  );
};

export default VideoShowcaseCards;
