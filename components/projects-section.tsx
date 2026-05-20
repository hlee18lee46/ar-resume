'use client'

import { motion } from 'framer-motion'
import { Folder, ExternalLink, Brain, Shield, Glasses, Gamepad2, Dog } from 'lucide-react'

const projects = [
  {
    title: 'AI Interview Simulator',
    description: 'Practice interviews with an AI-powered interviewer that provides real-time feedback and personalized coaching.',
    icon: Brain,
    techStack: ['Python', 'OpenAI', 'React', 'FastAPI'],
    gradient: 'from-purple-500 to-pink-500',
  },
  {
    title: 'Proof of Fandom',
    description: 'Blockchain-based platform for verifying and rewarding authentic fan engagement with NFT credentials.',
    icon: Shield,
    techStack: ['Solana', 'Rust', 'Next.js', 'TypeScript'],
    gradient: 'from-blue-500 to-purple-500',
  },
  {
    title: 'AR Resume Card',
    description: 'Interactive augmented reality business card that brings your resume to life in 3D space.',
    icon: Glasses,
    techStack: ['Three.js', 'MindAR', 'React', 'WebXR'],
    gradient: 'from-cyan-500 to-blue-500',
  },
  {
    title: 'Drone WebGL Simulator',
    description: 'Browser-based drone flight simulator with realistic physics and multiplayer racing capabilities.',
    icon: Gamepad2,
    techStack: ['WebGL', 'Three.js', 'Socket.io', 'Node.js'],
    gradient: 'from-green-500 to-teal-500',
  },
  {
    title: 'CampusPup AI Companion',
    description: 'AI-powered virtual pet companion for college students to reduce stress and improve mental wellness.',
    icon: Dog,
    techStack: ['Swift', 'CoreML', 'ARKit', 'Firebase'],
    gradient: 'from-orange-500 to-yellow-500',
  },
]

export function ProjectsSection() {
  return (
    <section id="projects" className="relative py-24 px-4">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center gap-2 text-primary mb-4">
            <Folder className="w-5 h-5" />
            <span className="font-mono text-sm uppercase tracking-wider">Portfolio</span>
          </div>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold">
            Featured Projects
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project, index) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.1 * index }}
              className="group relative"
            >
              {/* Gradient border effect */}
              <div className={`absolute -inset-0.5 bg-gradient-to-r ${project.gradient} rounded-2xl opacity-0 group-hover:opacity-75 blur transition-all duration-500`} />
              
              <div className="relative glass-card rounded-2xl p-6 h-full flex flex-col transition-transform duration-300 group-hover:scale-[1.02]">
                {/* Icon */}
                <div className={`w-14 h-14 rounded-xl bg-gradient-to-br ${project.gradient} bg-opacity-20 flex items-center justify-center mb-4`}>
                  <project.icon className="w-7 h-7 text-white" />
                </div>

                {/* Title */}
                <h3 className="text-xl font-bold mb-3 group-hover:text-primary transition-colors">
                  {project.title}
                </h3>

                {/* Description */}
                <p className="text-muted-foreground text-sm leading-relaxed mb-4 flex-grow">
                  {project.description}
                </p>

                {/* Tech stack */}
                <div className="flex flex-wrap gap-2 mb-4">
                  {project.techStack.map(tech => (
                    <span
                      key={tech}
                      className="px-2 py-1 text-xs rounded-md bg-secondary/50 text-muted-foreground"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                {/* View details button */}
                <button className="inline-flex items-center gap-2 text-sm font-medium text-primary hover:text-accent transition-colors">
                  View Details
                  <ExternalLink className="w-4 h-4" />
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
