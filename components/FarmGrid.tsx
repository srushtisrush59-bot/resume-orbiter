"use client";

import { Canvas } from "@react-three/fiber";
import { OrbitControls, Text } from "@react-three/drei";

interface Sensor {
  id: string;
  x: number;
  z: number;
  gravity: number; // 0 to 10
  nitrogen: number; // 0 to 100
  waterActive: boolean;
  isAffected?: boolean; // For Gemini pest detection highlight
}

function FieldPlot({ sensor, onToggle }: { sensor: Sensor, onToggle: (id: string) => void }) {
  // Use nitrogen for height (normalized), use gravity for base color
  const color = sensor.isAffected ? "#ff0000" : (sensor.waterActive ? "#00ffcc" : (sensor.gravity > 7 ? "#e74c3c" : "#8e44ad"));
  const height = 0.5 + (sensor.nitrogen / 20); // Normalize 0-100 to 0.5-5.5
  
  // Highlight affected areas with emission
  const emissiveColor = sensor.isAffected ? "#ff0000" : "#000000";
  const emissiveIntensity = sensor.isAffected ? 0.8 : 0;
  
  return (
    <group position={[sensor.x * 1.5 - 3, height / 2, sensor.z * 1.5 - 3]}>
      <mesh onClick={() => onToggle(sensor.id)}>
        <boxGeometry args={[1.2, height, 1.2]} />
        <meshStandardMaterial 
          color={color} 
          opacity={sensor.isAffected ? 1 : 0.8} 
          transparent 
          metalness={0.2} 
          roughness={0.8}
          emissive={emissiveColor}
          emissiveIntensity={emissiveIntensity}
        />
      </mesh>
      <Text
        position={[0, height / 2 + 0.3, 0]}
        fontSize={0.3}
        color="white"
        anchorX="center"
        anchorY="middle"
      >
        {`G: ${sensor.gravity.toFixed(1)}`}
      </Text>
      {sensor.waterActive && (
        <mesh position={[0, height / 2 + 0.6, 0]}>
          <sphereGeometry args={[0.2, 16, 16]} />
          <meshBasicMaterial color="#3498db" />
        </mesh>
      )}
    </group>
  );
}

export default function FarmGrid({ sensors, toggleWater }: { sensors: Sensor[], toggleWater: (id: string) => void }) {
  return (
    <div className="w-full h-[500px] bg-black/40 rounded-xl border border-terra-accent overflow-hidden shadow-[0_0_30px_rgba(0,255,204,0.15)]">
      <Canvas camera={{ position: [0, 8, 10], fov: 45 }}>
        <ambientLight intensity={0.5} />
        <pointLight position={[10, 10, 10]} intensity={1} />
        <OrbitControls enablePan={true} enableZoom={true} enableRotate={true} />
        
        {/* Base Grid */}
        <gridHelper args={[10, 10, "#00ffcc", "#ffffff"]} position={[0, 0, 0]} />
        
        {sensors.map((sensor) => (
          <FieldPlot key={sensor.id} sensor={sensor} onToggle={toggleWater} />
        ))}
      </Canvas>
    </div>
  );
}
