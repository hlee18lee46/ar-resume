'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'
import { Sparkles, ExternalLink } from 'lucide-react'

export function HeroSection() {
  return (
    <section className="relative min-h-screen flex items-center justify-center px-4 py-20">
      <div className="relative z-10 text-center max-w-4xl mx-auto">
        {/* Badge */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass-card mb-8"
        >
          <Sparkles className="w-4 h-4 text-yellow-400" />
          <span className="text-sm font-medium text-yellow-400">33x Hackathon Winner</span>
        </motion.div>

        {/* Name */}
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="text-5xl md:text-7xl lg:text-8xl font-bold mb-6 tracking-tight"
        >
          <span className="bg-gradient-to-r from-white via-primary to-accent bg-clip-text text-transparent animate-gradient-shift">
            Han Lee
          </span>
        </motion.h1>

        {/* Subtitle */}
        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="text-lg md:text-xl lg:text-2xl text-muted-foreground mb-12 font-light"
        >
          Software Engineer{' '}
          <span className="text-primary">|</span>{' '}
          AI + XR + Blockchain Builder
        </motion.p>

        {/* CTA Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <Link
            href="/ar"
            className="group relative px-8 py-4 rounded-xl overflow-hidden font-semibold text-lg transition-all duration-300 hover:scale-105"
          >
            <div className="absolute inset-0 bg-gradient-to-r from-primary to-accent opacity-90 group-hover:opacity-100 transition-opacity" />
            <div className="absolute inset-0 bg-gradient-to-r from-primary to-accent blur-xl opacity-50 group-hover:opacity-75 transition-opacity" />
            <span className="relative flex items-center gap-2 text-white">
              <Sparkles className="w-5 h-5" />
              Launch AR Resume
            </span>
          </Link>
          
          <a
            href="#projects"
            className="px-8 py-4 rounded-xl glass-card font-semibold text-lg transition-all duration-300 hover:scale-105 hover:border-primary/50 flex items-center gap-2"
          >
            View Projects
            <ExternalLink className="w-5 h-5" />
          </a>
        </motion.div>

        {/* Floating HUD elements */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 1 }}
          className="absolute -bottom-10 left-1/2 -translate-x-1/2 flex items-center gap-2 text-xs text-muted-foreground"
        >
          <div className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
          <span className="font-mono">SYSTEM ONLINE</span>
        </motion.div>
      </div>

      {/* Decorative corner brackets */}
      <div className="absolute top-20 left-4 md:left-20 w-16 h-16 border-l-2 border-t-2 border-primary/30" />
      <div className="absolute top-20 right-4 md:right-20 w-16 h-16 border-r-2 border-t-2 border-primary/30" />
      <div className="absolute bottom-20 left-4 md:left-20 w-16 h-16 border-l-2 border-b-2 border-accent/30" />
      <div className="absolute bottom-20 right-4 md:right-20 w-16 h-16 border-r-2 border-b-2 border-accent/30" />
    </section>
  )
}
