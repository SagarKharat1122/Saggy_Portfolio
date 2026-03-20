'use client'
import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'

export default function SectionHeader({ eyebrow, title, accent, highlight, sub, subtitle }:
  { eyebrow:string; title:string; accent?:string; highlight?:string; sub?:string; subtitle?:string }) {
  const resolvedAccent = accent ?? highlight ?? ''
  const resolvedSub = sub ?? subtitle
  const { ref, inView } = useInView({ triggerOnce:true, threshold:.3 })
  return (
    <div ref={ref} className="text-center mb-16">
      <motion.div initial={{opacity:0,y:16}} animate={inView?{opacity:1,y:0}:{}}
        transition={{duration:.55}} className="inline-flex items-center gap-3 mb-4">
        <div className="h-px w-12 bg-gradient-to-r from-transparent to-[#00d4ff]"/>
        <span className="font-mono text-xs text-[#00d4ff] tracking-widest uppercase">{eyebrow}</span>
        <div className="h-px w-12 bg-gradient-to-l from-transparent to-[#00d4ff]"/>
      </motion.div>

      <motion.h2 initial={{opacity:0,y:16}} animate={inView?{opacity:1,y:0}:{}}
        transition={{duration:.55,delay:.08}}
        className="font-orbitron font-bold text-3xl sm:text-4xl lg:text-5xl text-white">
        {title} <span className="neon-gradient-text">{resolvedAccent}</span>
      </motion.h2>

      {resolvedSub && (
        <motion.p initial={{opacity:0}} animate={inView?{opacity:1}:{}} transition={{delay:.18}}
          className="mt-4 font-rajdhani text-slate-400 text-lg max-w-2xl mx-auto">{resolvedSub}</motion.p>
      )}

      <motion.div initial={{scaleX:0}} animate={inView?{scaleX:1}:{}} transition={{duration:.7,delay:.25}}
        className="mt-5 h-px max-w-xs mx-auto"
        style={{background:'linear-gradient(90deg,transparent,#00d4ff,#bf5fff,transparent)'}}/>
    </div>
  )
}
