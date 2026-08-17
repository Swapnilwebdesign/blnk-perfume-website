import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

const CameraRig = ({ children }) => {
  const group = useRef();

  useFrame((state) => {
    // Subtle mouse interaction (Parallax)
    // Target rotation based on mouse coordinates (-1 to +1)
    const targetX = (state.pointer.x * Math.PI) / 10;
    const targetY = (state.pointer.y * Math.PI) / 10;

    // Smoothly interpolate current rotation to target rotation
    group.current.rotation.y = THREE.MathUtils.lerp(group.current.rotation.y, targetX, 0.05);
    group.current.rotation.x = THREE.MathUtils.lerp(group.current.rotation.x, -targetY, 0.05);
  });

  return <group ref={group}>{children}</group>;
};

export default CameraRig;
