'use client'

import { useRef, useEffect, useState } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import {
  Text,
  RoundedBox,
  Float,
  Sparkles,
  Environment,
  MeshTransmissionMaterial,
} from '@react-three/drei'
import { EffectComposer, Bloom, ChromaticAberration } from '@react-three/postprocessing'
import { BlendFunction } from 'postprocessing'
import * as THREE from 'three'

export function ARScene() {
  const [videoStream, setVideoStream] = useState<MediaStream | null>(null)
  const videoRef = useRef<HTMLVideoElement>(null)

  useEffect(() => {
    let stream: MediaStream | null = null

    async function startCamera() {
      try {
        stream = await navigator.mediaDevices.getUserMedia({
          video: {
            facingMode: 'environment',
            width: { ideal: 1280 },
            height: { ideal: 720 },
          },
        })

        setVideoStream(stream)

        if (videoRef.current) {
          videoRef.current.srcObject = stream
          await videoRef.current.play()
        }
      } catch (error) {
        console.error('[ARScene] Camera error:', error)
      }
    }

    startCamera()

    return () => {
      stream?.getTracks().forEach((track) => track.stop())
    }
  }, [])

  return (
    <div className="relative h-screen w-screen overflow-hidden bg-black">
      <video
        ref={videoRef}
        className="absolute inset-0 h-full w-full object-cover"
        playsInline
        muted
        autoPlay
      />

      <Canvas
        className="absolute inset-0"
        camera={{ position: [0, 0, 7], fov: 55 }}
        gl={{ alpha: true, antialias: true }}
        style={{ background: 'transparent' }}
      >
        <ARContent />
      </Canvas>

      <div className="pointer-events-none absolute left-0 right-0 top-6 z-50 text-center">
        <p className="mx-auto w-fit rounded-full border border-white/20 bg-black/40 px-4 py-2 text-xs text-white backdrop-blur-md">
          Move your phone slowly to view the AR resume
        </p>
      </div>
    </div>
  )
}

function ARContent() {
  return (
    <>
      <ambientLight intensity={0.45} />
      <directionalLight position={[5, 5, 5]} intensity={0.9} color="#ffffff" />
      <pointLight position={[-5, 5, 5]} intensity={0.45} color="#8b5cf6" />
      <pointLight position={[5, -5, 5]} intensity={0.45} color="#06b6d4" />

      <Environment preset="city" />

      <Float speed={1.8} rotationIntensity={0.2} floatIntensity={0.35}>
        <ResumeCard />
      </Float>

      <Sparkles count={45} scale={7} size={1.2} speed={0.3} color="#8b5cf6" />

      <FloatingIcons />

      <EffectComposer>
        <Bloom intensity={0.35} luminanceThreshold={0.25} luminanceSmoothing={0.9} />
        <ChromaticAberration
          blendFunction={BlendFunction.NORMAL}
          offset={new THREE.Vector2(0.0006, 0.0006)}
        />
      </EffectComposer>
    </>
  )
}

