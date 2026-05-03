import { Canvas, useFrame } from "@react-three/fiber";
import { 
  OrbitControls, 
  PerspectiveCamera, 
  Environment, 
  Float, 
  MeshDistortMaterial,
  MeshWobbleMaterial,
  ContactShadows,
  Text,
  Center
} from "@react-three/drei";
import { Physics, useBox, useSphere, usePlane } from "@react-three/cannon";
import { Suspense, useRef, useState } from "react";
import * as THREE from "three";

function Plane(props: any) {
  const [ref] = usePlane(() => ({ rotation: [-Math.PI / 2, 0, 0], ...props }));
  return (
    <mesh ref={ref as any} receiveShadow>
      <planeGeometry args={[100, 100]} />
      <shadowMaterial transparent opacity={0.4} color="#000" />
    </mesh>
  );
}

function Ball(props: any) {
  const [ref, api] = useSphere(() => ({ mass: 1, position: [0, 5, 0], ...props }));
  return (
    <mesh 
      ref={ref as any} 
      castShadow 
      onClick={() => api.applyImpulse([0, 5, 0], [0, 0, 0])}
    >
      <sphereGeometry args={[0.5, 32, 32]} />
      <meshPhysicalMaterial 
        color="#10b981" 
        emissive="#10b981" 
        emissiveIntensity={0.2}
        roughness={0.1}
        metalness={0.8}
      />
    </mesh>
  );
}

function Box(props: any) {
  const [ref, api] = useBox(() => ({ mass: 2, ...props }));
  return (
    <mesh 
      ref={ref as any} 
      castShadow 
      onPointerOver={(e) => api.applyImpulse([0, 2, 0], [0, 0, 0])}
    >
      <boxGeometry args={[1, 1, 1]} />
      <meshStandardMaterial color="#111" roughness={0.1} metalness={0.9} />
    </mesh>
  );
}

function FloatingLogo() {
  const meshRef = useRef<THREE.Mesh>(null);
  
  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.rotation.y = state.clock.getElapsedTime() * 0.5;
    }
  });

  return (
    <Float speed={2} rotationIntensity={0.5} floatIntensity={1}>
      <Center position={[0, 2.5, -5]}>
        <Text
          font="https://fonts.gstatic.com/s/anton/v15/3860888206-anton.woff"
          fontSize={1.5}
          color="#18181b"
          anchorX="center"
          anchorY="middle"
        >
          TITAN 3D
        </Text>
      </Center>
    </Float>
  );
}

const ThreeScene = () => {
  return (
    <div className="absolute inset-0 z-0">
      <Canvas shadows dpr={[1, 2]}>
        <PerspectiveCamera makeDefault position={[0, 5, 10]} fov={50} />
        <OrbitControls 
          enableZoom={false} 
          maxPolarAngle={Math.PI / 2.1} 
          minPolarAngle={Math.PI / 4}
        />
        
        <Suspense fallback={null}>
          <Physics gravity={[0, -9.81, 0]}>
            <Plane />
            <Ball position={[-2, 5, 0]} />
            <Ball position={[2, 7, 0]} color="#3b82f6" />
            <Box position={[0, 2, 0]} />
            <Box position={[1, 4, 0]} rotation={[0.5, 0.5, 0]} />
          </Physics>

          <FloatingLogo />
          
          <Environment preset="city" />
          
          {/* Lighting */}
          <ambientLight intensity={0.4} />
          <spotLight 
            position={[10, 10, 10]} 
            angle={0.15} 
            penumbra={1} 
            intensity={1.5} 
            castShadow 
          />
          <pointLight position={[-10, -10, -10]} color="#10b981" intensity={0.5} />

          <ContactShadows 
            position={[0, 0, 0]} 
            opacity={0.3} 
            scale={20} 
            blur={2} 
            far={4.5} 
          />
        </Suspense>
      </Canvas>
    </div>
  );
};

export default ThreeScene;
