'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { Github, ExternalLink, ChevronRight, Star, GitFork } from 'lucide-react'
import SectionHeader from '@/components/ui/SectionHeader'

// ── Projects data — edit here ────────────────────────────────────────────
const projects = [
  {
    id: 1,
    name: 'AgriMall App',
    tagline: 'Connecting Farmers to Markets',
    description:
      'End-to-end Android marketplace enabling product browsing and direct seller connection for farmers. Optimized for rural users with Firebase Authentication, Firestore real-time data, and Cloud Storage.',
    tech: ['Android', 'Java', 'Firebase', 'Firestore', 'XML', 'Material Design'],
    color: '#00ff9d',
    icon: '🌾',
    category: 'Android App',
    features: ['Real-time marketplace', 'Firebase Authentication', 'Cloud Storage media', 'Rural-optimized UX'],
    github: 'https://github.com/SagarKharat1122',
    stars: null,
  },
  {
    id: 2,
    name: 'CivSetu',
    tagline: 'Civic Issue Reporting Platform',
    description:
      'Android citizen–government platform with location-based issue reporting and real-time status tracking. Integrated REST APIs and Google Maps to improve transparency and civic engagement.',
    tech: ['Android', 'Java', 'Firebase', 'Google Maps API', 'REST API', 'XML'],
    color: '#00d4ff',
    icon: '🏛️',
    category: 'Social Impact App',
    features: ['Geo-tagged reporting', 'Real-time status tracking', 'Google Maps integration', 'REST API backend'],
    github: 'https://github.com/SagarKharat1122',
    stars: null,
  },
  {
    id: 3,
    name: 'Student Attendance System',
    tagline: 'Smart Attendance Management',
    description:
      'Web-based attendance management system with full CRUD operations, admin panel, and responsive dashboard for educational institutions.',
    tech: ['PHP', 'MySQL', 'HTML5', 'CSS3', 'JavaScript', 'Bootstrap'],
    color: '#bf5fff',
    icon: '📚',
    category: 'Web Application',
    features: ['Full CRUD operations', 'Admin panel', 'Responsive dashboard', 'Student & faculty portals'],
    github: 'https://github.com/SagarKharat1122',
    stars: null,
  },
]
// ─────────────────────────────────────────────────────────────────────────

export default function ProjectsSection() {
  const [hovered, setHovered] = useState<number | null>(null)
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.1 })

  return (
    <section id="projects" className="relative py-24">
      <div className="absolute right-0 top-1/4 w-1/3 h-1/2 opacity-5 pointer-events-none"
        style={{ background: 'radial-gradient(ellipse at right, #bf5fff, transparent)' }} />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="03 // projects.list"
          title="Featured"
          highlight="Work"
          subtitle="Real applications built to solve real problems"
        />

        <div ref={ref} className="grid lg:grid-cols-3 gap-6">
          {projects.map((project, i) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 40 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: i * 0.15 }}
              onMouseEnter={() => setHovered(project.id)}
              onMouseLeave={() => setHovered(null)}
              className="relative glass overflow-hidden group"
              style={{
                clipPath: 'polygon(0 0, calc(100% - 20px) 0, 100% 20px, 100% 100%, 20px 100%, 0 calc(100% - 20px))',
                borderTop: `2px solid ${project.color}40`,
              }}
            >
              <AnimatePresence>
                {hovered === project.id && (
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="absolute inset-0 pointer-events-none"
                    style={{ background: `radial-gradient(circle at 50% 0%, ${project.color}10, transparent 70%)` }}
                  />
                )}
              </AnimatePresence>

              <div className="p-6 relative z-10">
                {/* Header */}
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 flex items-center justify-center text-2xl glass"
                      style={{ border: `1px solid ${project.color}30` }}>
                      {project.icon}
                    </div>
                    <div>
                      <div className="font-mono text-xs" style={{ color: project.color }}>{project.category}</div>
                      <div className="font-orbitron font-bold text-white text-sm">{project.name}</div>
                    </div>
                  </div>
                  <div className="font-mono text-slate-700 font-bold text-xl">{String(i + 1).padStart(2, '0')}</div>
                </div>

                <p className="font-rajdhani text-sm font-semibold mb-3" style={{ color: project.color }}>
                  {project.tagline}
                </p>

                <p className="font-rajdhani text-slate-400 text-sm leading-relaxed mb-4">
                  {project.description}
                </p>

                {/* Features */}
                <div className="mb-4 space-y-1.5">
                  {project.features.map((f, fi) => (
                    <div key={fi} className="flex items-center gap-2 font-mono text-xs text-slate-500">
                      <ChevronRight size={10} style={{ color: project.color }} />
                      {f}
                    </div>
                  ))}
                </div>

                {/* Tech stack */}
                <div className="flex flex-wrap gap-1.5 mb-5">
                  {project.tech.map((t, ti) => (
                    <span key={ti} className="px-2 py-0.5 font-mono text-xs"
                      style={{ background: project.color + '10', border: `1px solid ${project.color}30`, color: project.color }}>
                      {t}
                    </span>
                  ))}
                </div>

                {/* Links */}
                <div className="flex gap-3">
                  <a href={project.github} target="_blank" rel="noreferrer"
                    className="flex items-center gap-2 px-4 py-2 font-rajdhani text-xs font-bold tracking-wider transition-all duration-200 hover:scale-105"
                    style={{ border: `1px solid ${project.color}30`, color: project.color }}>
                    <Github size={12} /> CODE
                  </a>
                  <a href={project.github} target="_blank" rel="noreferrer"
                    className="flex items-center gap-2 px-4 py-2 font-rajdhani text-xs font-bold tracking-wider text-slate-500 border border-slate-700 hover:border-slate-500 transition-all duration-200">
                    <ExternalLink size={12} /> GITHUB
                  </a>
                </div>
              </div>

              {/* Bottom accent */}
              <motion.div
                animate={hovered === project.id ? { scaleX: 1 } : { scaleX: 0 }}
                className="absolute bottom-0 left-0 right-0 h-0.5 origin-left"
                style={{ background: `linear-gradient(90deg, ${project.color}, transparent)` }}
              />
            </motion.div>
          ))}
        </div>

        {/* GitHub CTA */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ delay: 0.6 }}
          className="text-center mt-10"
        >
          <a href="https://github.com/SagarKharat1122" target="_blank" rel="noreferrer"
            className="inline-flex items-center gap-2 px-8 py-3 font-rajdhani font-bold tracking-wider text-sm border border-neon-blue/30 text-neon-blue hover:bg-neon-blue/5 transition-all duration-300"
            style={{ clipPath: 'polygon(8px 0%, 100% 0%, calc(100% - 8px) 100%, 0% 100%)' }}>
            <Github size={16} />
            View All Projects on GitHub @SagarKharat1122
          </a>
        </motion.div>
      </div>
    </section>
  )
}
