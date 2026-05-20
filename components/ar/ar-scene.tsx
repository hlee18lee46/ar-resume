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
    async function startCamera() {
      try {
        const stream = await navigator.mediaDevices.getUserMedia({
          video: { 
            facingMode: 'environment',
            width: { ideal: 1920 },
            height: { ideal: 1080 },
          }
        })
        setVideoStream(stream)
        if (videoRef.current) {
          videoRef.current.srcObject = stream
          videoRef.current.play()
        }
      } catch (error) {
        console.error('[v0] Camera error:', error)
      }
    }
    startCamera()

    return () => {
      if (videoStream) {
        videoStream.getTracks().forEach(track => track.stop())
      }
    }
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  return (
    <div className="relative w-full h-full">
      {/* Camera background */}
      <video
        ref={videoRef}
        className="absolute inset-0 w-full h-full object-cover"
        playsInline
        muted
        autoPlay
      />

      {/* 3D Canvas overlay */}
      <Canvas
        className="absolute inset-0"
        camera={{ position: [0, 0, 5], fov: 50 }}
        gl={{ alpha: true, antialias: true }}
        style={{ background: 'transparent' }}
      >
        <ARContent />
      </Canvas>
    </div>
  )
}

function ARContent() {
  return (
    <>
      {/* Lighting */}
      <ambientLight intensity={0.4} />
      <directionalLight position={[5, 5, 5]} intensity={1} color="#ffffff" />
      <pointLight position={[-5, 5, 5]} intensity={0.5} color="#8b5cf6" />
      <pointLight position={[5, -5, 5]} intensity={0.5} color="#06b6d4" />

      {/* Environment for reflections */}
      <Environment preset="city" />

      {/* Floating Resume Card */}
      <Float
        speed={2}
        rotationIntensity={0.3}
        floatIntensity={0.5}
      >
        <ResumeCard />
      </Float>

      {/* Floating particles */}
      <Sparkles
        count={100}
        scale={10}
        size={2}
        speed={0.4}
        color="#8b5cf6"
      />

      {/* Floating icons around the card */}
      <FloatingIcons />

      {/* Post-processing effects */}
      <EffectComposer>
        <Bloom
          intensity={0.5}
          luminanceThreshold={0.2}
          luminanceSmoothing={0.9}
        />
        <ChromaticAberration
          blendFunction={BlendFunction.NORMAL}
          offset={new THREE.Vector2(0.001, 0.001)}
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
      groupRef.current.rotation.y = Math.sin(state.clock.elapsedTime * 0.3) * 0.1
    }
    if (glowRef.current) {
      const scale = 1 + Math.sin(state.clock.elapsedTime * 2) * 0.02
      glowRef.current.scale.setScalar(scale)
    }
  })

  return (
    <group ref={groupRef} position={[0, 0, 0]}>
      {/* Glow effect behind card */}
      <mesh ref={glowRef} position={[0, 0, -0.1]}>
        <planeGeometry args={[3.4, 4.4]} />
        <meshBasicMaterial color="#8b5cf6" transparent opacity={0.3} />
      </mesh>

      {/* Main card */}
      <RoundedBox args={[3.2, 4.2, 0.1]} radius={0.15} smoothness={4}>
        <MeshTransmissionMaterial
          backside
          backsideThickness={0.3}
          thickness={0.2}
          chromaticAberration={0.05}
          anisotropicBlur={0.1}
          distortion={0.1}
          distortionScale={0.2}
          temporalDistortion={0.1}
          ior={1.5}
          color="#1a1a2e"
          transmission={0.95}
          roughness={0.05}
          metalness={0.1}
        />
      </RoundedBox>

      {/* Card border glow */}
      <mesh position={[0, 0, 0.06]}>
        <RoundedBox args={[3.25, 4.25, 0.01]} radius={0.15} smoothness={4}>
          <meshBasicMaterial color="#8b5cf6" transparent opacity={0.5} />
        </RoundedBox>
      </mesh>

      {/* Content */}
      <group position={[0, 0, 0.1]}>
        {/* Name */}
        <Text
          position={[0, 1.4, 0]}
          fontSize={0.35}
          color="#ffffff"
          anchorX="center"
          anchorY="middle"
          fontWeight="bold"
        >
          HAN LEE
        </Text>

        {/* Title */}
        <Text
          position={[0, 1.0, 0]}
          fontSize={0.15}
          color="#a78bfa"
          anchorX="center"
          anchorY="middle"
        >
          Software Engineer
        </Text>

        {/* Divider line */}
        <mesh position={[0, 0.7, 0]}>
          <boxGeometry args={[2, 0.01, 0.01]} />
          <meshBasicMaterial color="#8b5cf6" />
        </mesh>

        {/* Education */}
        <Text
          position={[0, 0.4, 0]}
          fontSize={0.12}
          color="#06b6d4"
          anchorX="center"
          anchorY="middle"
        >
          Georgia Tech
        </Text>

        {/* Badge */}
        <group position={[0, 0.05, 0]}>
          <RoundedBox args={[1.6, 0.35, 0.02]} radius={0.1}>
            <meshBasicMaterial color="#fbbf24" transparent opacity={0.2} />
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

        {/* Skills */}
        <Text
          position={[0, -0.4, 0]}
          fontSize={0.09}
          color="#94a3b8"
          anchorX="center"
          anchorY="middle"
          maxWidth={2.5}
          textAlign="center"
        >
          AI • XR • Blockchain • React • TypeScript
        </Text>

        {/* Social buttons */}
        <SocialButton position={[-0.8, -1.0, 0]} label="GitHub" color="#ffffff" />
        <SocialButton position={[0, -1.0, 0]} label="LinkedIn" color="#0077b5" />
        <SocialButton position={[0.8, -1.0, 0]} label="Portfolio" color="#8b5cf6" />

        {/* Bottom decoration */}
        <Text
          position={[0, -1.6, 0]}
          fontSize={0.07}
          color="#64748b"
          anchorX="center"
          anchorY="middle"
        >
          Scan for interactive experience
        </Text>
      </group>
    </group>
  )
}

