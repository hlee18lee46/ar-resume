'use client'

import { motion } from 'framer-motion'
import { Code2 } from 'lucide-react'

const skills = [
  { name: 'React', color: 'from-cyan-400 to-cyan-600' },
  { name: 'Next.js', color: 'from-white to-gray-400' },
  { name: 'TypeScript', color: 'from-blue-400 to-blue-600' },
  { name: 'Swift', color: 'from-orange-400 to-orange-600' },
  { name: 'Unity', color: 'from-gray-400 to-gray-600' },
  { name: 'AI', color: 'from-purple-400 to-pink-500' },
  { name: 'Blockchain', color: 'from-yellow-400 to-orange-500' },
  { name: 'MongoDB', color: 'from-green-400 to-green-600' },
  { name: 'Python', color: 'from-yellow-300 to-blue-500' },
  { name: 'XR', color: 'from-violet-400 to-purple-600' },
  { name: 'Three.js', color: 'from-white to-gray-300' },
  { name: 'Solana', color: 'from-purple-400 to-teal-400' },
  { name: 'Ethereum', color: 'from-blue-400 to-purple-500' },
]

export function SkillsSection() {
  return (
    <section id="skills" className="relative py-24 px-4">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center gap-2 text-primary mb-4">
            <Code2 className="w-5 h-5" />
            <span className="font-mono text-sm uppercase tracking-wider">Tech Stack</span>
          </div>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold">
            Skills & Technologies
          </h2>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="flex flex-wrap justify-center gap-4"
        >
          {skills.map((skill, index) => (
            <motion.div
              key={skill.name}
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: 0.05 * index }}
              whileHover={{ scale: 1.1, y: -5 }}
              className="group relative"
            >
              <div className="absolute inset-0 bg-gradient-to-r opacity-0 group-hover:opacity-100 blur-xl transition-opacity duration-300"
                style={{
                  background: `linear-gradient(to right, var(--tw-gradient-stops))`,
                }}
              />
              <div className={`relative px-6 py-3 rounded-full glass-card font-medium transition-all duration-300 group-hover:border-transparent overflow-hidden`}>
                <div className={`absolute inset-0 bg-gradient-to-r ${skill.color} opacity-0 group-hover:opacity-20 transition-opacity duration-300`} />
                <span className="relative z-10 bg-gradient-to-r from-white to-gray-300 bg-clip-text text-transparent group-hover:from-white group-hover:to-white">
                  {skill.name}
                </span>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Animated background lines */}
        <div className="absolute inset-0 pointer-events-none overflow-hidden">
          <div className="absolute top-1/4 left-0 w-full h-px bg-gradient-to-r from-transparent via-primary/20 to-transparent" />
          <div className="absolute bottom-1/4 left-0 w-full h-px bg-gradient-to-r from-transparent via-accent/20 to-transparent" />
        </div>
      </div>
    </section>
  )
}
