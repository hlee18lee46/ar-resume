'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { QrCode, Scan, Smartphone, ArrowRight } from 'lucide-react'
import Link from 'next/link'

export function QRCodeSection() {
  const [isHovered, setIsHovered] = useState(false)

  return (
    <section className="relative py-24 px-4 overflow-hidden">
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-primary/5 to-transparent" />
      
      <div className="max-w-4xl mx-auto relative">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <div className="inline-flex items-center gap-2 text-primary mb-4">
            <Scan className="w-5 h-5" />
            <span className="font-mono text-sm uppercase tracking-wider">AR Experience</span>
          </div>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4">
            Scan to View in AR
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Experience my resume in augmented reality. Scan the QR code with your phone 
            to launch an immersive 3D portfolio experience.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="flex flex-col lg:flex-row items-center justify-center gap-12"
        >
          {/* QR Code Card */}
          <div 
            className="relative"
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
          >
            {/* Animated border */}
            <motion.div 
              className="absolute -inset-1 bg-gradient-to-r from-primary via-accent to-primary rounded-3xl opacity-75 blur"
              animate={{
                backgroundPosition: isHovered ? '200% 0' : '0% 0',
              }}
              transition={{ duration: 2, repeat: Infinity, ease: 'linear' }}
              style={{ backgroundSize: '200% 100%' }}
            />
            
            <div className="relative glass-card rounded-3xl p-8 md:p-12">
              {/* QR Code placeholder with scanning animation */}
              <div className="relative w-48 h-48 md:w-64 md:h-64 mx-auto">
                {/* QR Code grid pattern */}
                <div className="absolute inset-0 grid grid-cols-8 gap-1 p-4">
                  {Array.from({ length: 64 }).map((_, i) => (
                    <motion.div
                      key={i}
                      initial={{ opacity: 0 }}
                      animate={{ opacity: Math.random() > 0.3 ? 1 : 0 }}
                      transition={{ duration: 0.5, delay: i * 0.01 }}
                      className="bg-white rounded-sm"
                    />
                  ))}
                </div>
                
                {/* Corner markers */}
                <div className="absolute top-2 left-2 w-10 h-10 border-4 border-white rounded-lg" />
                <div className="absolute top-2 right-2 w-10 h-10 border-4 border-white rounded-lg" />
                <div className="absolute bottom-2 left-2 w-10 h-10 border-4 border-white rounded-lg" />
                
                {/* Scan line animation */}
                <motion.div
                  className="absolute left-0 right-0 h-1 bg-gradient-to-r from-transparent via-primary to-transparent"
                  animate={{ y: [0, 192, 0] }}
                  transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
                />
                
                {/* Center icon */}
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-primary to-accent flex items-center justify-center">
                    <QrCode className="w-6 h-6 text-white" />
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Instructions */}
          <div className="text-center lg:text-left max-w-sm">
            <div className="space-y-6">
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-xl bg-primary/20 flex items-center justify-center shrink-0">
                  <Smartphone className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <h4 className="font-semibold mb-1">Open Camera</h4>
                  <p className="text-sm text-muted-foreground">
                    Point your phone camera at the QR code
                  </p>
                </div>
              </div>
              
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-xl bg-primary/20 flex items-center justify-center shrink-0">
                  <Scan className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <h4 className="font-semibold mb-1">Scan Code</h4>
                  <p className="text-sm text-muted-foreground">
                    Your phone will detect the AR experience
                  </p>
                </div>
              </div>
              
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-xl bg-accent/20 flex items-center justify-center shrink-0">
                  <QrCode className="w-5 h-5 text-accent" />
                </div>
                <div>
                  <h4 className="font-semibold mb-1">View in AR</h4>
                  <p className="text-sm text-muted-foreground">
                    Watch my resume come alive in 3D space
                  </p>
                </div>
              </div>
            </div>

            <Link
              href="/ar"
              className="inline-flex items-center gap-2 mt-8 px-6 py-3 rounded-xl bg-gradient-to-r from-primary to-accent text-white font-semibold hover:opacity-90 transition-opacity"
            >
              Or Launch AR Directly
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
