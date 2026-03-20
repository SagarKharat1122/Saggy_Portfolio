'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { Send, Mail, Github, Linkedin, MapPin, Terminal, Phone, Copy, Check } from 'lucide-react'
import SectionHeader from '@/components/ui/SectionHeader'

const CONTACT_INFO = [
  { icon: 'mail',     label: 'Email',    value: 'sagarkharat138@gmail.com',                         href: 'mailto:sagarkharat138@gmail.com',                        color: '#ff2d78', copyable: true  },
  { icon: 'phone',    label: 'Phone',    value: '+91 9096339368',                                   href: 'tel:+919096339368',                                      color: '#00ff9d', copyable: true  },
  { icon: 'github',   label: 'GitHub',   value: 'github.com/SagarKharat1122',                       href: 'https://github.com/SagarKharat1122',                     color: '#e2e8f0', copyable: false },
  { icon: 'linkedin', label: 'LinkedIn', value: 'linkedin.com/in/sagar-kharat-b39b15292',           href: 'https://www.linkedin.com/in/sagar-kharat-b39b15292/',   color: '#00d4ff', copyable: false },
  { icon: 'location', label: 'Location', value: 'Pune, Maharashtra – 411007',                       href: 'https://maps.google.com/?q=Pune,Maharashtra',            color: '#bf5fff', copyable: false },
]

function ContactIcon({ type }: { type: string }) {
  const size = 18
  if (type === 'mail')     return <Mail size={size} />
  if (type === 'phone')    return <Phone size={size} />
  if (type === 'github')   return <Github size={size} />
  if (type === 'linkedin') return <Linkedin size={size} />
  return <MapPin size={size} />
}

