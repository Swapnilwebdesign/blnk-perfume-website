import { ContactShadows } from '@react-three/drei';

const Lights = () => {
  return (
    <>
      <ambientLight intensity={0.5} />
      
      {/* Key Light */}
      <directionalLight
        position={[5, 10, 5]}
        intensity={1.5}
        castShadow
        shadow-mapSize-width={1024}
        shadow-mapSize-height={1024}
        shadow-camera-far={20}
        shadow-camera-left={-10}
        shadow-camera-right={10}
        shadow-camera-top={10}
        shadow-camera-bottom={-10}
      />
      
      {/* Fill Light */}
      <directionalLight position={[-5, 5, -5]} intensity={0.5} />

      {/* Rim Light for highlighting the glass edges */}
      <directionalLight position={[0, 5, -8]} intensity={1.2} color="#faf8f5" />

      {/* Colored point lights to simulate luxurious glass highlights and reflections */}
      <pointLight position={[3, 3, 3]} intensity={1.5} color="#c5a880" />
      <pointLight position={[-3, -1, 3]} intensity={1.2} color="#114b51" />
      <pointLight position={[0, 2, 4]} intensity={0.8} color="#faf8f5" />

      {/* Premium contact shadows directly beneath the bottle */}
      <ContactShadows
        position={[0, -1.5, 0]}
        opacity={0.6}
        scale={10}
        blur={2.5}
        far={4}
        resolution={512}
        color="#0b2b2f"
      />
    </>
  );
};

export default Lights;
