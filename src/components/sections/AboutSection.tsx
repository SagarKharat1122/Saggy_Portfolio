'use client'
import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { Brain, Rocket, Target, Zap } from 'lucide-react'
import SectionHeader from '@/components/ui/SectionHeader'

const traits = [
  {icon:<Brain size={18}/>, label:'Deep Thinker', desc:'Breaks complex problems into clean, logical solutions.', c:'#00d4ff'},
  {icon:<Target size={18}/>, label:'Problem Solver', desc:'Passionate about solving real-world challenges through technology.', c:'#bf5fff'},
  {icon:<Rocket size={18}/>, label:'Impact-Focused', desc:'Builds applications that create measurable differences in people\'s lives.', c:'#ff2d78'},
  {icon:<Zap size={18}/>, label:'Always Evolving', desc:'Continuously mastering new technologies to stay ahead of the curve.', c:'#00ff9d'},
]

const code = [
  {t:'class SagarKharat {',c:'#00d4ff'},
  {t:'  passion  = "Real-World Impact";',c:'#e2e8f0'},
  {t:'  mindset  = "Always Growing";',c:'#e2e8f0'},
  {t:'  focus    = ["Android","Backend"];',c:'#e2e8f0'},
  {t:'  certs    = [',c:'#e2e8f0'},
  {t:'    "Oracle AI Foundations",',c:'#bf5fff'},
  {t:'    "IBM SkillsBuild Cyber"',c:'#bf5fff'},
  {t:'  ];',c:'#e2e8f0'},
  {t:'  build() {',c:'#00d4ff'},
  {t:'    return solutions.thatMatter();',c:'#00ff9d'},
  {t:'  }',c:'#00d4ff'},
  {t:'}',c:'#00d4ff'},
]

export default function AboutSection() {
  const {ref,inView} = useInView({triggerOnce:true,threshold:.1})
  return (
    <section id="about" className="relative py-24 overflow-hidden">
      <div className="absolute left-0 top-0 w-1/3 h-full opacity-[.04] pointer-events-none"
        style={{background:'radial-gradient(ellipse at left,#00d4ff,transparent)'}}/>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader eyebrow="01 // about.me" title="The" accent="Story"
          sub="A developer driven by purpose, not just code." />

        <div ref={ref} className="grid lg:grid-cols-2 gap-14 items-center">
          {/* code block */}
          <motion.div initial={{opacity:0,x:-36}} animate={inView?{opacity:1,x:0}:{}} transition={{duration:.75}}
            className="relative">
            <div className="glass nb-blue overflow-hidden"
              style={{clipPath:'polygon(0 0,100% 0,100% calc(100% - 14px),calc(100% - 14px) 100%,0 100%)'}}>
              {/* window bar */}
              <div className="flex items-center gap-2 px-4 py-3 border-b border-[#00d4ff]/10 bg-black/30">
                <div className="w-3 h-3 rounded-full bg-red-500/70"/>
                <div className="w-3 h-3 rounded-full bg-yellow-500/70"/>
                <div className="w-3 h-3 rounded-full bg-green-500/70"/>
                <span className="ml-3 font-mono text-[10px] text-slate-500">SagarKharat.java</span>
              </div>
              <div className="p-6 font-mono text-sm leading-[1.85]">
                {code.map((l,i)=>(
                  <motion.div key={i} initial={{opacity:0,x:-8}} animate={inView?{opacity:1,x:0}:{}}
                    transition={{delay:i*.06+.3}} style={{color:l.c}} className="whitespace-pre">
                    <span className="text-slate-700 mr-4 select-none text-[10px]">{String(i+1).padStart(2,'0')}</span>
                    {l.t}
                  </motion.div>
                ))}
              </div>
            </div>
            <div className="absolute -bottom-3 -right-3 w-20 h-20 border-b border-r border-[#bf5fff]/25"/>
          </motion.div>

          {/* story */}
          <motion.div initial={{opacity:0,x:36}} animate={inView?{opacity:1,x:0}:{}} transition={{duration:.75,delay:.2}}>
            <div className="space-y-5">
              <p className="font-rajdhani text-lg text-slate-300 leading-relaxed">
                I&rsquo;m <span className="text-[#00d4ff] font-semibold">Sagar Kharat</span>, an Android Developer
                and Backend Engineer who believes technology exists to serve humanity. Every line of code
                I write has a purpose — to simplify, to solve, to empower.
              </p>
              <p className="font-rajdhani text-lg text-slate-400 leading-relaxed">
                From building <span className="text-[#bf5fff] font-semibold">AgriMall</span> to connect
                farmers with markets, to creating <span className="text-[#bf5fff] font-semibold">CivSetu</span> for
                civic issue reporting — I focus on applications that touch real lives.
              </p>
              <p className="font-rajdhani text-lg text-slate-400 leading-relaxed">
                A <span className="text-[#ff2d78] font-semibold">2nd Rank Hackathon Winner</span>, Oracle &amp;
                IBM certified, and a relentless learner who thrives at the intersection of challenge and creation.
              </p>

              <div className="grid grid-cols-2 gap-3 mt-8">
                {traits.map((t,i)=>(
                  <motion.div key={i} initial={{opacity:0,y:18}} animate={inView?{opacity:1,y:0}:{}}
                    transition={{delay:i*.1+.5}}
                    className="glass p-4 card-lift"
                    style={{borderTop:`2px solid ${t.c}35`}}>
                    <div className="mb-2" style={{color:t.c}}>{t.icon}</div>
                    <div className="font-orbitron text-[10px] font-bold text-white mb-1">{t.label}</div>
                    <div className="font-rajdhani text-xs text-slate-500 leading-snug">{t.desc}</div>
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
