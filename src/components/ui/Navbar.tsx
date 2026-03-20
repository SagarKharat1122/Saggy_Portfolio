'use client'
import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Menu, X, Cpu } from 'lucide-react'

const links = [
  { label:'Home',         href:'#home' },
  { label:'About',        href:'#about' },
  { label:'Skills',       href:'#skills' },
  { label:'Projects',     href:'#projects' },
  { label:'Experience',   href:'#experience' },
  { label:'Achievements', href:'#achievements' },
  { label:'Contact',      href:'#contact' },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [active,   setActive]   = useState('home')
  const [open,     setOpen]     = useState(false)

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 40)
      const ids = links.map(l=>l.href.slice(1))
      for (const id of [...ids].reverse()) {
        const el = document.getElementById(id)
        if (el && window.scrollY >= el.offsetTop - 120) { setActive(id); break }
      }
    }
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  },[])

  const go = (href: string) => {
    document.getElementById(href.slice(1))?.scrollIntoView({ behavior:'smooth' })
    setOpen(false)
  }

  return (
    <>
      <motion.nav
        initial={{ y:-80, opacity:0 }}
        animate={{ y:0,   opacity:1 }}
        transition={{ duration:.7, ease:'easeOut' }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled ? 'glass-dark shadow-black/60 shadow-lg' : 'bg-transparent'}`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between h-16">
          {/* logo */}
          <motion.button whileHover={{ scale:1.05 }} onClick={()=>go('#home')}
            className="flex items-center gap-2">
            <div className="w-8 h-8 border border-[#00d4ff]/40 flex items-center justify-center clip-tl">
              <Cpu size={14} className="text-[#00d4ff]" />
            </div>
            <span className="font-orbitron font-bold text-sm text-[#00d4ff] tracking-widest">
              SK<span className="text-[#bf5fff]">.</span>DEV
            </span>
          </motion.button>

          {/* desktop */}
          <div className="hidden md:flex items-center gap-1">
            {links.map((l,i)=>(
              <motion.button key={l.href}
                initial={{ opacity:0, y:-16 }} animate={{ opacity:1, y:0 }}
                transition={{ delay: i*.04+.3 }}
                onClick={()=>go(l.href)}
                className={`relative px-3 py-2 text-[11px] font-rajdhani font-semibold tracking-widest uppercase transition-colors duration-200 ${active===l.href.slice(1) ? 'text-[#00d4ff]' : 'text-slate-400 hover:text-white'}`}
              >
                {active===l.href.slice(1) && (
                  <motion.span layoutId="nav-pill"
                    className="absolute inset-0 bg-[#00d4ff]/08 border border-[#00d4ff]/25"
                    style={{ clipPath:'polygon(5px 0%,100% 0%,calc(100% - 5px) 100%,0% 100%)' }}
                  />
                )}
                <span className="relative z-10">{l.label}</span>
              </motion.button>
            ))}
          </div>

          <button className="md:hidden text-[#00d4ff] p-2" onClick={()=>setOpen(!open)}>
            {open ? <X size={20}/> : <Menu size={20}/>}
          </button>
        </div>
      </motion.nav>

      <AnimatePresence>
        {open && (
          <motion.div initial={{x:'100%'}} animate={{x:0}} exit={{x:'100%'}} transition={{duration:.28}}
            className="fixed inset-y-0 right-0 w-60 z-40 glass-dark border-l border-[#00d4ff]/15 pt-20">
            <div className="flex flex-col gap-1 p-5">
              {links.map((l,i)=>(
                <motion.button key={l.href} initial={{opacity:0,x:18}} animate={{opacity:1,x:0}}
                  transition={{delay:i*.04}}
                  onClick={()=>go(l.href)}
                  className="text-left px-4 py-3 font-rajdhani font-semibold tracking-widest uppercase text-sm text-slate-300 hover:text-[#00d4ff] border border-transparent hover:border-[#00d4ff]/20 hover:bg-[#00d4ff]/04 transition-all duration-200">
                  <span className="text-[#00d4ff] mr-2">›</span>{l.label}
                </motion.button>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
