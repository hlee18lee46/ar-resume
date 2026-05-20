'use client'

import { motion } from 'framer-motion'
import { User, GraduationCap, Trophy, Rocket } from 'lucide-react'

const stats = [
  { icon: Trophy, label: 'Hackathon Wins', value: '33+' },
  { icon: GraduationCap, label: 'Education', value: 'Georgia Tech' },
  { icon: Rocket, label: 'Projects Built', value: '50+' },
]

export function AboutSection() {
  return (
    <section id="about" className="relative py-24 px-4">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center gap-2 text-primary mb-4">
            <User className="w-5 h-5" />
            <span className="font-mono text-sm uppercase tracking-wider">About Me</span>
          </div>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-6">
            Building the Future
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* About text */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="glass-card rounded-2xl p-8 neon-border"
          >
            <p className="text-lg leading-relaxed text-muted-foreground mb-6">
              I&apos;m a passionate software engineer with a focus on emerging technologies. 
              From AI-powered applications to immersive XR experiences and decentralized 
              blockchain solutions, I love pushing the boundaries of what&apos;s possible.
            </p>
            <p className="text-lg leading-relaxed text-muted-foreground">
              As a <span className="text-primary font-semibold">Georgia Tech</span> graduate 
              and <span className="text-accent font-semibold">33x hackathon winner</span>, 
              I bring a unique blend of academic rigor and rapid prototyping skills to 
              every project I tackle.
            </p>
          </motion.div>

          {/* Stats */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="grid gap-6"
          >
            {stats.map((stat, index) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: 0.1 * index }}
                className="glass-card rounded-xl p-6 flex items-center gap-6 group hover:scale-[1.02] transition-transform"
              >
                <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-primary/20 to-accent/20 flex items-center justify-center group-hover:from-primary/30 group-hover:to-accent/30 transition-colors">
                  <stat.icon className="w-7 h-7 text-primary" />
                </div>
                <div>
                  <div className="text-2xl md:text-3xl font-bold bg-gradient-to-r from-white to-primary bg-clip-text text-transparent">
                    {stat.value}
                  </div>
                  <div className="text-sm text-muted-foreground">{stat.label}</div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  )
}
