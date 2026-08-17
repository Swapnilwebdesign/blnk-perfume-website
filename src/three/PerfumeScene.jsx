import { Suspense, useRef, useEffect } from 'react';
import { Canvas } from '@react-three/fiber';
import { Html, useProgress } from '@react-three/drei';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

import PerfumeBottle from './PerfumeBottle';
import CameraRig from './CameraRig';
import Lights from './Lights';

gsap.registerPlugin(ScrollTrigger);

// Premium Loading Indicator
const Loader = () => {
  const { progress } = useProgress();
  return (
    <Html center>
      <div className="flex flex-col items-center justify-center space-y-4">
        <div className="w-12 h-12 border-2 border-[#14b8a6] border-t-transparent rounded-full animate-spin"></div>
        <p className="text-[10px] text-[#c5a880] uppercase tracking-[0.3em] font-sans whitespace-nowrap">
          Preparing Essences {progress.toFixed(0)}%
        </p>
      </div>
    </Html>
  );
};

const PerfumeScene = () => {
  const containerRef = useRef(null);
  const notesRef = useRef([]);

  // GSAP for HTML Fragrance Notes
  useEffect(() => {
    if (!containerRef.current || notesRef.current.length === 0) return;

    // Reset notes
    gsap.set(notesRef.current, { opacity: 0, y: 50 });

    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: '#experience-section',
        start: 'top top',
        end: 'bottom bottom',
        scrub: 1, // Smooth scrubbing
      },
    });

    // Animate each note in sequence as user scrolls
    notesRef.current.forEach((note, index) => {
      // Calculate stagger based on index to space them out during scroll
      const staggerTime = index * 0.3;

      tl.to(
        note,
        {
          opacity: 1,
          y: 0,
          duration: 0.2,
          ease: 'power2.out',
        },
        staggerTime
      );

      // Fade out before the next one
      if (index < notesRef.current.length - 1) {
        tl.to(
          note,
          {
            opacity: 0,
            y: -50,
            duration: 0.2,
            ease: 'power2.in',
          },
          staggerTime + 0.25
        );
      }
    });

    return () => {
      tl.kill();
    };
  }, []);

  return (
    // The wrapper section needs to be tall enough to allow scrolling over time.
    <section id="experience-section" ref={containerRef} className="relative w-full bg-[#f5f0e6]" style={{ height: '300vh' }}>

      {/* Sticky Canvas Container */}
      <div 
        className="sticky top-0 left-0 w-full h-screen overflow-hidden bg-[#f5f0e6]"
      >

        {/* 3D Canvas */}
        <Canvas
          shadows
          dpr={[1, 1.5]} // Optimize for mobile (pixel ratio 1 to 1.5 max)
          camera={{ position: [0, 0, 5], fov: 45 }}
          gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
          className="z-0"
        >
          <CameraRig>
            <Suspense fallback={<Loader />}>
              <Lights />
              <PerfumeBottle />
            </Suspense>
          </CameraRig>
        </Canvas>

        {/* HTML Overlays (Fragrance Notes) */}
        <div className="absolute inset-0 pointer-events-none z-10 flex flex-col justify-center max-w-7xl mx-auto px-4 md:px-8">

          <div className="relative w-full h-full">
            {/* Top Notes */}
            <div
              ref={(el) => (notesRef.current[0] = el)}
              className="absolute top-[20%] left-4 md:left-12 space-y-2 opacity-0"
            >
              <h4 className="text-[10px] text-[#c5a880] uppercase tracking-[0.4em] font-sans">Top Notes</h4>
              <div className="h-[1px] w-16 bg-[#c5a880]/30" />
              <ul className="text-xl md:text-2xl font-serif text-[#0b2b2f] font-light space-y-1">
                <li>Bergamot</li>
                <li>Lemon</li>
                <li>Pink Pepper</li>
              </ul>
            </div>

            {/* Heart Notes */}
            <div
              ref={(el) => (notesRef.current[1] = el)}
              className="absolute top-[50%] -translate-y-1/2 right-4 md:right-12 space-y-2 text-right opacity-0"
            >
              <h4 className="text-[10px] text-[#c5a880] uppercase tracking-[0.4em] font-sans">Heart Notes</h4>
              <div className="h-[1px] w-16 bg-[#c5a880]/30 ml-auto" />
              <ul className="text-xl md:text-2xl font-serif text-[#0b2b2f] font-light space-y-1">
                <li>Rose</li>
                <li>Jasmine</li>
                <li>Lavender</li>
              </ul>
            </div>

            {/* Base Notes */}
            <div
              ref={(el) => (notesRef.current[2] = el)}
              className="absolute bottom-[20%] left-4 md:left-12 space-y-2 opacity-0"
            >
              <h4 className="text-[10px] text-[#c5a880] uppercase tracking-[0.4em] font-sans">Base Notes</h4>
              <div className="h-[1px] w-16 bg-[#c5a880]/30" />
              <ul className="text-xl md:text-2xl font-serif text-[#0b2b2f] font-light space-y-1">
                <li>Vanilla</li>
                <li>Amber</li>
                <li>Musk</li>
              </ul>
            </div>
          </div>

        </div>

        {/* Scroll Indicator */}
        {/* <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 pointer-events-none opacity-60">
          <span className="text-[9px] text-white uppercase tracking-widest font-sans">Scroll to Explore</span>
          <div className="w-[1px] h-8 bg-white/30" />
        </div> */}

      </div>
    </section>
  );
};

export default PerfumeScene;
