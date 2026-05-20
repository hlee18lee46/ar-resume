'use client'

import { motion } from 'framer-motion'
import { Scan, Camera, Sparkles } from 'lucide-react'

export function ARLoading() {
  return (
    <div className="fixed inset-0 bg-black flex flex-col items-center justify-center z-50">
      {/* Animated background */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-primary/20 rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-accent/20 rounded-full blur-3xl animate-pulse delay-500" />
      </div>

      {/* Loading content */}
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        className="relative z-10 text-center px-6"
      >
        {/* Animated icon */}
        <motion.div
          animate={{ 
            rotateY: [0, 360],
            scale: [1, 1.1, 1],
          }}
          transition={{ 
            rotateY: { duration: 3, repeat: Infinity, ease: 'linear' },
            scale: { duration: 2, repeat: Infinity, ease: 'easeInOut' },
          }}
          className="w-24 h-24 mx-auto mb-8 relative"
        >
          <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-primary to-accent opacity-50 blur-xl" />
          <div className="relative w-full h-full rounded-2xl bg-gradient-to-br from-primary to-accent flex items-center justify-center">
            <Scan className="w-12 h-12 text-white" />
          </div>
        </motion.div>

        {/* Loading text */}
        <h2 className="text-2xl font-bold mb-2 text-white">
          Initializing AR Experience
        </h2>
        <p className="text-muted-foreground mb-8 max-w-sm mx-auto">
          Preparing camera and loading 3D assets...
        </p>

        {/* Loading bar */}
        <div className="w-64 h-1 mx-auto bg-secondary rounded-full overflow-hidden">
          <motion.div
            initial={{ x: '-100%' }}
            animate={{ x: '100%' }}
            transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
            className="w-1/2 h-full bg-gradient-to-r from-primary to-accent"
          />
        </div>

        {/* Features */}
        <div className="flex items-center justify-center gap-6 mt-8 text-sm text-muted-foreground">
          <div className="flex items-center gap-2">
            <Camera className="w-4 h-4 text-primary" />
            <span>Camera Ready</span>
          </div>
          <div className="flex items-center gap-2">
            <Sparkles className="w-4 h-4 text-accent" />
            <span>3D Hologram</span>
          </div>
        </div>
      </motion.div>

      {/* Scan lines effect */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute inset-0 bg-[repeating-linear-gradient(0deg,transparent,transparent_2px,rgba(139,92,246,0.03)_2px,rgba(139,92,246,0.03)_4px)]" />
      </div>
    </div>
  )
}
