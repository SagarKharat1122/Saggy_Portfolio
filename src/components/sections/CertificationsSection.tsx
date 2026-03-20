'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { X, Award, ExternalLink, FileText } from 'lucide-react'
import SectionHeader from '@/components/ui/SectionHeader'

// ── ADD / EDIT CERTIFICATIONS HERE ──────────────────────────────────────────
const CERTS = [
  {
    title: 'Oracle Cloud Infrastructure AI Foundations Associate',
    issuer: 'Oracle University',
    date: 'January 12, 2026',
    credentialId: '325128323OCI25AICFA',
    color: '#f97316',
    icon: '🔴',
    badge: 'OCI CERTIFIED',
    description: 'Oracle Cloud Infrastructure 2025 Certified AI Foundations Associate — validates foundational AI & ML concepts on Oracle Cloud platform.',
    skills: ['Artificial Intelligence', 'Machine Learning', 'Oracle Cloud', 'AI Ethics', 'Generative AI'],
    // Use the JPEG badge image for preview, PDF for full cert
    previewImage: '/certs/oracle-ai-cert.jpeg',
    pdfUrl: '/certs/oracle-cert.pdf',
    type: 'image+pdf',
  },
  {
    title: 'INNOVYUH 2.0 — 2nd Rank (National Level Hackathon)',
    issuer: 'Google Developer Groups On Campus · MIT Pune',
    date: 'March 11, 2026',
    credentialId: 'INNOVYUH-2026-2ND',
    color: '#fbbf24',
    icon: '🥈',
    badge: 'NATIONAL RANK 2',
    description: 'Certificate of Appreciation for securing 2nd Rank at INNOVYUH 2.0 National Level Hackathon organized by Google Developer Groups On Campus at MIT Arts, Commerce & Science College, Alandi, Pune.',
    skills: ['Problem Solving', 'Android Development', 'Team Collaboration', 'Innovation', 'Firebase'],
    pdfUrl: '/certs/innovyuh-cert.pdf',
    type: 'pdf',
  },
  {
    title: 'DIPEX 2026 — State Level Exhibition',
    issuer: 'Ministry of Skill Development, Maharashtra State',
    date: 'March 5–8, 2026',
    credentialId: 'DIPEX-2026-CIVIC',
    color: '#ff2d78',
    icon: '🏆',
    badge: 'STATE LEVEL',
    description: 'Certificate of Participation for presenting the working model "Crowdsourced Civic Issue Reporting and Resolution System" at DIPEX-2026 State Level Exhibition at MIT, Chhatrapati Sambhajinagar under the theme Open Innovations.',
    skills: ['Civic Tech', 'Android Development', 'Innovation', 'Working Model', 'Open Innovations'],
    pdfUrl: '/certs/dipex-cert.pdf',
    type: 'pdf',
  },
  {
    title: 'IBM SkillsBuild — Cybersecurity Fundamentals',
    issuer: 'IBM SkillsBuild',
    date: '2024',
    credentialId: 'IBM-CS-2024',
    color: '#3b82f6',
    icon: '🔵',
    badge: 'IBM CERTIFIED',
    description: 'Comprehensive cybersecurity course from IBM covering network security, threat analysis, data protection, and ethical hacking fundamentals.',
    skills: ['Network Security', 'Threat Analysis', 'Data Protection', 'Ethical Hacking', 'Cybersecurity'],
    pdfUrl: null,
    type: 'none',
  },
  {
    title: 'JPMorgan Chase — Software Engineering Simulation',
    issuer: 'JPMorgan Chase & Co. (via Forage)',
    date: '2024',
    credentialId: 'JPMC-SE-FORAGE',
    color: '#00d4ff',
    icon: '🏦',
    badge: 'JOB SIMULATION',
    description: 'Software Engineering Job Simulation covering Kafka, H2 Database, REST APIs, Unit Testing — real-world industry scenarios from JPMorgan Chase.',
    skills: ['Kafka', 'REST APIs', 'Unit Testing', 'H2 Database', 'Java'],
    pdfUrl: null,
    type: 'none',
  },
]
// ────────────────────────────────────────────────────────────────────────────

