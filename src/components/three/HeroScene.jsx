import { Suspense, useMemo, useRef } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import {
  Float,
  MeshDistortMaterial,
  Icosahedron,
  Environment,
  Sparkles,
  Torus,
} from '@react-three/drei'
import * as THREE from 'three'

function Knot({ mouse }) {
  const ref = useRef()
  useFrame((state) => {
    if (!ref.current) return
    const t = state.clock.elapsedTime
    ref.current.rotation.x = t * 0.12
    ref.current.rotation.y = t * 0.16
    // gentle parallax toward cursor
    ref.current.position.x += (mouse.current.x * 0.6 - ref.current.position.x) * 0.04
    ref.current.position.y += (-mouse.current.y * 0.4 - ref.current.position.y) * 0.04
  })

  return (
    <Float speed={1.4} rotationIntensity={0.5} floatIntensity={1.2}>
      <Icosahedron ref={ref} args={[1.5, 8]} position={[0, 0, 0]}>
        <MeshDistortMaterial
          color="#7c5cff"
          emissive="#3a1d8a"
          emissiveIntensity={0.4}
          roughness={0.15}
          metalness={0.9}
          distort={0.4}
          speed={2}
          clearcoat={1}
        />
      </Icosahedron>
    </Float>
  )
}

function Rings() {
  const g = useRef()
  useFrame((state) => {
    if (g.current) g.current.rotation.z = state.clock.elapsedTime * 0.1
  })
  return (
    <group ref={g} rotation={[Math.PI / 3, 0, 0]}>
      <Torus args={[3.1, 0.012, 16, 120]}>
        <meshBasicMaterial color="#00e0ff" transparent opacity={0.4} />
      </Torus>
      <Torus args={[3.6, 0.01, 16, 120]} rotation={[0.4, 0.2, 0]}>
        <meshBasicMaterial color="#7c5cff" transparent opacity={0.3} />
      </Torus>
    </group>
  )
}

function Particles() {
  const ref = useRef()
  const count = 220
  const positions = useMemo(() => {
    const arr = new Float32Array(count * 3)
    for (let i = 0; i < count; i++) {
      const r = 4 + Math.random() * 5
      const theta = Math.random() * Math.PI * 2
      const phi = Math.acos(2 * Math.random() - 1)
      arr[i * 3] = r * Math.sin(phi) * Math.cos(theta)
      arr[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta)
      arr[i * 3 + 2] = r * Math.cos(phi)
    }
    return arr
  }, [])

  useFrame((state) => {
    if (ref.current) ref.current.rotation.y = state.clock.elapsedTime * 0.04
  })

  return (
    <points ref={ref}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" count={count} array={positions} itemSize={3} />
      </bufferGeometry>
      <pointsMaterial size={0.035} color="#9fb4ff" transparent opacity={0.8} sizeAttenuation depthWrite={false} />
    </points>
  )
}

function Rig({ mouse }) {
  useFrame((state) => {
    state.camera.position.x += (mouse.current.x * 0.5 - state.camera.position.x) * 0.03
    state.camera.position.y += (mouse.current.y * 0.5 - state.camera.position.y) * 0.03
    state.camera.lookAt(0, 0, 0)
  })
  return null
}

export default function HeroScene() {
  const mouse = useRef({ x: 0, y: 0 })

  const onMove = (e) => {
    mouse.current.x = (e.clientX / window.innerWidth) * 2 - 1
    mouse.current.y = (e.clientY / window.innerHeight) * 2 - 1
  }

  return (
    <div className="hero-canvas" onMouseMove={onMove}>
      <Canvas
        camera={{ position: [0, 0, 6], fov: 45 }}
        dpr={[1, 2]}
        gl={{ antialias: true, alpha: true }}
      >
        <Suspense fallback={null}>
          <ambientLight intensity={0.4} />
          <pointLight position={[5, 5, 5]} intensity={2.2} color="#00e0ff" />
          <pointLight position={[-5, -3, 2]} intensity={1.6} color="#ff5c8a" />
          <Knot mouse={mouse} />
          <Rings />
          <Particles />
          <Sparkles count={60} scale={9} size={2} speed={0.3} color="#7c5cff" opacity={0.5} />
          <Environment preset="city" />
          <Rig mouse={mouse} />
        </Suspense>
      </Canvas>
    </div>
  )
}