export default function ContactSection() {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.1 })
  const [form, setForm]   = useState({ name: '', email: '', subject: '', message: '' })
  const [status, setStatus] = useState<'idle'|'sending'|'sent'>('idle')
  const [copied, setCopied] = useState<string|null>(null)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setStatus('sending')
    const mailtoUrl = `mailto:sagarkharat138@gmail.com?subject=${encodeURIComponent(form.subject)}&body=${encodeURIComponent(`From: ${form.name} (${form.email})\n\n${form.message}`)}`
    window.open(mailtoUrl, '_blank')
    setTimeout(() => {
      setStatus('sent')
      setForm({ name: '', email: '', subject: '', message: '' })
      setTimeout(() => setStatus('idle'), 3000)
    }, 1000)
  }

  const handleCopy = (value: string, label: string) => {
    navigator.clipboard.writeText(value).then(() => {
      setCopied(label)
      setTimeout(() => setCopied(null), 2000)
    })
  }

  return (
    <section id="contact" className="relative py-24">
      <div className="absolute inset-0 opacity-5 pointer-events-none"
        style={{ background: 'radial-gradient(ellipse at bottom, #00d4ff 0%, transparent 60%)' }} />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="08 // contact.init"
          title="Let's"
          highlight="Connect"
          subtitle="Have a project in mind? Let's build something great together."
        />

        <div ref={ref} className="grid lg:grid-cols-2 gap-12 max-w-5xl mx-auto">

          {/* Left */}
          <motion.div initial={{ opacity:0, x:-40 }} animate={inView?{opacity:1,x:0}:{}} transition={{ duration:0.8 }}>
            <div className="font-mono text-xs text-[#00d4ff] mb-4 tracking-widest">{'> INITIATING CONNECTION...'}</div>
            <h3 className="font-orbitron font-bold text-2xl text-white mb-4">Ready to Collaborate?</h3>
            <p className="font-rajdhani text-slate-400 text-lg leading-relaxed mb-8">
              Whether you have a project idea, an opportunity, or just want to talk tech —
              my inbox is always open. I&apos;m currently{' '}
              <span className="text-green-400 font-semibold">available for new opportunities</span>.
            </p>

            <div className="space-y-3">
              {CONTACT_INFO.map((link, i) => (
                <motion.div key={i}
                  initial={{ opacity:0, x:-20 }} animate={inView?{opacity:1,x:0}:{}}
                  transition={{ delay: i*0.08+0.3 }}
                  className="flex items-center gap-2"
                >
                  <motion.a href={link.href}
                    target={link.href.startsWith('http') ? '_blank' : undefined}
                    rel="noreferrer" whileHover={{ x:5 }}
                    className="flex-1 flex items-center gap-4 p-3 glass group transition-all duration-300"
                    style={{ borderLeft:`2px solid ${link.color}40` }}
                  >
                    <div style={{ color: link.color }} className="shrink-0">
                      <ContactIcon type={link.icon} />
                    </div>
                    <div className="min-w-0">
                      <div className="font-mono text-[10px] text-slate-500 tracking-widest">{link.label}</div>
                      <div className="font-rajdhani text-sm text-slate-300 group-hover:text-white transition-colors truncate">{link.value}</div>
                    </div>
                    <div className="ml-auto opacity-0 group-hover:opacity-100 transition-opacity shrink-0" style={{ color: link.color }}>→</div>
                  </motion.a>

                  {link.copyable && (
                    <motion.button whileHover={{ scale:1.1 }} whileTap={{ scale:0.9 }}
                      onClick={() => handleCopy(link.value, link.label)}
                      title={`Copy ${link.label}`}
                      className="w-9 h-9 glass flex items-center justify-center shrink-0 transition-all duration-200"
                      style={{ borderColor: copied===link.label ? link.color+'60' : undefined }}
                    >
                      {copied===link.label
                        ? <Check size={13} style={{ color: link.color }} />
                        : <Copy size={13} className="text-slate-500 hover:text-white" />}
                    </motion.button>
                  )}
                </motion.div>
              ))}
            </div>

            {/* Quick chips */}
            <motion.div initial={{ opacity:0 }} animate={inView?{opacity:1}:{}} transition={{ delay:0.9 }}
              className="mt-6 flex flex-wrap gap-2"
            >
              {[
                { label:'📧 Send Email',     href:'mailto:sagarkharat138@gmail.com' },
                { label:'💼 LinkedIn',       href:'https://www.linkedin.com/in/sagar-kharat-b39b15292/' },
                { label:'💻 GitHub',         href:'https://github.com/SagarKharat1122' },
                { label:'📄 Resume (PDF)',   href:'/Sagar_Kharat_Resume.pdf', download:'Sagar_Kharat_Resume.pdf' },
              ].map((chip, i) => (
                <a key={i} href={chip.href}
                  target="_blank" rel="noreferrer"
                  download={(chip as any).download || undefined}
                  className="px-3 py-1.5 font-mono text-xs glass border border-white/10 text-slate-400 hover:text-white hover:border-[#00d4ff]/30 transition-all duration-200">
                  {chip.label}
                </a>
              ))}
            </motion.div>
          </motion.div>

          {/* Right: Form */}
          <motion.div initial={{ opacity:0, x:40 }} animate={inView?{opacity:1,x:0}:{}} transition={{ duration:0.8, delay:0.2 }}>
            <div className="glass p-8"
              style={{ clipPath:'polygon(0 0, calc(100% - 20px) 0, 100% 20px, 100% 100%, 20px 100%, 0 calc(100% - 20px))' }}>
              <div className="flex items-center gap-2 mb-6 pb-4 border-b border-white/5">
                <Terminal size={14} className="text-[#00d4ff]" />
                <span className="font-mono text-xs text-slate-500 tracking-widest">send_message.sh</span>
                <span className="ml-auto font-mono text-[10px] text-slate-600 truncate">→ sagarkharat138@gmail.com</span>
              </div>

              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="grid grid-cols-2 gap-4">
                  {[
                    { key:'name',  label:'Your Name',  type:'text',  placeholder:'John Doe' },
                    { key:'email', label:'Your Email', type:'email', placeholder:'john@example.com' },
                  ].map((field) => (
                    <div key={field.key}>
                      <label className="block font-mono text-xs text-slate-500 mb-2 tracking-widest">{field.label}</label>
                      <input type={field.type} placeholder={field.placeholder}
                        value={form[field.key as keyof typeof form]}
                        onChange={e => setForm(f => ({ ...f, [field.key]: e.target.value }))}
                        required
                        className="w-full bg-white/5 border border-white/10 px-4 py-3 font-rajdhani text-sm text-white placeholder-slate-600 focus:outline-none focus:border-[#00d4ff]/50 transition-colors"
                        style={{ clipPath:'polygon(4px 0%, 100% 0%, calc(100% - 4px) 100%, 0% 100%)' }}
                      />
                    </div>
                  ))}
                </div>

                <div>
                  <label className="block font-mono text-xs text-slate-500 mb-2 tracking-widest">Subject</label>
                  <input type="text" placeholder="Project Collaboration / Job Opportunity"
                    value={form.subject} onChange={e => setForm(f => ({ ...f, subject: e.target.value }))} required
                    className="w-full bg-white/5 border border-white/10 px-4 py-3 font-rajdhani text-sm text-white placeholder-slate-600 focus:outline-none focus:border-[#00d4ff]/50 transition-colors"
                    style={{ clipPath:'polygon(4px 0%, 100% 0%, calc(100% - 4px) 100%, 0% 100%)' }}
                  />
                </div>

                <div>
                  <label className="block font-mono text-xs text-slate-500 mb-2 tracking-widest">Message</label>
                  <textarea rows={4} placeholder="Tell me about your project or opportunity..."
                    value={form.message} onChange={e => setForm(f => ({ ...f, message: e.target.value }))} required
                    className="w-full bg-white/5 border border-white/10 px-4 py-3 font-rajdhani text-sm text-white placeholder-slate-600 focus:outline-none focus:border-[#00d4ff]/50 transition-colors resize-none"
                  />
                </div>

                <motion.button type="submit" disabled={status!=='idle'}
                  whileHover={{ scale:1.02 }} whileTap={{ scale:0.98 }}
                  className="w-full flex items-center justify-center gap-3 py-4 font-orbitron font-bold text-sm tracking-widest transition-all duration-300 disabled:opacity-60"
                  style={{
                    background: status==='sent' ? 'linear-gradient(135deg,#00ff9d20,#00ff9d10)' : 'linear-gradient(135deg,rgba(0,212,255,0.15),rgba(191,95,255,0.15))',
                    border: `1px solid ${status==='sent'?'#00ff9d50':'rgba(0,212,255,0.3)'}`,
                    color: status==='sent' ? '#00ff9d' : '#00d4ff',
                    clipPath: 'polygon(8px 0%, 100% 0%, calc(100% - 8px) 100%, 0% 100%)',
                  }}
                >
                  {status==='idle'    && <><Send size={16}/> SEND MESSAGE</>}
                  {status==='sending' && <><span className="animate-spin inline-block w-4 h-4 border-2 border-[#00d4ff] border-t-transparent rounded-full"/> OPENING MAIL...</>}
                  {status==='sent'    && <>✓ MAIL CLIENT OPENED!</>}
                </motion.button>
                <p className="font-mono text-[10px] text-slate-600 text-center">Opens your mail app pre-filled with your message</p>
              </form>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