export default function CertificationsSection() {
  const [selected, setSelected] = useState<typeof CERTS[0] | null>(null)
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.1 })

  return (
    <section id="certifications" className="relative py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="07 // certifications.verified"
          title="Certs &"
          highlight="Credentials"
          subtitle="Validated expertise and recognized achievements"
        />

        <div ref={ref} className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {CERTS.map((cert, i) => (
            <motion.div key={i}
              initial={{ opacity:0, y:30 }} animate={inView?{opacity:1,y:0}:{}} transition={{ delay:i*0.1 }}
              whileHover={{ y:-5, scale:1.02 }}
              onClick={() => setSelected(cert)}
              className="glass p-5 cursor-pointer group transition-all duration-300 relative overflow-hidden"
              style={{ borderLeft:`3px solid ${cert.color}60` }}
            >
              {/* Hover glow */}
              <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
                style={{ background:`radial-gradient(circle at 50% 0%, ${cert.color}08, transparent 70%)` }} />

              <div className="text-3xl mb-3">{cert.icon}</div>

              <div className="inline-flex mb-3">
                <span className="font-mono text-xs px-2 py-0.5 tracking-widest"
                  style={{ background:cert.color+'15', border:`1px solid ${cert.color}30`, color:cert.color }}>
                  {cert.badge}
                </span>
              </div>

              <h3 className="font-orbitron text-xs font-bold text-white mt-2 mb-1 leading-snug line-clamp-2">{cert.title}</h3>
              <p className="font-mono text-xs text-slate-500 mb-1">{cert.issuer}</p>
              <p className="font-mono text-xs text-slate-600">{cert.date}</p>

              <div className="mt-4 flex items-center gap-2 text-slate-600 group-hover:text-[#00d4ff] transition-colors text-xs font-mono">
                {cert.type !== 'none' ? <><FileText size={10}/><span>View Certificate</span></> : <><Award size={10}/><span>View Details</span></>}
              </div>

              {/* Bottom accent */}
              <div className="absolute bottom-0 left-0 right-0 h-px opacity-0 group-hover:opacity-60 transition-opacity"
                style={{ background:`linear-gradient(90deg, ${cert.color}, transparent)` }} />
            </motion.div>
          ))}
        </div>
      </div>

      {/* ── Modal ── */}
      <AnimatePresence>
        {selected && (
          <motion.div
            initial={{ opacity:0 }} animate={{ opacity:1 }} exit={{ opacity:0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4"
            style={{ background:'rgba(2,4,8,0.92)', backdropFilter:'blur(20px)' }}
            onClick={() => setSelected(null)}
          >
            <motion.div
              initial={{ scale:0.85, opacity:0 }} animate={{ scale:1, opacity:1 }} exit={{ scale:0.85, opacity:0 }}
              transition={{ type:'spring', stiffness:300, damping:25 }}
              onClick={e => e.stopPropagation()}
              className="glass-strong w-full max-w-2xl max-h-[90vh] overflow-y-auto relative"
              style={{
                clipPath:'polygon(0 0, calc(100% - 24px) 0, 100% 24px, 100% 100%, 24px 100%, 0 calc(100% - 24px))',
                border:`1px solid ${selected.color}30`,
              }}
            >
              {/* Close */}
              <button onClick={() => setSelected(null)}
                className="absolute top-4 right-4 z-10 text-slate-500 hover:text-white transition-colors">
                <X size={20}/>
              </button>

              <div className="p-8">
                <div className="text-4xl mb-4">{selected.icon}</div>

                <div className="inline-flex mb-4">
                  <span className="font-mono text-xs px-3 py-1 tracking-widest"
                    style={{ background:selected.color+'15', border:`1px solid ${selected.color}40`, color:selected.color }}>
                    {selected.badge}
                  </span>
                </div>

                <h2 className="font-orbitron font-bold text-white text-lg mb-1 pr-8">{selected.title}</h2>
                <p className="font-mono text-sm text-slate-400 mb-1">{selected.issuer}</p>
                <p className="font-mono text-xs text-slate-500 mb-4">
                  Issued: {selected.date}
                  {selected.credentialId && <> &nbsp;|&nbsp; ID: <span className="text-slate-400">{selected.credentialId}</span></>}
                </p>

                <p className="font-rajdhani text-slate-300 leading-relaxed mb-6">{selected.description}</p>

                {/* Skills */}
                <div className="mb-6">
                  <div className="font-mono text-xs text-slate-500 mb-3 tracking-widest">SKILLS VALIDATED</div>
                  <div className="flex flex-wrap gap-2">
                    {selected.skills.map((s, si) => (
                      <span key={si} className="px-3 py-1 font-mono text-xs"
                        style={{ background:selected.color+'10', border:`1px solid ${selected.color}25`, color:selected.color }}>
                        {s}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Certificate image preview (if available) */}
                {selected.previewImage && (
                  <div className="mb-4">
                    <div className="font-mono text-xs text-slate-500 mb-3 tracking-widest">CERTIFICATE BADGE</div>
                    <img src={selected.previewImage} alt="Certificate" className="w-48 mx-auto rounded-lg border border-white/10"/>
                  </div>
                )}

                {/* Action buttons */}
                <div className="flex flex-wrap gap-3 mt-6">
                  {selected.pdfUrl && (
                    <>
                      <a href={selected.pdfUrl} target="_blank" rel="noreferrer"
                        className="flex items-center gap-2 px-5 py-2.5 font-rajdhani font-bold text-sm tracking-wider transition-all duration-200"
                        style={{ background:selected.color+'15', border:`1px solid ${selected.color}40`, color:selected.color }}>
                        <ExternalLink size={14}/> VIEW CERTIFICATE
                      </a>
                      <a href={selected.pdfUrl} download
                        className="flex items-center gap-2 px-5 py-2.5 font-rajdhani font-bold text-sm tracking-wider border border-slate-700 text-slate-400 hover:border-slate-500 hover:text-white transition-all duration-200">
                        <FileText size={14}/> DOWNLOAD PDF
                      </a>
                    </>
                  )}
                  {!selected.pdfUrl && (
                    <div className="flex items-center gap-2 px-5 py-2.5 font-mono text-xs text-slate-500 border border-slate-800">
                      <Award size={14}/> Certificate on file
                    </div>
                  )}
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}
