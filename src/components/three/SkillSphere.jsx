import { Suspense, useRef } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { Text, OrbitControls, Billboard } from '@react-three/drei'
import * as THREE from 'three'
import { skillCloud } from '../../data/resume'

function fibonacciSphere(n, radius) {
  const points = []
  const golden = Math.PI * (3 - Math.sqrt(5))
  for (let i = 0; i < n; i++) {
    const y = 1 - (i / (n - 1)) * 2
    const r = Math.sqrt(1 - y * y)
    const theta = golden * i
    points.push([Math.cos(theta) * r * radius, y * radius, Math.sin(theta) * r * radius])
  }
  return points
}

function Word({ position, children, color }) {
  const ref = useRef()
  const colorRef = useRef(new THREE.Color(color))
  useFrame(() => {
    if (ref.current) {
      // subtle pulse handled by billboard; nothing heavy here
    }
  })
  return (
    <Billboard position={position}>
      <Text
        ref={ref}
        fontSize={0.32}
        color={color}
        anchorX="center"
        anchorY="middle"
        outlineWidth={0.004}
        outlineColor="#05060a"
      >
        {children}
      </Text>
    </Billboard>
  )
}

function Cloud() {
  const group = useRef()
  const positions = fibonacciSphere(skillCloud.length, 2.7)
  const palette = ['#7c5cff', '#00e0ff', '#ff5c8a', '#eef0f6']

  useFrame((state) => {
    if (group.current) {
      group.current.rotation.y = state.clock.elapsedTime * 0.06
    }
  })

  return (
    <group ref={group}>
      {skillCloud.map((skill, i) => (
        <Word key={skill} position={positions[i]} color={palette[i % palette.length]}>
          {skill}
        </Word>
      ))}
    </group>
  )
}

export default function SkillSphere() {
  return (
    <Canvas camera={{ position: [0, 0, 10], fov: 42 }} dpr={[1, 2]} gl={{ alpha: true }}>
      <Suspense fallback={null}>
        <Cloud />
        <OrbitControls
          enableZoom={false}
          enablePan={false}
          autoRotate
          autoRotateSpeed={0.6}
          rotateSpeed={0.5}
        />
      </Suspense>
    </Canvas>
  )
}
