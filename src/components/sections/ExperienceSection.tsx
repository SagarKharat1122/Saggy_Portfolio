'use client'

import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { Briefcase, Calendar, MapPin, CheckCircle } from 'lucide-react'
import SectionHeader from '@/components/ui/SectionHeader'

const experiences = [
  {
    role: 'Android Developer Intern',
    company: 'Mountreach Solutions',
    duration: '2024',
    location: 'India',
    type: 'Internship',
    color: '#00d4ff',
    description:
      'Contributed to real-world Android application development in a professional environment. Gained hands-on experience with Firebase integration and production-level debugging.',
    responsibilities: [
      'Developed Android features using Java and XML layouts',
      'Integrated Firebase Realtime Database for live data syncing',
      'Debugged and resolved critical performance issues in production app',
      'Collaborated with team on UI/UX improvements and code reviews',
      'Implemented push notifications using Firebase Cloud Messaging',
      'Optimized database queries for faster app response times',
    ],
    tech: ['Java', 'Android Studio', 'Firebase', 'XML', 'Git'],
  },
]

export default function ExperienceSection() {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.1 })

  return (
    <section id="experience" className="relative py-24">
      <div className="absolute left-0 bottom-0 w-1/3 h-1/2 opacity-5"
        style={{ background: 'radial-gradient(ellipse at left bottom, #00d4ff, transparent)' }} />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="04 // experience.log"
          title="Professional"
          highlight="Journey"
          subtitle="Where theory meets real-world execution"
        />

        <div ref={ref} className="max-w-4xl mx-auto">
          {experiences.map((exp, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 40 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: i * 0.2 }}
              className="relative"
            >
              {/* Connector line */}
              <div className="absolute left-6 top-20 bottom-0 w-px timeline-line opacity-20" />

              <div className="glass neon-border-blue overflow-hidden"
                style={{ clipPath: 'polygon(0 0, calc(100% - 24px) 0, 100% 24px, 100% 100%, 24px 100%, 0 calc(100% - 24px))' }}>
                {/* Header */}
                <div className="p-6 border-b border-neon-blue/10"
                  style={{ background: 'linear-gradient(135deg, rgba(0,212,255,0.05), transparent)' }}>
                  <div className="flex flex-wrap items-start justify-between gap-4">
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 flex items-center justify-center glass border border-neon-blue/30">
                        <Briefcase size={20} className="text-neon-blue" />
                      </div>
                      <div>
                        <h3 className="font-orbitron font-bold text-white text-lg">{exp.role}</h3>
                        <p className="font-rajdhani text-neon-blue font-semibold text-lg">{exp.company}</p>
                      </div>
                    </div>

                    <div className="flex flex-col items-end gap-1">
                      <div className="flex items-center gap-2 font-mono text-xs text-slate-500">
                        <Calendar size={12} className="text-neon-blue" />
                        {exp.duration}
                      </div>
                      <div className="flex items-center gap-2 font-mono text-xs text-slate-500">
                        <MapPin size={12} className="text-neon-purple" />
                        {exp.location}
                      </div>
                      <span className="px-3 py-0.5 font-mono text-xs text-neon-green border border-neon-green/30 bg-neon-green/5">
                        {exp.type}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Body */}
                <div className="p-6">
                  <p className="font-rajdhani text-slate-300 text-base leading-relaxed mb-6">
                    {exp.description}
                  </p>

                  <div className="grid sm:grid-cols-2 gap-3 mb-6">
                    {exp.responsibilities.map((resp, ri) => (
                      <motion.div
                        key={ri}
                        initial={{ opacity: 0, x: -10 }}
                        animate={inView ? { opacity: 1, x: 0 } : {}}
                        transition={{ delay: ri * 0.08 + 0.4 }}
                        className="flex items-start gap-2"
                      >
                        <CheckCircle size={14} className="text-neon-blue mt-0.5 flex-shrink-0" />
                        <span className="font-rajdhani text-slate-400 text-sm">{resp}</span>
                      </motion.div>
                    ))}
                  </div>

                  <div className="flex flex-wrap gap-2">
                    {exp.tech.map((t, ti) => (
                      <span key={ti} className="px-3 py-1 font-mono text-xs text-neon-blue bg-neon-blue/5 border border-neon-blue/20">
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
