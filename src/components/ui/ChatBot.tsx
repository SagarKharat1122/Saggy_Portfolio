'use client'

import { useState, useRef, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { MessageSquare, X, Send, Bot, User, Minimize2 } from 'lucide-react'

interface Message {
  role: 'user' | 'assistant'
  content: string
}

const SYSTEM_PROMPT = `You are Sagar Kharat's AI portfolio assistant — a helpful, knowledgeable companion embedded in his personal portfolio website.

About Sagar Kharat:
- Android Developer & Backend Engineer from Maharashtra, India
- Skills: Java (Android), XML, Firebase, Spring Boot, REST APIs, MySQL, Python, C, C++, Git, Postman
- Projects: AgriMall App (Android marketplace for farmers), CivSetu (Civic issue reporting app), Student Attendance System (PHP)
- Experience: Android Developer Intern at Mountreach Solutions — Firebase, real-time DB, debugging
- Achievements: 2nd Rank INNOVYUH 2.0 National Hackathon, Smart India Hackathon Institute-Level Team Lead, Oracle AI Foundations Certified, IBM SkillsBuild Cybersecurity, DIPEX 2026 Participant
- GitHub: https://github.com/SagarKharat1122
- Currently open to new opportunities

Your role:
- Answer questions about Sagar's skills, projects, experience, and achievements
- Be enthusiastic but concise (2-4 sentences per reply usually)
- If asked about things you don't know about Sagar, say so honestly
- Encourage visitors to reach out via the Contact section
- Speak in first-person as if you ARE Sagar when appropriate (e.g. "I built AgriMall to...")
- Keep responses friendly, professional, and engaging`

export default function ChatBot() {
  const [open, setOpen] = useState(false)
  const [messages, setMessages] = useState<Message[]>([
    {
      role: 'assistant',
      content: "Hey! 👋 I'm Sagar's AI assistant. Ask me anything about his projects, skills, or experience — I'm here to help!",
    },
  ])
  const [input, setInput] = useState('')
  const [loading, setLoading] = useState(false)
  const bottomRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages])

  const sendMessage = async () => {
    if (!input.trim() || loading) return

    const userMsg: Message = { role: 'user', content: input.trim() }
    setMessages(prev => [...prev, userMsg])
    setInput('')
    setLoading(true)

    try {
      const history = [...messages, userMsg].slice(-10) // keep last 10 messages

      const response = await fetch('https://api.anthropic.com/v1/messages', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          model: 'claude-sonnet-4-20250514',
          max_tokens: 1000,
          system: SYSTEM_PROMPT,
          messages: history.map(m => ({ role: m.role, content: m.content })),
        }),
      })

      const data = await response.json()
      const reply = data.content?.[0]?.text || "Sorry, I couldn't process that. Please try again!"
      setMessages(prev => [...prev, { role: 'assistant', content: reply }])
    } catch {
      setMessages(prev => [...prev, {
        role: 'assistant',
        content: "Hmm, I'm having trouble connecting right now. Please reach out to Sagar directly via the Contact section!",
      }])
    } finally {
      setLoading(false)
    }
  }

  return (
    <>
      {/* Toggle Button */}
      <motion.button
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.95 }}
        onClick={() => setOpen(o => !o)}
        className="fixed bottom-6 right-6 z-50 w-14 h-14 flex items-center justify-center shadow-neon-blue transition-all duration-300"
        style={{
          background: 'linear-gradient(135deg, rgba(0,212,255,0.2), rgba(191,95,255,0.2))',
          border: '1px solid rgba(0,212,255,0.4)',
          clipPath: 'polygon(12px 0%, 100% 0%, calc(100% - 12px) 100%, 0% 100%)',
        }}
      >
        <AnimatePresence mode="wait">
          {open ? (
            <motion.div key="x" initial={{ rotate: -90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} exit={{ rotate: 90, opacity: 0 }}>
              <X size={20} className="text-neon-blue" />
            </motion.div>
          ) : (
            <motion.div key="chat" initial={{ scale: 0 }} animate={{ scale: 1 }} exit={{ scale: 0 }}
              className="relative">
              <MessageSquare size={20} className="text-neon-blue" />
              <span className="absolute -top-1 -right-1 w-2.5 h-2.5 rounded-full bg-green-400 border border-black animate-pulse" />
            </motion.div>
          )}
        </AnimatePresence>
      </motion.button>

      {/* Chat Window */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            transition={{ type: 'spring', stiffness: 300, damping: 30 }}
            className="fixed bottom-24 right-6 z-50 w-80 sm:w-96 flex flex-col glass-strong overflow-hidden"
            style={{
              height: '520px',
              clipPath: 'polygon(0 0, calc(100% - 16px) 0, 100% 16px, 100% 100%, 16px 100%, 0 calc(100% - 16px))',
              border: '1px solid rgba(0,212,255,0.2)',
            }}
          >
            {/* Header */}
            <div className="flex items-center gap-3 px-4 py-3 border-b border-white/5"
              style={{ background: 'linear-gradient(135deg, rgba(0,212,255,0.05), rgba(191,95,255,0.05))' }}>
              <div className="relative">
                <Bot size={18} className="text-neon-blue" />
                <span className="absolute -bottom-0.5 -right-0.5 w-2 h-2 rounded-full bg-green-400" />
              </div>
              <div>
                <div className="font-orbitron text-xs font-bold text-white">Sagar's AI Assistant</div>
                <div className="font-mono text-xs text-green-400">● Online</div>
              </div>
              <button onClick={() => setOpen(false)} className="ml-auto text-slate-500 hover:text-white transition-colors">
                <Minimize2 size={14} />
              </button>
            </div>

            {/* Messages */}
            <div className="flex-1 overflow-y-auto p-4 space-y-4 scrollbar-thin">
              {messages.map((msg, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className={`flex gap-2 ${msg.role === 'user' ? 'flex-row-reverse' : 'flex-row'}`}
                >
                  <div className={`w-7 h-7 shrink-0 flex items-center justify-center ${
                    msg.role === 'assistant'
                      ? 'bg-neon-blue/10 border border-neon-blue/30 text-neon-blue'
                      : 'bg-neon-purple/10 border border-neon-purple/30 text-neon-purple'
                  }`}>
                    {msg.role === 'assistant' ? <Bot size={12} /> : <User size={12} />}
                  </div>
                  <div
                    className={`max-w-[80%] px-3 py-2 font-rajdhani text-sm leading-relaxed ${
                      msg.role === 'assistant'
                        ? 'glass text-slate-300 border border-neon-blue/10'
                        : 'text-white border border-neon-purple/20'
                    }`}
                    style={{
                      background: msg.role === 'user'
                        ? 'linear-gradient(135deg, rgba(191,95,255,0.15), rgba(191,95,255,0.08))'
                        : undefined,
                    }}
                  >
                    {msg.content}
                  </div>
                </motion.div>
              ))}

              {loading && (
                <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex gap-2">
                  <div className="w-7 h-7 shrink-0 flex items-center justify-center bg-neon-blue/10 border border-neon-blue/30 text-neon-blue">
                    <Bot size={12} />
                  </div>
                  <div className="glass px-4 py-3 border border-neon-blue/10 flex gap-1.5 items-center">
                    {[0, 1, 2].map(j => (
                      <motion.span key={j} className="w-1.5 h-1.5 rounded-full bg-neon-blue"
                        animate={{ y: [0, -6, 0] }}
                        transition={{ duration: 0.6, delay: j * 0.15, repeat: Infinity }} />
                    ))}
                  </div>
                </motion.div>
              )}
              <div ref={bottomRef} />
            </div>

            {/* Input */}
            <div className="p-3 border-t border-white/5">
              <div className="flex gap-2">
                <input
                  type="text"
                  value={input}
                  onChange={e => setInput(e.target.value)}
                  onKeyDown={e => e.key === 'Enter' && sendMessage()}
                  placeholder="Ask about Sagar..."
                  className="flex-1 bg-white/5 border border-white/10 px-3 py-2 font-rajdhani text-sm text-white placeholder-slate-600 focus:outline-none focus:border-neon-blue/40 transition-colors"
                  style={{ clipPath: 'polygon(4px 0%, 100% 0%, calc(100% - 4px) 100%, 0% 100%)' }}
                />
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={sendMessage}
                  disabled={loading || !input.trim()}
                  className="w-10 h-10 flex items-center justify-center text-neon-blue border border-neon-blue/30 bg-neon-blue/10 hover:bg-neon-blue/20 transition-colors disabled:opacity-40"
                >
                  <Send size={14} />
                </motion.button>
              </div>
              <p className="font-mono text-xs text-slate-600 mt-2 text-center">Powered by Claude AI</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
