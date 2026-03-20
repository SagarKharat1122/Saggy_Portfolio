'use client'

import { motion } from 'framer-motion'
import { Github, Linkedin, Mail, Heart, Terminal } from 'lucide-react'

export default function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="relative py-12 border-t border-white/5">
      <div className="absolute inset-0 cyber-grid-bg opacity-20" />
      <div className="absolute top-0 left-0 right-0 h-px"
        style={{ background: 'linear-gradient(90deg, transparent, #00d4ff, #bf5fff, transparent)' }} />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          {/* Logo */}
          <motion.div whileHover={{ scale: 1.05 }} className="flex items-center gap-2 cursor-pointer"
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
            <div className="w-8 h-8 border border-neon-blue/50 flex items-center justify-center"
              style={{ clipPath: 'polygon(50% 0%, 100% 25%, 100% 75%, 50% 100%, 0% 75%, 0% 25%)' }}>
              <Terminal size={14} className="text-neon-blue" />
            </div>
            <span className="font-orbitron font-bold text-sm neon-text-blue tracking-wider">
              SK<span className="text-neon-purple">.</span>DEV
            </span>
          </motion.div>

          {/* Copyright */}
          <div className="font-rajdhani text-slate-500 text-sm text-center">
            © {year} <span className="text-slate-300">Sagar Kharat</span>. Built with{' '}
            <Heart size={12} className="inline text-neon-pink" /> and a lot of Java.
          </div>

          {/* Social Links */}
          <div className="flex items-center gap-3">
            {[
              { icon: <Github size={16} />, href: 'https://github.com/SagarKharat1122', label: 'GitHub' },
              { icon: <Linkedin size={16} />, href: 'https://www.linkedin.com/in/sagar-kharat-b39b15292/', label: 'LinkedIn' },
              { icon: <Mail size={16} />, href: 'mailto:sagarkharat138@gmail.com', label: 'Email' },
            ].map((s, i) => (
              <motion.a key={i} href={s.href} target="_blank" rel="noreferrer"
                whileHover={{ y: -2, color: '#00d4ff' }}
                className="w-9 h-9 glass border border-white/10 flex items-center justify-center text-slate-500 hover:text-neon-blue hover:border-neon-blue/30 transition-all duration-200"
                title={s.label}>
                {s.icon}
              </motion.a>
            ))}
          </div>
        </div>

        {/* Bottom tagline */}
        <div className="mt-8 text-center">
          <p className="font-mono text-xs text-slate-700 tracking-widest">
            {'/* Building Real-World Solutions with Code */'}
          </p>
        </div>
      </div>
    </footer>
  )
}
