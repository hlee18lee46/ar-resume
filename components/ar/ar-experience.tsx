'use client'

import { useState, useEffect, useCallback } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Camera, CameraOff, Home, Volume2, VolumeX, Info, X } from 'lucide-react'
import Link from 'next/link'
import { ARScene } from './ar-scene'

type PermissionState = 'prompt' | 'granted' | 'denied' | 'error'

export default function ARExperience() {
  const [permissionState, setPermissionState] = useState<PermissionState>('prompt')
  const [errorMessage, setErrorMessage] = useState('')
  const [soundEnabled, setSoundEnabled] = useState(false)
  const [showInfo, setShowInfo] = useState(false)

  const requestCameraPermission = useCallback(async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ 
        video: { facingMode: 'environment' } 
      })
      stream.getTracks().forEach(track => track.stop())
      setPermissionState('granted')
    } catch (error) {
      if (error instanceof Error) {
        if (error.name === 'NotAllowedError' || error.name === 'PermissionDeniedError') {
          setPermissionState('denied')
          setErrorMessage('Camera access was denied. Please enable camera permissions in your browser settings.')
        } else if (error.name === 'NotFoundError') {
          setPermissionState('error')
          setErrorMessage('No camera found. Please ensure your device has a camera.')
        } else {
          setPermissionState('error')
          setErrorMessage(`Camera error: ${error.message}`)
        }
      }
    }
  }, [])

  useEffect(() => {
    // Check if we're on a mobile device
    const isMobile = /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(
      navigator.userAgent
    )
    if (!isMobile) {
      setShowInfo(true)
    }
  }, [])

  return (
    <div className="relative w-full h-full bg-black">
      <AnimatePresence mode="wait">
        {permissionState === 'prompt' && (
          <PermissionPrompt onRequestPermission={requestCameraPermission} />
        )}
        
        {permissionState === 'denied' && (
          <PermissionDenied message={errorMessage} onRetry={requestCameraPermission} />
        )}
        
        {permissionState === 'error' && (
          <ErrorScreen message={errorMessage} />
        )}
        
        {permissionState === 'granted' && (
          <ARScene />
        )}
      </AnimatePresence>

      {/* HUD Overlay - always visible when camera is active */}
      {permissionState === 'granted' && (
        <>
          <HUDOverlay 
            soundEnabled={soundEnabled}
            onToggleSound={() => setSoundEnabled(!soundEnabled)}
            onShowInfo={() => setShowInfo(true)}
          />
          
          {showInfo && (
            <InfoModal onClose={() => setShowInfo(false)} />
          )}
        </>
      )}
    </div>
  )
}

function PermissionPrompt({ onRequestPermission }: { onRequestPermission: () => void }) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="absolute inset-0 flex flex-col items-center justify-center bg-gradient-to-b from-black via-primary/10 to-black p-6"
    >
      <motion.div
        initial={{ scale: 0.9, y: 20 }}
        animate={{ scale: 1, y: 0 }}
        className="text-center max-w-md"
      >
        {/* Animated camera icon */}
        <motion.div
          animate={{ 
            scale: [1, 1.1, 1],
            rotate: [0, 5, -5, 0],
          }}
          transition={{ duration: 2, repeat: Infinity }}
          className="w-24 h-24 mx-auto mb-8 rounded-3xl bg-gradient-to-br from-primary/20 to-accent/20 flex items-center justify-center border border-primary/30"
        >
          <Camera className="w-12 h-12 text-primary" />
        </motion.div>

        <h2 className="text-2xl font-bold mb-4 text-white">
          Enable Camera Access
        </h2>
        <p className="text-muted-foreground mb-8 leading-relaxed">
          This AR experience uses your camera to overlay a 3D holographic resume 
          in your environment. Your camera feed is processed locally and never stored.
        </p>

        <button
          onClick={onRequestPermission}
          className="w-full px-8 py-4 rounded-xl bg-gradient-to-r from-primary to-accent text-white font-semibold text-lg hover:opacity-90 transition-opacity mb-4"
        >
          Allow Camera Access
        </button>

        <Link
          href="/"
          className="inline-flex items-center gap-2 text-muted-foreground hover:text-white transition-colors"
        >
          <Home className="w-4 h-4" />
          Back to Portfolio
        </Link>
      </motion.div>
    </motion.div>
  )
}

function PermissionDenied({ message, onRetry }: { message: string; onRetry: () => void }) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="absolute inset-0 flex flex-col items-center justify-center bg-gradient-to-b from-black via-red-500/5 to-black p-6"
    >
      <div className="text-center max-w-md">
        <div className="w-24 h-24 mx-auto mb-8 rounded-3xl bg-red-500/20 flex items-center justify-center border border-red-500/30">
          <CameraOff className="w-12 h-12 text-red-400" />
        </div>

        <h2 className="text-2xl font-bold mb-4 text-white">
          Camera Access Required
        </h2>
        <p className="text-muted-foreground mb-8 leading-relaxed">
          {message}
        </p>

        <button
          onClick={onRetry}
          className="w-full px-8 py-4 rounded-xl bg-secondary text-white font-semibold hover:bg-secondary/80 transition-colors mb-4"
        >
          Try Again
        </button>

        <Link
          href="/"
          className="inline-flex items-center gap-2 text-muted-foreground hover:text-white transition-colors"
        >
          <Home className="w-4 h-4" />
          Back to Portfolio
        </Link>
      </div>
    </motion.div>
  )
}

