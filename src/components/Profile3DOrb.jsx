import { Canvas, useFrame } from '@react-three/fiber'
import { Float, Sparkles } from '@react-three/drei'
import { useRef } from 'react'

function NeonOrb() {
  const ringA = useRef(null)
  const ringB = useRef(null)
  const core = useRef(null)

  useFrame((state, delta) => {
    if (ringA.current) ringA.current.rotation.z += delta * 0.45
    if (ringB.current) ringB.current.rotation.x -= delta * 0.35
    if (core.current) {
      core.current.rotation.y += delta * 0.4
      core.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.7) * 0.2
    }
  })

  return (
    <group>
      <Float speed={1.6} rotationIntensity={0.8} floatIntensity={0.8}>
        <mesh ref={core}>
          <icosahedronGeometry args={[0.95, 1]} />
          <meshStandardMaterial
            color="#BB8FCE"
            emissive="#7D3C98"
            emissiveIntensity={0.9}
            metalness={0.7}
            roughness={0.18}
            wireframe
          />
        </mesh>
      </Float>
      <mesh ref={ringA} rotation={[1.2, 0, 0]}>
        <torusGeometry args={[1.5, 0.04, 16, 120]} />
        <meshStandardMaterial color="#F5B7B1" emissive="#F5B7B1" emissiveIntensity={0.7} />
      </mesh>
      <mesh ref={ringB} rotation={[0.25, 0.8, 0]}>
        <torusGeometry args={[1.85, 0.035, 16, 120]} />
        <meshStandardMaterial color="#BB8FCE" emissive="#BB8FCE" emissiveIntensity={0.6} />
      </mesh>
      <Sparkles count={60} scale={5} size={2} speed={0.35} color="#BB8FCE" />
    </group>
  )
}

function Profile3DOrb() {
  return (
    <Canvas camera={{ position: [0, 0, 4.6], fov: 42 }} dpr={[1, 1.4]}>
      <ambientLight intensity={0.45} />
      <pointLight position={[2.2, 2.8, 2.5]} intensity={1.25} color="#F5B7B1" />
      <pointLight position={[-2.5, -1.8, 1.5]} intensity={1.1} color="#7D3C98" />
      <NeonOrb />
    </Canvas>
  )
}

export default Profile3DOrb
