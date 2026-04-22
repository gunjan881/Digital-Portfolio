import { Canvas, useFrame } from '@react-three/fiber'
import { Float, Points, PointMaterial } from '@react-three/drei'
import { useRef } from 'react'

const starPositions = new Float32Array(1200)
for (let i = 0; i < 1200; i += 3) {
  const seed = i / 3
  starPositions[i] = ((seed * 29) % 100) / 100 * 16 - 8
  starPositions[i + 1] = ((seed * 47) % 100) / 100 * 16 - 8
  starPositions[i + 2] = ((seed * 61) % 100) / 100 * 10 - 5
}

function OrbitingShape() {
  const mesh = useRef(null)

  useFrame((state, delta) => {
    if (!mesh.current) return
    mesh.current.rotation.x += delta * 0.2
    mesh.current.rotation.y += delta * 0.35
    const elapsed = state.clock.getElapsedTime()
    mesh.current.position.y = Math.sin(elapsed * 0.45) * 0.35
  })

  return (
    <Float speed={1.5} rotationIntensity={1.4} floatIntensity={1.2}>
      <mesh ref={mesh} position={[2.3, 0.8, -1.4]}>
        <torusKnotGeometry args={[0.7, 0.2, 180, 24]} />
        <meshStandardMaterial
          color="#BB8FCE"
          metalness={0.9}
          roughness={0.15}
          emissive="#7D3C98"
          emissiveIntensity={0.5}
        />
      </mesh>
    </Float>
  )
}

function SecondaryShape({ position, color, scale = 1, speed = 0.2 }) {
  const mesh = useRef(null)

  useFrame((state, delta) => {
    if (!mesh.current) return
    mesh.current.rotation.x += delta * speed
    mesh.current.rotation.y -= delta * (speed + 0.08)
    mesh.current.position.y = position[1] + Math.sin(state.clock.getElapsedTime() * speed) * 0.25
  })

  return (
    <Float speed={1.2} rotationIntensity={1} floatIntensity={1.1}>
      <mesh ref={mesh} position={position} scale={scale}>
        <octahedronGeometry args={[0.7, 0]} />
        <meshStandardMaterial
          color={color}
          emissive={color}
          emissiveIntensity={0.55}
          metalness={0.7}
          roughness={0.2}
          wireframe
        />
      </mesh>
    </Float>
  )
}

function StarField() {
  const pointsRef = useRef(null)

  useFrame((state, delta) => {
    if (!pointsRef.current) return
    pointsRef.current.rotation.y += delta * 0.015
    pointsRef.current.rotation.x = Math.sin(state.clock.getElapsedTime() * 0.1) * 0.1
  })

  return (
    <Points ref={pointsRef} positions={starPositions} stride={3} frustumCulled>
      <PointMaterial
        transparent
        color="#BB8FCE"
        size={0.035}
        sizeAttenuation
        depthWrite={false}
      />
    </Points>
  )
}

function ThreeBackground() {
  return (
    <div className="pointer-events-none fixed inset-0 -z-10 opacity-90">
      <Canvas camera={{ position: [0, 0, 6], fov: 50 }} dpr={[1, 1.5]}>
        <ambientLight intensity={0.75} />
        <pointLight position={[2, 3, 4]} intensity={1.5} color="#F5B7B1" />
        <pointLight position={[-3, -2, -1]} intensity={1.2} color="#7D3C98" />
        <pointLight position={[0, -3, 3]} intensity={1.1} color="#BB8FCE" />
        <StarField />
        <OrbitingShape />
        <SecondaryShape position={[-2.8, 2, -2]} color="#BB8FCE" scale={0.95} speed={0.18} />
        <SecondaryShape position={[3.4, -1.7, -2.4]} color="#F5B7B1" scale={0.7} speed={0.24} />
        <SecondaryShape position={[-3.8, -2.5, -3]} color="#7D3C98" scale={1.2} speed={0.15} />
      </Canvas>
    </div>
  )
}

export default ThreeBackground