function SocialButton({ position, label, color }: { position: [number, number, number]; label: string; color: string }) {
  const meshRef = useRef<THREE.Mesh>(null)
  const [hovered, setHovered] = useState(false)

  useFrame(() => {
    if (meshRef.current) {
      const targetScale = hovered ? 1.1 : 1
      meshRef.current.scale.lerp(new THREE.Vector3(targetScale, targetScale, targetScale), 0.1)
    }
  })

  return (
    <group position={position}>
      <mesh
        ref={meshRef}
        onPointerEnter={() => setHovered(true)}
        onPointerLeave={() => setHovered(false)}
      >
        <RoundedBox args={[0.7, 0.25, 0.02]} radius={0.05}>
          <meshBasicMaterial color={color} transparent opacity={hovered ? 0.4 : 0.2} />
        </RoundedBox>
      </mesh>
      <Text
        position={[0, 0, 0.02]}
        fontSize={0.08}
        color={color}
        anchorX="center"
        anchorY="middle"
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
      groupRef.current.rotation.y = state.clock.elapsedTime * 0.1
    }
  })

  const icons = [
    { position: [-2.5, 1, 0] as [number, number, number], symbol: '⚛️', scale: 0.3 },
    { position: [2.5, 1, 0] as [number, number, number], symbol: '🤖', scale: 0.3 },
    { position: [-2.5, -1, 0] as [number, number, number], symbol: '🔗', scale: 0.3 },
    { position: [2.5, -1, 0] as [number, number, number], symbol: '🎮', scale: 0.3 },
    { position: [0, 2.5, 0] as [number, number, number], symbol: '✨', scale: 0.4 },
    { position: [0, -2.5, 0] as [number, number, number], symbol: '🚀', scale: 0.4 },
  ]

  return (
    <group ref={groupRef}>
      {icons.map((icon, index) => (
        <Float key={index} speed={3} rotationIntensity={0.5} floatIntensity={1}>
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