function ResumeCard() {
  const groupRef = useRef<THREE.Group>(null)
  const glowRef = useRef<THREE.Mesh>(null)

  useFrame((state) => {
    if (groupRef.current) {
      groupRef.current.rotation.y = Math.sin(state.clock.elapsedTime * 0.3) * 0.08
    }

    if (glowRef.current) {
      const scale = 1 + Math.sin(state.clock.elapsedTime * 2) * 0.018
      glowRef.current.scale.setScalar(scale)
    }
  })

  return (
    <group ref={groupRef} position={[0, -0.45, 0]} scale={0.55}>
      <mesh ref={glowRef} position={[0, 0, -0.1]}>
        <planeGeometry args={[3.1, 4.0]} />
        <meshBasicMaterial color="#8b5cf6" transparent opacity={0.22} />
      </mesh>

      <RoundedBox args={[3.0, 3.9, 0.1]} radius={0.15} smoothness={4}>
        <MeshTransmissionMaterial
          backside
          backsideThickness={0.25}
          thickness={0.18}
          chromaticAberration={0.04}
          anisotropicBlur={0.08}
          distortion={0.08}
          distortionScale={0.18}
          temporalDistortion={0.08}
          ior={1.5}
          color="#1a1a2e"
          transmission={0.9}
          roughness={0.06}
          metalness={0.08}
        />
      </RoundedBox>

      <mesh position={[0, 0, 0.06]}>
        <RoundedBox args={[3.05, 3.95, 0.01]} radius={0.15} smoothness={4}>
          <meshBasicMaterial color="#8b5cf6" transparent opacity={0.35} />
        </RoundedBox>
      </mesh>

      <group position={[0, 0, 0.1]}>
        <Text
          position={[0, 1.25, 0]}
          fontSize={0.32}
          color="#ffffff"
          anchorX="center"
          anchorY="middle"
          fontWeight="bold"
        >
          HAN LEE
        </Text>

        <Text
          position={[0, 0.9, 0]}
          fontSize={0.15}
          color="#a78bfa"
          anchorX="center"
          anchorY="middle"
        >
          Software Engineer
        </Text>

        <mesh position={[0, 0.62, 0]}>
          <boxGeometry args={[1.9, 0.01, 0.01]} />
          <meshBasicMaterial color="#8b5cf6" />
        </mesh>

        <Text
          position={[0, 0.35, 0]}
          fontSize={0.12}
          color="#06b6d4"
          anchorX="center"
          anchorY="middle"
        >
          Georgia Tech
        </Text>

        <group position={[0, 0.02, 0]}>
          <RoundedBox args={[1.55, 0.32, 0.02]} radius={0.1}>
            <meshBasicMaterial color="#fbbf24" transparent opacity={0.18} />
          </RoundedBox>
          <Text
            position={[0, 0, 0.02]}
            fontSize={0.1}
            color="#fbbf24"
            anchorX="center"
            anchorY="middle"
          >
            33x Hackathon Winner
          </Text>
        </group>

        <Text
          position={[0, -0.42, 0]}
          fontSize={0.09}
          color="#94a3b8"
          anchorX="center"
          anchorY="middle"
          maxWidth={2.4}
          textAlign="center"
        >
          AI • XR • Blockchain • React • TypeScript
        </Text>

        <SocialButton position={[-0.78, -0.95, 0]} label="GitHub" color="#ffffff" />
        <SocialButton position={[0, -0.95, 0]} label="LinkedIn" color="#0077b5" />
        <SocialButton position={[0.78, -0.95, 0]} label="Portfolio" color="#8b5cf6" />

        <Text
          position={[0, -1.45, 0]}
          fontSize={0.07}
          color="#64748b"
          anchorX="center"
          anchorY="middle"
        >
          Tap buttons below to navigate
        </Text>
      </group>
    </group>
  )
}

function SocialButton({
  position,
  label,
  color,
}: {
  position: [number, number, number]
  label: string
  color: string
}) {
  const meshRef = useRef<THREE.Group>(null)
  const [hovered, setHovered] = useState(false)

  useFrame(() => {
    if (meshRef.current) {
      const targetScale = hovered ? 1.08 : 1
      meshRef.current.scale.lerp(new THREE.Vector3(targetScale, targetScale, targetScale), 0.1)
    }
  })

  return (
    <group position={position} ref={meshRef}>
      <RoundedBox args={[0.68, 0.24, 0.02]} radius={0.05}>
        <meshBasicMaterial color={color} transparent opacity={hovered ? 0.35 : 0.18} />
      </RoundedBox>

      <Text
        position={[0, 0, 0.03]}
        fontSize={0.075}
        color={color}
        anchorX="center"
        anchorY="middle"
        onPointerEnter={() => setHovered(true)}
        onPointerLeave={() => setHovered(false)}
      >
        {label}
      </Text>
    </group>
  )
}

function FloatingIcons() {
  const groupRef = useRef<THREE.Group>(null)

  useFrame((state) => {
    if (groupRef.current) {
      groupRef.current.rotation.y = state.clock.elapsedTime * 0.08
    }
  })

  const icons = [
    { position: [-1.9, 0.8, 0] as [number, number, number], symbol: '⚛️', scale: 0.22 },
    { position: [1.9, 0.8, 0] as [number, number, number], symbol: '🤖', scale: 0.22 },
    { position: [-1.9, -0.9, 0] as [number, number, number], symbol: '🔗', scale: 0.22 },
    { position: [1.9, -0.9, 0] as [number, number, number], symbol: '🎮', scale: 0.22 },
    { position: [0, 1.95, 0] as [number, number, number], symbol: '✨', scale: 0.26 },
    { position: [0, -2.0, 0] as [number, number, number], symbol: '🚀', scale: 0.26 },
  ]

  return (
    <group ref={groupRef} scale={0.8}>
      {icons.map((icon, index) => (
        <Float key={index} speed={2.5} rotationIntensity={0.35} floatIntensity={0.7}>
          <Text
            position={icon.position}
            fontSize={icon.scale}
            anchorX="center"
            anchorY="middle"
          >
            {icon.symbol}
          </Text>
        </Float>
      ))}
    </group>
  )
}