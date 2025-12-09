import React, { useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls, PerspectiveCamera, ContactShadows } from '@react-three/drei';
import * as THREE from 'three';

// Extend JSX.IntrinsicElements to include React Three Fiber elements
// Augmenting 'react' module to support newer React types where JSX is namespaced
declare module 'react' {
  namespace JSX {
    interface IntrinsicElements {
      group: any;
      mesh: any;
      cylinderGeometry: any;
      meshStandardMaterial: any;
      boxGeometry: any;
      sphereGeometry: any;
      ambientLight: any;
      spotLight: any;
    }
  }
}

// Augmenting global JSX namespace for older types or global usage
declare global {
  namespace JSX {
    interface IntrinsicElements {
      group: any;
      mesh: any;
      cylinderGeometry: any;
      meshStandardMaterial: any;
      boxGeometry: any;
      sphereGeometry: any;
      ambientLight: any;
      spotLight: any;
    }
  }
}

const Propeller = ({ position, clockwise = true, color }: { position: [number, number, number], clockwise?: boolean, color: string }) => {
  const ref = useRef<THREE.Group>(null);
  
  useFrame((state, delta) => {
    if (ref.current) {
      // Rotation douces des hélices (plus lent qu'avant)
      ref.current.rotation.y += delta * 15 * (clockwise ? 1 : -1);
    }
  });

  return (
    <group position={position} ref={ref}>
      {/* Moteur Bell */}
      <mesh position={[0, 0.1, 0]}>
        <cylinderGeometry args={[0.3, 0.3, 0.3, 16]} />
        <meshStandardMaterial color="#111" metalness={0.8} roughness={0.2} />
      </mesh>
      {/* Hélices */}
      <group position={[0, 0.25, 0]}>
        <mesh>
          <boxGeometry args={[3.5, 0.02, 0.4]} />
          <meshStandardMaterial color={color} transparent opacity={0.6} emissive={color} emissiveIntensity={0.2} />
        </mesh>
        <mesh rotation={[0, Math.PI / 2, 0]}>
          <boxGeometry args={[3.5, 0.02, 0.4]} />
          <meshStandardMaterial color={color} transparent opacity={0.6} emissive={color} emissiveIntensity={0.2} />
        </mesh>
      </group>
    </group>
  );
};

