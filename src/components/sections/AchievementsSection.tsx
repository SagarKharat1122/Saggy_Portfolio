'use client'

import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import SectionHeader from '@/components/ui/SectionHeader'

// ── EDIT ACHIEVEMENTS HERE ────────────────────────────────────────────────
const ACHIEVEMENTS = [
  {
    icon: '🥈',
    title: '2nd Rank — INNOVYUH 2.0',
    subtitle: 'National Level Hackathon · Google Developer Groups',
    description: 'Secured 2nd Rank at INNOVYUH 2.0 National Level Hackathon organized by Google Developer Groups On Campus at MIT Arts, Commerce & Science College, Alandi, Pune on 11th March 2026. Competed as team "DevX".',
    color: '#fbbf24',
    badge: 'NATIONAL RANK 2',
    year: 'Mar 2026',
    pdfUrl: '/certs/innovyuh-cert.pdf',
  },
  {
    icon: '🏆',
    title: 'DIPEX 2026',
    subtitle: 'State Level Exhibition · MIT, Chhatrapati Sambhajinagar',
    description: 'Presented "Crowdsourced Civic Issue Reporting and Resolution System" at DIPEX-2026 State Level Exhibition of Working Models at MIT, Chhatrapati Sambhajinagar (March 5–8, 2026). Organized by Ministry of Skill Development, Maharashtra under "Open Innovations" theme.',
    color: '#ff2d78',
    badge: 'STATE LEVEL',
    year: 'Mar 2026',
    pdfUrl: '/certs/dipex-cert.pdf',
  },
  {
    icon: '🏅',
    title: 'Smart India Hackathon 2025',
    subtitle: 'Institute Level Team Lead',
    description: 'Led the institute-level team as Team Lead at Smart India Hackathon (SIH) 2025 — the world\'s largest open innovation model. Coordinated solution architecture and Android application design for the problem statement.',
    color: '#00d4ff',
    badge: 'TEAM LEAD',
    year: '2025',
    pdfUrl: null,
  },
  {
    icon: '🧠',
    title: 'Oracle AI Foundations Certified',
    subtitle: 'Oracle Cloud Infrastructure 2025 · OCI25AICFA',
    description: 'Earned Oracle Cloud Infrastructure 2025 Certified AI Foundations Associate (ID: 325128323OCI25AICFA), certified January 12, 2026 by Oracle University. Validates foundational AI, ML and Oracle Cloud platform knowledge.',
    color: '#f97316',
    badge: 'OCI CERTIFIED',
    year: 'Jan 2026',
    pdfUrl: '/certs/oracle-cert.pdf',
  },
  {
    icon: '🎓',
    title: 'B.Tech CGPA 9.32',
    subtitle: 'Computer Engineering · Currently Pursuing',
    description: 'Maintaining an outstanding CGPA of 9.32 in B.Tech Computer Engineering while simultaneously building real-world projects, completing internships, and winning hackathons.',
    color: '#00ff9d',
    badge: 'ACADEMIC',
    year: '2025–Now',
    pdfUrl: null,
  },
  {
    icon: '📜',
    title: 'JPMorgan Chase Engineering Simulation',
    subtitle: 'Software Engineering · Forage Platform',
    description: 'Completed JPMorgan Chase Software Engineering Job Simulation covering Kafka, H2 Database, REST APIs, and Unit Testing — demonstrating real-world backend engineering skills.',
    color: '#bf5fff',
    badge: 'INDUSTRY SIM',
    year: '2024',
    pdfUrl: null,
  },
]
// ─────────────────────────────────────────────────────────────────────────

export default function AchievementsSection() {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.1 })

  return (
    <section id="achievements" className="relative py-24">
      {/* BG glow */}
      <div className="absolute inset-0 opacity-4 pointer-events-none"
        style={{ background:'radial-gradient(ellipse at center, #bf5fff 0%, transparent 60%)' }} />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="06 // achievements.unlock"
          title="Milestones &"
          highlight="Achievements"
          subtitle="Recognition earned through passion and persistence"
        />

        <div ref={ref} className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {ACHIEVEMENTS.map((item, i) => (
            <motion.div key={i}
              initial={{ opacity:0, y:40, scale:0.95 }}
              animate={inView ? { opacity:1, y:0, scale:1 } : {}}
              transition={{ delay:i*0.1, duration:0.6 }}
              whileHover={{ y:-6 }}
              className="relative glass p-6 group overflow-hidden"
              style={{
                clipPath:'polygon(0 0, calc(100% - 16px) 0, 100% 16px, 100% 100%, 16px 100%, 0 calc(100% - 16px))',
                borderTop:`2px solid ${item.color}50`,
              }}
            >
              {/* Hover glow */}
              <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
                style={{ background:`radial-gradient(circle at 50% 0%, ${item.color}08, transparent 70%)` }} />

              <div className="flex items-start justify-between mb-4">
                <span className="text-4xl">{item.icon}</span>
                <span className="font-mono text-xs text-slate-600">{item.year}</span>
              </div>

              <div className="inline-flex mb-3">
                <span className="font-mono text-xs px-2 py-0.5 tracking-widest"
                  style={{ background:item.color+'15', border:`1px solid ${item.color}30`, color:item.color }}>
                  {item.badge}
                </span>
              </div>

              <h3 className="font-orbitron font-bold text-white text-sm mb-1">{item.title}</h3>
              <p className="font-rajdhani font-semibold text-sm mb-3" style={{ color:item.color }}>{item.subtitle}</p>
              <p className="font-rajdhani text-slate-400 text-sm leading-relaxed">{item.description}</p>

              {/* View cert link */}
              {item.pdfUrl && (
                <a href={item.pdfUrl} target="_blank" rel="noreferrer"
                  className="inline-flex items-center gap-1.5 mt-4 font-mono text-xs transition-all duration-200 opacity-0 group-hover:opacity-100"
                  style={{ color:item.color }}>
                  <span>↗</span> View Certificate
                </a>
              )}

              {/* Bottom shine */}
              <div className="absolute bottom-0 left-0 right-0 h-px opacity-40"
                style={{ background:`linear-gradient(90deg, transparent, ${item.color}, transparent)` }} />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
