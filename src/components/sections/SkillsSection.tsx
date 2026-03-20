'use client'
import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import SectionHeader from '@/components/ui/SectionHeader'

const groups = [
  {cat:'Android',   icon:'📱',c:'#00d4ff',skills:[{n:'Java (Android)',l:90},{n:'XML Layouts',l:85},{n:'Firebase',l:83},{n:'Android SDK',l:80}]},
  {cat:'Backend',   icon:'⚙️',c:'#bf5fff',skills:[{n:'Java',l:88},{n:'Spring Boot',l:76},{n:'REST APIs',l:82},{n:'PHP',l:65}]},
  {cat:'Databases', icon:'🗄️',c:'#ff2d78',skills:[{n:'MySQL',l:80},{n:'Firebase Realtime DB',l:85},{n:'Firestore',l:74}]},
  {cat:'Languages', icon:'💻',c:'#00ff9d',skills:[{n:'Java',l:90},{n:'Python',l:70},{n:'C',l:72},{n:'C++',l:68}]},
  {cat:'Tools',     icon:'🔧',c:'#fbbf24',skills:[{n:'Git & GitHub',l:86},{n:'Postman',l:80},{n:'Android Studio',l:88}]},
]

const TAGS = ['Java','Android','Spring Boot','Firebase','MySQL','REST API','Git','Postman','Python','C++','XML','PHP','Firestore','GitHub']

function Bar({n,l,c,delay}:{n:string;l:number;c:string;delay:number}) {
  const {ref,inView} = useInView({triggerOnce:true,threshold:.5})
  return (
    <div ref={ref} className="mb-4">
      <div className="flex justify-between mb-1">
        <span className="font-rajdhani text-sm text-slate-300 font-medium">{n}</span>
        <span className="font-mono text-xs" style={{color:c}}>{l}%</span>
      </div>
      <div className="h-1.5 bg-white/[.04] rounded-full overflow-hidden">
        <motion.div initial={{width:0}} animate={inView?{width:`${l}%`}:{}}
          transition={{duration:1.3,delay,ease:'easeOut'}}
          className="h-full rounded-full skill-fill"
          style={{background:`linear-gradient(90deg,${c},${c}70)`,boxShadow:`0 0 9px ${c}55`}}/>
      </div>
    </div>
  )
}

export default function SkillsSection() {
  const {ref,inView} = useInView({triggerOnce:true,threshold:.1})
  return (
    <section id="skills" className="relative py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader eyebrow="02 // skills.map" title="Technical" accent="Arsenal"
          sub="Technologies I wield to bring ideas to life"/>

        <div ref={ref} className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {groups.map((g,gi)=>(
            <motion.div key={gi} initial={{opacity:0,y:28}} animate={inView?{opacity:1,y:0}:{}}
              transition={{delay:gi*.1}}
              className="glass p-6 card-lift"
              style={{borderTop:`2px solid ${g.c}35`,
                clipPath:'polygon(0 0,calc(100% - 10px) 0,100% 10px,100% 100%,10px 100%,0 calc(100% - 10px))'}}>
              <div className="flex items-center gap-3 mb-6">
                <span className="text-2xl">{g.icon}</span>
                <div>
                  <div className="font-orbitron text-sm font-bold text-white">{g.cat}</div>
                  <div className="font-mono text-[10px] text-slate-500">{g.skills.length} skills</div>
                </div>
                <div className="ml-auto w-7 h-7 flex items-center justify-center border text-[10px] font-mono"
                  style={{borderColor:g.c+'35',color:g.c}}>
                  {String(gi+1).padStart(2,'0')}
                </div>
              </div>
              {g.skills.map((s,si)=>(
                <Bar key={si} n={s.n} l={s.l} c={g.c} delay={gi*.1+si*.1}/>
              ))}
            </motion.div>
          ))}
        </div>

        {/* tag cloud */}
        <motion.div initial={{opacity:0}} animate={inView?{opacity:1}:{}} transition={{delay:.9}}
          className="mt-12 flex flex-wrap justify-center gap-3">
          {TAGS.map((t,i)=>(
            <motion.span key={i} whileHover={{scale:1.1,y:-2}}
              className="px-4 py-1.5 font-mono text-xs glass cursor-default"
              style={{
                border:`1px solid hsl(${i*26}deg 65% 55% / .2)`,
                color:`hsl(${i*26}deg 70% 70%)`,
              }}>
              {t}
            </motion.span>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