const DroneModel = ({ accentColor }: { accentColor: string }) => {
  const group = useRef<THREE.Group>(null);
  
  useFrame((state) => {
    if (group.current) {
      // Animation de "respiration" (Hover)
      group.current.position.y = Math.sin(state.clock.elapsedTime * 1.5) * 0.15;
      // Légère oscillation
      group.current.rotation.z = Math.sin(state.clock.elapsedTime * 0.5) * 0.02;
      group.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.3) * 0.02;
    }
  });

  return (
    <group ref={group}>
      {/* --- CORPS CENTRAL --- */}
      {/* Bottom Plate */}
      <mesh position={[0, -0.1, 0]}>
        <boxGeometry args={[1.5, 0.1, 4]} />
        <meshStandardMaterial color="#1a1a1a" roughness={0.5} />
      </mesh>
      {/* Top Plate */}
      <mesh position={[0, 0.4, 0]}>
        <boxGeometry args={[1.5, 0.1, 3]} />
        <meshStandardMaterial color="#1a1a1a" roughness={0.5} />
      </mesh>
      {/* Standoffs (x4) */}
      <mesh position={[0.6, 0.15, 1.4]}>
         <cylinderGeometry args={[0.05, 0.05, 0.4]} />
         <meshStandardMaterial color={accentColor} metalness={1} />
      </mesh>
      <mesh position={[-0.6, 0.15, 1.4]}>
         <cylinderGeometry args={[0.05, 0.05, 0.4]} />
         <meshStandardMaterial color={accentColor} metalness={1} />
      </mesh>
      <mesh position={[0.6, 0.15, -1.4]}>
         <cylinderGeometry args={[0.05, 0.05, 0.4]} />
         <meshStandardMaterial color={accentColor} metalness={1} />
      </mesh>
      <mesh position={[-0.6, 0.15, -1.4]}>
         <cylinderGeometry args={[0.05, 0.05, 0.4]} />
         <meshStandardMaterial color={accentColor} metalness={1} />
      </mesh>

      {/* --- BRAS (ARMS) --- */}
      <group>
         {/* Front Left */}
         <mesh position={[-1.6, 0, -1.6]} rotation={[0, Math.PI / 4, 0]}>
            <boxGeometry args={[4.5, 0.15, 0.5]} />
            <meshStandardMaterial color="#222" />
         </mesh>
         {/* Front Right */}
         <mesh position={[1.6, 0, -1.6]} rotation={[0, -Math.PI / 4, 0]}>
            <boxGeometry args={[4.5, 0.15, 0.5]} />
            <meshStandardMaterial color="#222" />
         </mesh>
          {/* Back Left */}
         <mesh position={[-1.6, 0, 1.6]} rotation={[0, -Math.PI / 4, 0]}>
            <boxGeometry args={[4.5, 0.15, 0.5]} />
            <meshStandardMaterial color="#222" />
         </mesh>
         {/* Back Right */}
         <mesh position={[1.6, 0, 1.6]} rotation={[0, Math.PI / 4, 0]}>
            <boxGeometry args={[4.5, 0.15, 0.5]} />
            <meshStandardMaterial color="#222" />
         </mesh>
      </group>

      {/* --- HÉLICES --- */}
      <Propeller position={[-3, 0.2, -3]} clockwise={false} color={accentColor} />
      <Propeller position={[3, 0.2, -3]} clockwise={true} color={accentColor} />
      <Propeller position={[-3, 0.2, 3]} clockwise={true} color={accentColor} />
      <Propeller position={[3, 0.2, 3]} clockwise={false} color={accentColor} />

      {/* --- CAMERA FPV --- */}
      <group position={[0, 0.25, -1.8]}>
        {/* Corps Camera */}
        <mesh rotation={[0.2, 0, 0]}>
           <boxGeometry args={[0.7, 0.6, 0.5]} />
           <meshStandardMaterial color="#333" />
        </mesh>
        {/* Lens */}
        <mesh position={[0, 0, -0.3]} rotation={[1.7, 0, 0]}>
           <cylinderGeometry args={[0.25, 0.25, 0.2, 16]} />
           <meshStandardMaterial color="#111" metalness={0.9} roughness={0.1} />
        </mesh>
        {/* Lens Glass */}
        <mesh position={[0, 0, -0.41]} rotation={[1.7, 0, 0]}>
            <cylinderGeometry args={[0.15, 0.15, 0.05]} />
            <meshStandardMaterial color={accentColor} emissive={accentColor} emissiveIntensity={0.8} />
        </mesh>
      </group>

      {/* --- BATTERIE (LIPO) --- */}
      <group position={[0, 0.8, 0]}>
          <mesh>
            <boxGeometry args={[1.4, 0.6, 2.8]} />
            <meshStandardMaterial color="#111" />
          </mesh>
          <mesh position={[0, 0, 0]} scale={[1.05, 1.05, 0.3]}>
             <boxGeometry args={[1.4, 0.6, 2.8]} />
             <meshStandardMaterial color="#ffcc00" />
          </mesh>
          {/* Strap */}
          <mesh position={[0, 0.1, 0]}>
              <boxGeometry args={[1.5, 0.7, 0.4]} />
              <meshStandardMaterial color={accentColor} />
          </mesh>
      </group>
      
      {/* --- ANTENNE (VTX) --- */}
      <group position={[0, 0.4, 1.8]} rotation={[-0.5, 0, 0]}>
          <mesh position={[0, 0.5, 0]}>
             <cylinderGeometry args={[0.08, 0.08, 1]} />
             <meshStandardMaterial color="#222" />
          </mesh>
          <mesh position={[0, 1.1, 0]}>
             <sphereGeometry args={[0.25]} />
             <meshStandardMaterial color="#900" roughness={0.3} />
          </mesh>
      </group>

      {/* --- CAPACITOR --- */}
       <mesh position={[0.5, 0.2, -0.5]} rotation={[0, 0, 1.57]}>
          <cylinderGeometry args={[0.15, 0.15, 0.4]} />
          <meshStandardMaterial color="#333" metalness={0.8} />
       </mesh>

    </group>
  );
};

export default function DroneScene({ accentColor = '#00f0ff' }: { accentColor?: string }) {
  return (
    <Canvas 
        className="w-full h-full" 
        gl={{ alpha: true, antialias: true }} 
        dpr={[1, 2]}
    >
       <PerspectiveCamera makeDefault position={[5, 4, 5]} fov={50} />
       <OrbitControls 
          enableZoom={true} 
          enablePan={false} 
          autoRotate 
          autoRotateSpeed={2}
          maxPolarAngle={Math.PI / 1.5}
          minPolarAngle={Math.PI / 3}
       />
       
       <ambientLight intensity={0.5} />
       <spotLight position={[10, 10, 10]} angle={0.25} penumbra={1} intensity={1.5} color="white" />
       <spotLight position={[-10, 5, -10]} angle={0.25} penumbra={1} intensity={1.5} color={accentColor} />
       
       <DroneModel accentColor={accentColor} />
       
       <ContactShadows opacity={0.4} scale={20} blur={2} far={4} resolution={256} color="#000000" />
    </Canvas>
  );
}