'use client'
import { useInView } from 'react-intersection-observer'
import CountUp from 'react-countup'
import { motion } from 'framer-motion'

const stats = [
  {v:5, s:'+', label:'Projects Built',   c:'#00d4ff'},
  {v:10,s:'+', label:'Technologies',     c:'#bf5fff'},
  {v:5, s:'',  label:'Achievements',     c:'#ff2d78'},
  {v:2, s:'',  label:'Certifications',   c:'#00ff9d'},
]

export default function StatsSection() {
  const {ref,inView} = useInView({triggerOnce:true,threshold:.3})
  return (
    <section className="relative py-12">
      <div className="absolute inset-0 opacity-30"
        style={{background:'linear-gradient(90deg,transparent,rgba(0,212,255,.04),rgba(191,95,255,.04),transparent)'}}/>
      <div ref={ref} className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {stats.map((s,i)=>(
            <motion.div key={i} initial={{opacity:0,y:24}} animate={inView?{opacity:1,y:0}:{}}
              transition={{delay:i*.1,duration:.55}}
              className="glass text-center py-8 px-4 hover:scale-105 transition-transform duration-300"
              style={{borderTop:`2px solid ${s.c}35`,
                clipPath:'polygon(0 0,100% 0,100% calc(100% - 10px),calc(100% - 10px) 100%,0 100%)'}}>
              <div className="font-orbitron font-black text-4xl sm:text-5xl" style={{color:s.c}}>
                {inView && <CountUp end={s.v} duration={2} delay={i*.18}/>}{s.s}
              </div>
              <div className="font-rajdhani text-slate-400 text-sm mt-2 tracking-widest uppercase">{s.label}</div>
              <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-1/2 h-px opacity-50"
                style={{background:`linear-gradient(90deg,transparent,${s.c},transparent)`}}/>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
