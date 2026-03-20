'use client'
import { useEffect, useRef } from 'react'

interface P { x:number; y:number; vx:number; vy:number; r:number; o:number; c:string; ph:number; ps:number }

export default function Particles() {
  const cv = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = cv.current; if (!canvas) return
    const ctx = canvas.getContext('2d'); if (!ctx) return
    const cols = ['#00d4ff','#bf5fff','#ff2d78','#00ff9d']
    let ps: P[] = [], id: number, mx = -9999, my = -9999

    const resize = () => { canvas.width = window.innerWidth; canvas.height = window.innerHeight }
    const init = () => {
      ps = []
      const n = Math.min(Math.floor(canvas.width * canvas.height / 14000), 90)
      for (let i=0;i<n;i++) ps.push({
        x: Math.random()*canvas.width, y: Math.random()*canvas.height,
        vx:(Math.random()-.5)*.35, vy:(Math.random()-.5)*.35,
        r: Math.random()*1.8+.4, o: Math.random()*.55+.2,
        c: cols[Math.floor(Math.random()*cols.length)],
        ph: Math.random()*Math.PI*2, ps: Math.random()*.02+.008
      })
    }

    const draw = () => {
      ctx.clearRect(0,0,canvas.width,canvas.height)
      // connections
      for (let i=0;i<ps.length;i++) for (let j=i+1;j<ps.length;j++) {
        const dx=ps[i].x-ps[j].x, dy=ps[i].y-ps[j].y, d=Math.sqrt(dx*dx+dy*dy)
        if (d<140) {
          ctx.save(); ctx.globalAlpha=(1-d/140)*.12; ctx.strokeStyle=ps[i].c
          ctx.lineWidth=.5; ctx.beginPath(); ctx.moveTo(ps[i].x,ps[i].y); ctx.lineTo(ps[j].x,ps[j].y); ctx.stroke(); ctx.restore()
        }
      }
      // particles
      ps.forEach(p => {
        p.ph += p.ps
        const dx=p.x-mx, dy=p.y-my, d=Math.sqrt(dx*dx+dy*dy)
        if (d<90) { p.vx+=(dx/d)*.4; p.vy+=(dy/d)*.4 }
        const sp=Math.sqrt(p.vx*p.vx+p.vy*p.vy)
        if (sp>1.4) { p.vx=(p.vx/sp)*1.4; p.vy=(p.vy/sp)*1.4 }
        p.vx*=.99; p.vy*=.99; p.x+=p.vx; p.y+=p.vy
        if (p.x<0||p.x>canvas.width)  p.vx*=-1
        if (p.y<0||p.y>canvas.height) p.vy*=-1
        p.x=Math.max(0,Math.min(canvas.width,p.x)); p.y=Math.max(0,Math.min(canvas.height,p.y))
        const po = p.o*(0.65+0.35*Math.sin(p.ph))
        ctx.save(); ctx.globalAlpha=po; ctx.fillStyle=p.c
        ctx.shadowBlur=7; ctx.shadowColor=p.c
        ctx.beginPath(); ctx.arc(p.x,p.y,p.r,0,Math.PI*2); ctx.fill(); ctx.restore()
      })
      id = requestAnimationFrame(draw)
    }

    resize(); init(); draw()
    window.addEventListener('resize',()=>{resize();init()})
    window.addEventListener('mousemove',e=>{mx=e.clientX;my=e.clientY})
    return () => cancelAnimationFrame(id)
  },[])

  return <canvas ref={cv} className="fixed inset-0 pointer-events-none z-0" />
}