function ErrorScreen({ message }: { message: string }) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="absolute inset-0 flex flex-col items-center justify-center bg-gradient-to-b from-black via-orange-500/5 to-black p-6"
    >
      <div className="text-center max-w-md">
        <div className="w-24 h-24 mx-auto mb-8 rounded-3xl bg-orange-500/20 flex items-center justify-center border border-orange-500/30">
          <CameraOff className="w-12 h-12 text-orange-400" />
        </div>

        <h2 className="text-2xl font-bold mb-4 text-white">
          Something Went Wrong
        </h2>
        <p className="text-muted-foreground mb-8 leading-relaxed">
          {message}
        </p>

        <Link
          href="/"
          className="inline-flex items-center gap-2 px-8 py-4 rounded-xl bg-gradient-to-r from-primary to-accent text-white font-semibold hover:opacity-90 transition-opacity"
        >
          <Home className="w-4 h-4" />
          Back to Portfolio
        </Link>
      </div>
    </motion.div>
  )
}

function HUDOverlay({ 
  soundEnabled, 
  onToggleSound, 
  onShowInfo 
}: { 
  soundEnabled: boolean
  onToggleSound: () => void
  onShowInfo: () => void
}) {
  return (
    <>
      {/* Top bar */}
      <div className="absolute top-0 left-0 right-0 p-4 flex items-center justify-between z-20">
        <Link
          href="/"
          className="w-12 h-12 rounded-xl glass flex items-center justify-center text-white hover:bg-white/20 transition-colors"
          aria-label="Go back home"
        >
          <Home className="w-5 h-5" />
        </Link>

        <div className="flex items-center gap-3">
          <button
            onClick={onToggleSound}
            className="w-12 h-12 rounded-xl glass flex items-center justify-center text-white hover:bg-white/20 transition-colors"
            aria-label={soundEnabled ? 'Mute sound' : 'Enable sound'}
          >
            {soundEnabled ? <Volume2 className="w-5 h-5" /> : <VolumeX className="w-5 h-5" />}
          </button>
          <button
            onClick={onShowInfo}
            className="w-12 h-12 rounded-xl glass flex items-center justify-center text-white hover:bg-white/20 transition-colors"
            aria-label="Show info"
          >
            <Info className="w-5 h-5" />
          </button>
        </div>
      </div>

      {/* Corner brackets HUD */}
      <div className="absolute top-20 left-4 w-12 h-12 border-l-2 border-t-2 border-primary/50" />
      <div className="absolute top-20 right-4 w-12 h-12 border-r-2 border-t-2 border-primary/50" />
      <div className="absolute bottom-20 left-4 w-12 h-12 border-l-2 border-b-2 border-accent/50" />
      <div className="absolute bottom-20 right-4 w-12 h-12 border-r-2 border-b-2 border-accent/50" />

      {/* Bottom instruction */}
      <div className="absolute bottom-4 left-0 right-0 flex justify-center z-20">
        <div className="glass px-6 py-3 rounded-full text-sm text-white/80">
          Point camera at a flat surface to view AR resume
        </div>
      </div>

      {/* Scan line effect */}
      <div className="absolute inset-0 pointer-events-none z-10">
        <motion.div
          animate={{ y: ['0%', '100%', '0%'] }}
          transition={{ duration: 4, repeat: Infinity, ease: 'linear' }}
          className="absolute left-0 right-0 h-px bg-gradient-to-r from-transparent via-primary/30 to-transparent"
        />
      </div>
    </>
  )
}

function InfoModal({ onClose }: { onClose: () => void }) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="absolute inset-0 bg-black/80 backdrop-blur-sm flex items-center justify-center z-30 p-6"
      onClick={onClose}
    >
      <motion.div
        initial={{ scale: 0.9, y: 20 }}
        animate={{ scale: 1, y: 0 }}
        className="glass-card rounded-2xl p-6 max-w-md w-full"
        onClick={e => e.stopPropagation()}
      >
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-xl font-bold text-white">AR Instructions</h3>
          <button
            onClick={onClose}
            className="w-10 h-10 rounded-lg bg-secondary/50 flex items-center justify-center text-muted-foreground hover:text-white transition-colors"
            aria-label="Close"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="space-y-4 text-muted-foreground">
          <p>
            <span className="text-white font-medium">1.</span> Point your camera at a flat surface like a desk or table.
          </p>
          <p>
            <span className="text-white font-medium">2.</span> A 3D holographic resume card will appear in your view.
          </p>
          <p>
            <span className="text-white font-medium">3.</span> Move your phone around to see the card from different angles.
          </p>
          <p>
            <span className="text-white font-medium">4.</span> Tap the social buttons on the card to visit my profiles.
          </p>
        </div>

        <p className="mt-6 text-xs text-muted-foreground">
          Best experienced on mobile devices with rear-facing cameras.
        </p>
      </motion.div>
    </motion.div>
  )
}
