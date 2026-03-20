'use client'

import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import SectionHeader from '@/components/ui/SectionHeader'

// ── EDIT THIS ARRAY to update timeline ──────────────────────────────────────
const milestones = [
  {
    year: '2022–2025',
    title: 'Diploma in Computer Engineering',
    desc: 'Completed Diploma from Government Polytechnic Ambad,Jalna with an outstanding 93.09% — building a strong CS foundation.',
    color: '#00d4ff',
    icon: '🎓',
  },
  {
    year: '2023',
    title: 'Started Android Development',
    desc: 'Picked up Java + Android Studio. Built first real-world Android app and fell in love with mobile development.',
    color: '#bf5fff',
    icon: '📱',
  },
  {
    year: '2024',
    title: 'Internship at Mountreach Solutions',
    desc: 'Worked as Android Developer Intern — integrated Firebase Authentication, Realtime DB, and contributed to full SDLC from UI design to deployment.',
    color: '#ff2d78',
    icon: '💼',
  },
  {
    year: 'Jan 2026',
    title: 'Oracle AI Foundations Certified',
    desc: 'Earned Oracle Cloud Infrastructure 2025 AI Foundations Associate certification (ID: 325128323OCI25AICFA) — validating cloud & AI knowledge.',
    color: '#00ff9d',
    icon: '🧠',
  },
  {
    year: 'Mar 2026',
    title: '2nd Rank — INNOVYUH 2.0 Hackathon',
    desc: 'Secured 2nd Rank at INNOVYUH 2.0 National Level Hackathon (DevX team) organized by Google Developer Groups at MIT Pune on 11th March 2026.',
    color: '#fbbf24',
    icon: '🥈',
  },
  {
    year: 'Mar 2026',
    title: 'DIPEX 2026 — State Level Exhibition',
    desc: 'Presented "Crowdsourced Civic Issue Reporting & Resolution System" at DIPEX-2026 State Level Exhibition at MIT, Chhatrapati Sambhajinagar.',
    color: '#ff2d78',
    icon: '🏆',
  },
  {
    year: '2025 – Now',
    title: 'B.Tech Computer Engineering (Pursuing)',
    desc: 'Currently pursuing B.Tech with an outstanding CGPA of 9.32 — building impactful software and continuing to grow as a developer.',
    color: '#00d4ff',
    icon: '🚀',
  },
]
// ────────────────────────────────────────────────────────────────────────────

export default function TimelineSection() {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.05 })

  return (
    <section className="relative py-24 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="05 // journey.timeline"
          title="The"
          highlight="Timeline"
          subtitle="Every milestone that shaped the developer I am today"
        />

        <div ref={ref} className="relative max-w-4xl mx-auto">
          <div className="absolute left-1/2 top-0 bottom-0 w-px -translate-x-px hidden md:block"
            style={{ background: 'linear-gradient(180deg,#00d4ff,#bf5fff,#ff2d78,#00ff9d,#fbbf24,#ff2d78,#00d4ff)' }} />

          <div className="space-y-8">
            {milestones.map((m, i) => {
              const isLeft = i % 2 === 0
              return (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, x: isLeft ? -40 : 40 }}
                  animate={inView ? { opacity: 1, x: 0 } : {}}
                  transition={{ delay: i * 0.12, duration: 0.7 }}
                  className={`relative flex items-center gap-6 ${isLeft ? 'md:flex-row' : 'md:flex-row-reverse'}`}
                >
                  <div className="flex-1 glass p-5 group card-hover"
                    style={{
                      borderLeft:  isLeft  ? `2px solid ${m.color}40` : undefined,
                      borderRight: !isLeft ? `2px solid ${m.color}40` : undefined,
                      clipPath: isLeft
                        ? 'polygon(0 0, 100% 0, 100% calc(100% - 12px), calc(100% - 12px) 100%, 0 100%)'
                        : 'polygon(12px 0, 100% 0, 100% 100%, 0 100%, 0 12px)',
                    }}>
                    <div className="flex items-center gap-3 mb-2">
                      <span className="text-2xl">{m.icon}</span>
                      <div>
                        <div className="font-mono text-xs font-bold tracking-widest" style={{ color: m.color }}>{m.year}</div>
                        <div className="font-orbitron text-sm font-bold text-white">{m.title}</div>
                      </div>
                    </div>
                    <p className="font-rajdhani text-slate-400 text-sm leading-relaxed">{m.desc}</p>
                  </div>

                  <div className="hidden md:flex flex-shrink-0 w-10 h-10 items-center justify-center z-10">
                    <motion.div
                      animate={{ scale: [1, 1.3, 1], opacity: [0.7, 1, 0.7] }}
                      transition={{ duration: 2, repeat: Infinity, delay: i * 0.3 }}
                      className="w-4 h-4 rounded-full border-2"
                      style={{ borderColor: m.color, background: m.color + '30', boxShadow: `0 0 12px ${m.color}` }}
                    />
                  </div>

                  <div className="flex-1 hidden md:block" />
                </motion.div>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
