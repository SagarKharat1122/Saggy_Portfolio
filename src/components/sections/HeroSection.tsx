'use client'
import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { Download, Eye, MessageSquare, Github, Linkedin, Mail, ChevronDown } from 'lucide-react'

// ── Change this path if your image filename is different ──────────────────
const PROFILE_IMG = '/profile.jpg'
// ─────────────────────────────────────────────────────────────────────────

const ROLES = ['Android Developer','Backend Engineer','Problem Solver','Firebase Expert','Java Specialist','Spring Boot Dev']

export default function HeroSection() {
  const [txt, setTxt]      = useState('')
  const [si,  setSi]       = useState(0)
  const [ci,  setCi]       = useState(0)
  const [del, setDel]      = useState(false)
  const [imgError, setImgError] = useState(false)   // ← fallback flag

  useEffect(()=>{
    const target = ROLES[si]
    const t = setTimeout(()=>{
      if (!del) {
        if (ci < target.length) { setTxt(target.slice(0,ci+1)); setCi(c=>c+1) }
        else setTimeout(()=>setDel(true), 1600)
      } else {
        if (ci > 0) { setTxt(target.slice(0,ci-1)); setCi(c=>c-1) }
        else { setDel(false); setSi(s=>(s+1)%ROLES.length) }
      }
    }, del ? 38 : 76)
    return ()=>clearTimeout(t)
  },[ci,del,si])

  const scroll = (id:string) => document.getElementById(id)?.scrollIntoView({behavior:'smooth'})

  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* grid */}
      <div className="absolute inset-0 cyber-grid opacity-40"/>

      {/* big radial */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] rounded-full pointer-events-none"
        style={{background:'radial-gradient(circle,rgba(0,212,255,.07) 0%,rgba(191,95,255,.06) 45%,transparent 70%)'}}/>

      {/* corner brackets */}
      {[['top-24 left-6 border-t border-l border-[#00d4ff]/25','w-20 h-20'],
        ['top-24 right-6 border-t border-r border-[#bf5fff]/25','w-20 h-20'],
        ['bottom-24 left-6 border-b border-l border-[#bf5fff]/25','w-20 h-20'],
        ['bottom-24 right-6 border-b border-r border-[#00d4ff]/25','w-20 h-20'],
      ].map(([cls,s],i)=>(
        <div key={i} className={`absolute ${cls} ${s}`}/>
      ))}

      {/* floating orbs */}
      {[{c:'#00d4ff',sz:280,l:'-8%',t:'22%',d:'8s'},
        {c:'#bf5fff',sz:200,l:'80%',t:'58%',d:'11s'},
        {c:'#ff2d78',sz:130,l:'62%',t:'8%', d:'7s'},
      ].map((o,i)=>(
        <div key={i} className="absolute rounded-full opacity-[0.04] blur-3xl pointer-events-none"
          style={{width:o.sz,height:o.sz,background:o.c,left:o.l,top:o.t,
            animation:`float ${o.d} ease-in-out infinite`,animationDelay:`${i*2.2}s`}}/>
      ))}

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
        <div className="grid lg:grid-cols-2 gap-14 items-center">

          {/* ── LEFT ── */}
          <div className="order-2 lg:order-1">
            {/* status badge */}
            <motion.div initial={{opacity:0,x:-28}} animate={{opacity:1,x:0}} transition={{delay:.2}}
              className="inline-flex items-center gap-2 mb-6 px-4 py-2 glass nb-blue clip-br">
              <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse"/>
              <span className="font-mono text-[10px] text-[#00d4ff] tracking-widest">AVAILABLE FOR OPPORTUNITIES</span>
            </motion.div>

            {/* name */}
            <motion.div initial={{opacity:0,y:36}} animate={{opacity:1,y:0}} transition={{delay:.35,duration:.7}}>
              <div className="font-mono text-[#00d4ff]/60 text-xs tracking-widest mb-2">{'<developer>'}</div>
              <h1 className="font-orbitron font-black leading-none">
                <span className="text-4xl sm:text-5xl lg:text-6xl xl:text-[4.5rem] text-white block">SAGAR</span>
                <span className="text-4xl sm:text-5xl lg:text-6xl xl:text-[4.5rem] nt-grad block">KHARAT</span>
              </h1>
              <div className="font-mono text-[#00d4ff]/60 text-xs tracking-widest mt-2">{'</developer>'}</div>
            </motion.div>

            {/* typing */}
            <motion.div initial={{opacity:0}} animate={{opacity:1}} transition={{delay:.75}}
              className="mt-6 h-12 flex items-center">
              <span className="font-mono text-slate-500 text-xl mr-1">{'// '}</span>
              <span className="font-rajdhani font-semibold text-xl sm:text-2xl text-[#00d4ff]">{txt}</span>
              <span className="type-cur"/>
            </motion.div>

            {/* tagline */}
            <motion.p initial={{opacity:0,y:16}} animate={{opacity:1,y:0}} transition={{delay:.95}}
              className="mt-3 font-rajdhani text-lg text-slate-400 max-w-lg leading-relaxed">
              Building <span className="text-[#bf5fff] font-semibold">Real-World Solutions</span> with Code.
              Turning complex problems into elegant digital experiences.
            </motion.p>

            {/* CTA buttons */}
            <motion.div initial={{opacity:0,y:16}} animate={{opacity:1,y:0}} transition={{delay:1.1}}
              className="mt-8 flex flex-wrap gap-4">
              {[
                {label:'View Projects', icon:<Eye size={15}/>, color:'nb', click:()=>scroll('projects')},
                {label:'Download Resume', icon:<Download size={15}/>, color:'np', href:'/Sagar_Kharat_Resume.pdf', download:true},
                {label:'Contact Me', icon:<MessageSquare size={15}/>, color:'slate', click:()=>scroll('contact')},
            ].map((b,i)=>(
                b.href
                  ? <a key={i} href={b.href}
                      download={b.download ? 'Sagar_Kharat_Resume.pdf' : undefined}
                      target="_blank"
                      rel="noreferrer"
                      className={`flex items-center gap-2 px-6 py-3 font-rajdhani font-bold tracking-wider text-sm clip-both transition-all duration-300
                        ${i===0 ? 'bg-[#00d4ff]/10 border border-[#00d4ff]/45 text-[#00d4ff] hover:bg-[#00d4ff]/20 hover:shadow-[0_0_20px_rgba(0,212,255,.3)]'
                                : i===1 ? 'bg-[#bf5fff]/10 border border-[#bf5fff]/45 text-[#bf5fff] hover:bg-[#bf5fff]/20 hover:shadow-[0_0_20px_rgba(191,95,255,.3)]'
                                        : 'border border-slate-700 text-slate-400 hover:border-[#ff2d78]/40 hover:text-[#ff2d78]'}`}>
                      {b.icon}{b.label}
                    </a>
                  : <button key={i} onClick={b.click}
                      className={`flex items-center gap-2 px-6 py-3 font-rajdhani font-bold tracking-wider text-sm clip-both transition-all duration-300
                        ${i===0 ? 'bg-[#00d4ff]/10 border border-[#00d4ff]/45 text-[#00d4ff] hover:bg-[#00d4ff]/20 hover:shadow-[0_0_20px_rgba(0,212,255,.3)]'
                                : i===1 ? 'bg-[#bf5fff]/10 border border-[#bf5fff]/45 text-[#bf5fff] hover:bg-[#bf5fff]/20 hover:shadow-[0_0_20px_rgba(191,95,255,.3)]'
                                        : 'border border-slate-700 text-slate-400 hover:border-[#ff2d78]/40 hover:text-[#ff2d78]'}`}>
                      {b.icon}{b.label}
                    </button>
              ))}
            </motion.div>

            {/* social */}
            <motion.div initial={{opacity:0}} animate={{opacity:1}} transition={{delay:1.3}}
              className="mt-8 flex items-center gap-3">
              {[
                {icon:<Github size={17}/>, href:'https://github.com/SagarKharat1122', label:'GitHub'},
                {icon:<Linkedin size={17}/>, href:'https://www.linkedin.com/in/sagar-kharat-b39b15292/', label:'LinkedIn'},
                {icon:<Mail size={17}/>, href:'mailto:sagarkharat138@gmail.com', label:'Email'},
              ].map((s,i)=>(
                <motion.a key={i} href={s.href} target="_blank" rel="noreferrer" title={s.label}
                  whileHover={{y:-3,scale:1.1}}
                  className="w-9 h-9 glass nb-blue flex items-center justify-center text-slate-400 hover:text-[#00d4ff] transition-colors duration-200">
                  {s.icon}
                </motion.a>
              ))}
              <div className="h-px w-20 bg-gradient-to-r from-[#00d4ff]/25 to-transparent"/>
            </motion.div>
          </div>

          {/* ── RIGHT: profile visual ── */}
          <motion.div initial={{opacity:0,scale:.82}} animate={{opacity:1,scale:1}}
            transition={{delay:.55,duration:.75}}
            className="order-1 lg:order-2 flex justify-center">
            <div className="relative w-64 h-64 sm:w-80 sm:h-80">
              {/* rotating rings */}
              <div className="absolute inset-0 -m-8 rounded-full border border-[#00d4ff]/15 animate-spin-slow pointer-events-none"/>
              <div className="absolute inset-0 -m-16 rounded-full border border-[#bf5fff]/08 animate-spin-rev pointer-events-none"/>

              {/* glow */}
              <div className="absolute inset-0 rounded-full opacity-15 blur-3xl pointer-events-none"
                style={{background:'radial-gradient(circle,#00d4ff,#bf5fff)'}}/>

              {/* hex frame */}
              <div className="relative w-full h-full rounded-full flex items-center justify-center overflow-hidden border-2 border-[#00d4ff]/25"
                style={{background:'linear-gradient(135deg,rgba(0,212,255,.04),rgba(191,95,255,.04))'}}>

                {/* ── Profile photo with SK fallback ── */}
                {!imgError ? (
                  <motion.img
                    src={PROFILE_IMG}
                    alt="Sagar Kharat"
                    onError={() => setImgError(true)}
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 0.7, duration: 0.6 }}
                    className="w-full h-full object-cover object-center rounded-full"
                  />
                ) : (
                  /* fallback: SK initials (shown if image missing or fails) */
                  <div className="flex flex-col items-center gap-3 text-center px-6">
                    <div className="font-orbitron font-black text-7xl sm:text-8xl nt-grad">SK</div>
                    <div className="font-mono text-[10px] text-[#00d4ff]/55 tracking-[.25em] leading-5">
                      SAGAR KHARAT<br/>
                      <span className="text-[#bf5fff]/55">DEVELOPER</span>
                    </div>
                  </div>
                )}
              </div>

              {/* orbiting tech badges */}
              {[{label:'Java',clr:'#00d4ff',a:0},{label:'Android',clr:'#bf5fff',a:72},{label:'Spring',clr:'#ff2d78',a:144},{label:'Firebase',clr:'#00ff9d',a:216},{label:'MySQL',clr:'#00d4ff',a:288}].map((b,i)=>{
                const rad=(b.a-90)*Math.PI/180, r=145
                const x=50+r*Math.cos(rad)/2.8, y=50+r*Math.sin(rad)/2.8
                return (
                  <motion.div key={i} animate={{scale:[1,1.12,1]}} transition={{duration:2,delay:i*.45,repeat:Infinity}}
                    className="absolute font-mono px-2 py-0.5 glass"
                    style={{left:`${x}%`,top:`${y}%`,transform:'translate(-50%,-50%)',
                      borderColor:b.clr+'35',color:b.clr,fontSize:'9px',border:`1px solid ${b.clr}30`}}>
                    {b.label}
                  </motion.div>
                )
              })}
            </div>
          </motion.div>
        </div>

        {/* scroll hint */}
        <motion.div initial={{opacity:0}} animate={{opacity:1}} transition={{delay:1.8}}
          className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2">
          <span className="font-mono text-[10px] text-slate-700 tracking-widest">SCROLL</span>
          <motion.div animate={{y:[0,8,0]}} transition={{duration:1.6,repeat:Infinity}}>
            <ChevronDown size={18} className="text-[#00d4ff]/35"/>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}
