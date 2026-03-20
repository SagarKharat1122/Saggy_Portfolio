'use client'

import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { Github, ExternalLink, Star, GitFork, ChevronRight } from 'lucide-react'
import SectionHeader from '@/components/ui/SectionHeader'

// ── ADD YOUR GITHUB PROJECTS HERE ────────────────────────────────────────
// These match your actual GitHub repos — update hrefs as projects go live
const GITHUB_PROJECTS = [
  {
    name: 'AgriMall',
    tagline: 'Android Marketplace for Farmers',
    description: 'End-to-end Android marketplace enabling farmers to list products and connect directly with buyers. Features Firebase Authentication, Firestore real-time data, and Cloud Storage optimized for rural users.',
    tech: ['Java', 'Android', 'Firebase', 'Firestore', 'XML', 'Material Design'],
    color: '#00ff9d',
    icon: '🌾',
    category: 'Android App',
    href: 'https://github.com/SagarKharat1122',
    stars: null,
    featured: true,
  },
  {
    name: 'CivSetu',
    tagline: 'Civic Issue Reporting Platform',
    description: 'Citizen–government platform with location-based issue reporting and real-time status tracking. Integrates REST APIs and Google Maps for transparent civic engagement. Presented at DIPEX 2026.',
    tech: ['Java', 'Android', 'Firebase', 'REST API', 'Google Maps API', 'XML'],
    color: '#00d4ff',
    icon: '🏛️',
    category: 'Social Impact App',
    href: 'https://github.com/SagarKharat1122',
    stars: null,
    featured: true,
  },
  {
    name: 'Student Attendance System',
    tagline: 'Web-Based Attendance Management',
    description: 'Full-featured web system with CRUD operations, admin panel, teacher and student portals, and a responsive attendance dashboard. Reduces administrative overhead significantly.',
    tech: ['PHP', 'MySQL', 'HTML5', 'CSS3', 'JavaScript'],
    color: '#bf5fff',
    icon: '📚',
    category: 'Web Application',
    href: 'https://github.com/SagarKharat1122',
    stars: null,
    featured: true,
  },
  {
    name: 'DevX Hackathon Project',
    tagline: '2nd Rank · INNOVYUH 2.0 National Hackathon',
    description: 'Project developed with team DevX for INNOVYUH 2.0 National Level Hackathon organized by Google Developer Groups On Campus, MIT Pune — secured 2nd rank.',
    tech: ['Java', 'Android', 'Firebase', 'REST API'],
    color: '#fbbf24',
    icon: '🥈',
    category: 'Hackathon Project',
    href: 'https://github.com/SagarKharat1122',
    stars: null,
    featured: false,
  },
]
// ─────────────────────────────────────────────────────────────────────────

export default function GitHubSection() {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.1 })

  return (
    <section id="github" className="relative py-24">
      <div className="absolute left-0 top-0 w-1/3 h-full opacity-4 pointer-events-none"
        style={{ background:'radial-gradient(ellipse at left, #00d4ff, transparent)' }} />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="03.5 // github.repos"
          title="GitHub"
          highlight="Projects"
          subtitle="Open source work and real-world applications"
        />

        <div ref={ref} className="grid md:grid-cols-2 gap-6 mb-10">
          {GITHUB_PROJECTS.map((project, i) => (
            <motion.div key={i}
              initial={{ opacity:0, y:36 }} animate={inView?{opacity:1,y:0}:{}} transition={{ delay:i*0.12 }}
              className="relative glass group overflow-hidden card-hover"
              style={{
                clipPath:'polygon(0 0, calc(100% - 20px) 0, 100% 20px, 100% 100%, 20px 100%, 0 calc(100% - 20px))',
                borderTop:`2px solid ${project.color}40`,
              }}
            >
              <div className="p-6">
                {/* Header row */}
                <div className="flex items-start justify-between mb-3">
                  <div className="flex items-center gap-3">
                    <span className="text-2xl">{project.icon}</span>
                    <div>
                      <span className="font-mono text-[10px] block mb-0.5" style={{ color:project.color }}>{project.category}</span>
                      <h3 className="font-orbitron font-bold text-white text-base">{project.name}</h3>
                    </div>
                  </div>
                  {project.featured && (
                    <span className="font-mono text-[9px] px-2 py-0.5 shrink-0"
                      style={{ background:project.color+'15', border:`1px solid ${project.color}30`, color:project.color }}>
                      FEATURED
                    </span>
                  )}
                </div>

                <p className="font-rajdhani font-semibold text-sm mb-2" style={{ color:project.color }}>
                  {project.tagline}
                </p>
                <p className="font-rajdhani text-slate-400 text-sm leading-relaxed mb-4">
                  {project.description}
                </p>

                {/* Tech tags */}
                <div className="flex flex-wrap gap-1.5 mb-4">
                  {project.tech.map((t, ti) => (
                    <span key={ti} className="font-mono text-[10px] px-2 py-0.5"
                      style={{ background:project.color+'10', border:`1px solid ${project.color}25`, color:project.color }}>
                      {t}
                    </span>
                  ))}
                </div>

                {/* Actions */}
                <div className="flex items-center gap-3 mt-auto pt-2 border-t border-white/5">
                  <a href={project.href} target="_blank" rel="noreferrer"
                    className="flex items-center gap-2 font-mono text-xs text-slate-400 hover:text-white transition-colors">
                    <Github size={13}/> View on GitHub
                  </a>
                  <ChevronRight size={12} className="text-slate-700" />
                  <span className="font-mono text-[10px] text-slate-600">More projects on profile</span>
                </div>
              </div>

              {/* Bottom accent */}
              <motion.div
                className="absolute bottom-0 left-0 right-0 h-0.5 origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-300"
                style={{ background:`linear-gradient(90deg, ${project.color}, transparent)` }}
              />
            </motion.div>
          ))}
        </div>

        {/* CTA */}
        <motion.div
          initial={{ opacity:0 }} animate={inView?{opacity:1}:{}} transition={{ delay:0.7 }}
          className="text-center"
        >
          <a href="https://github.com/SagarKharat1122" target="_blank" rel="noreferrer"
            className="inline-flex items-center gap-3 px-8 py-4 font-orbitron font-bold text-sm tracking-wider border border-[#00d4ff]/30 text-[#00d4ff] hover:bg-[#00d4ff]/5 transition-all duration-300"
            style={{ clipPath:'polygon(8px 0%, 100% 0%, calc(100% - 8px) 100%, 0% 100%)' }}>
            <Github size={18}/>
            VIEW ALL PROJECTS ON GITHUB
            <ExternalLink size={14}/>
          </a>
          <p className="font-mono text-xs text-slate-600 mt-3">github.com/SagarKharat1122</p>
        </motion.div>
      </div>
    </section>
  )
}
