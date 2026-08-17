import React, { useRef, useEffect, Component } from 'react';
import { useGLTF } from '@react-three/drei';
import { useFrame } from '@react-three/fiber';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

class ErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }
  static getDerivedStateFromError(error) {
    return { hasError: true };
  }
  render() {
    if (this.state.hasError) {
      return this.props.fallback;
    }
    return this.props.children;
  }
}

const GLTFModel = () => {
  const { scene } = useGLTF('/models/perfume-bottle.glb');
  return <primitive object={scene} scale={1.5} position={[0, 0, 0]} />;
};

const FallbackMesh = () => (
  <group position={[0, 0.5, 0]}> {/* Centered nicely */}
    {/* Bottle Body */}
    <mesh castShadow receiveShadow>
      <boxGeometry args={[1.2, 2.0, 0.8]} /> {/* Scaled down to prevent clipping on mobile */}
      <meshStandardMaterial
        color="#000000" // Premium Dark Glass #0b2b2f
        transparent={true}
        opacity={1}
        metalness={0.7}
        roughness={0.15}
      />
    </mesh>
    {/* Liquid Inside */}
    <mesh position={[0, -0.1, 0]}>
      <boxGeometry args={[1.0, 1.6, 0.6]} />
      <meshStandardMaterial
        color="#000000" // Teal liquid #114b51
        transparent={true}
        opacity={0.9}
        roughness={0.3}
      />
    </mesh>
    {/* Bottle Neck */}
    <mesh position={[0, 1.1, 0]} castShadow>
      <cylinderGeometry args={[0.15, 0.2, 0.3, 32]} />
      <meshStandardMaterial color="#c5a880" metalness={0.9} roughness={0.1} />
    </mesh>
    {/* Cap */}
    <mesh position={[0, 1.45, 0]} castShadow>
      <boxGeometry args={[0.6, 0.5, 0.6]} />
      <meshStandardMaterial color="#c5a880" metalness={0.8} roughness={0.2} />
    </mesh>
    {/* Label */}
    <mesh position={[0, 0, 0.41]}>
      <planeGeometry args={[0.7, 1.1]} />
      <meshStandardMaterial color="#faf8f5" metalness={0.1} roughness={0.2} />
    </mesh>
    {/* Label Inner Outline */}
    <mesh position={[0, 0, 0.415]}>
      <planeGeometry args={[0.6, 1.0]} />
      <meshStandardMaterial color="#c5a880" metalness={0.8} roughness={0.2} wireframe={true} />
    </mesh>
  </group>
);

const PerfumeBottle = () => {
  const bottleRef = useRef();
  const floatRef = useRef();

  // GSAP Scroll Animation
  useEffect(() => {
    if (!bottleRef.current) return;

    // Reset initial transforms
    bottleRef.current.rotation.y = 0;
    bottleRef.current.position.y = -0.8;
    bottleRef.current.scale.set(0.85, 0.85, 0.85); // Safe scale for mobile

    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: '#experience-section', // ID of the wrapper section
        start: 'top top',
        end: 'bottom bottom',
        scrub: 1.5, // Smooth scrubbing
      },
    });

    // 360 rotation on Y
    tl.to(bottleRef.current.rotation, {
      y: Math.PI * 2,
      ease: 'none',
      duration: 1,
    }, 0);

    tl.to(bottleRef.current.scale, {
      x: 1.0, // Scale up gracefully but not too huge
      y: 1.0,
      z: 1.0,
      ease: 'power1.inOut',
      duration: 0.5,
    }, 0);

    tl.to(bottleRef.current.scale, {
      x: 0.85,
      y: 0.85,
      z: 0.85,
      ease: 'power1.inOut',
      duration: 0.5,
    }, 0.5);

    tl.to(bottleRef.current.position, {
      y: -0.4, // Keep it within bounds
      ease: 'power1.inOut',
      duration: 0.5,
    }, 0);

    tl.to(bottleRef.current.position, {
      y: -0.8,
      ease: 'power1.inOut',
      duration: 0.5,
    }, 0.5);

    return () => {
      tl.kill();
    };
  }, []);

  // Subtle continuous floating
  useFrame((state) => {
    if (floatRef.current) {
      // Use sine wave on the inner group to prevent overwriting GSAP's outer group position
      floatRef.current.position.y = Math.sin(state.clock.elapsedTime * 2) * 0.05;
    }
  });

  return (
    <group ref={bottleRef}>
      <group ref={floatRef}>
        <FallbackMesh />
      </group>
    </group>
  );
};

export default PerfumeBottle;
