'use client'
import { useEffect, useRef } from 'react'

export default function Cursor() {
  const dot  = useRef<HTMLDivElement>(null)
  const ring = useRef<HTMLDivElement>(null)

  useEffect(() => {
    let mx = 0, my = 0, rx = 0, ry = 0
    const move = (e: MouseEvent) => {
      mx = e.clientX; my = e.clientY
      if (dot.current) { dot.current.style.left = mx+'px'; dot.current.style.top = my+'px' }
    }
    const raf = () => {
      rx += (mx - rx) * .13; ry += (my - ry) * .13
      if (ring.current) { ring.current.style.left = rx+'px'; ring.current.style.top = ry+'px' }
      requestAnimationFrame(raf)
    }
    const over  = () => ring.current?.classList.add('hov')
    const out   = () => ring.current?.classList.remove('hov')
    document.addEventListener('mousemove', move)
    document.querySelectorAll('a,button,[data-hover]').forEach(el => {
      el.addEventListener('mouseenter', over); el.addEventListener('mouseleave', out)
    })
    raf()
    return () => document.removeEventListener('mousemove', move)
  }, [])

  return (
    <>
      <div ref={dot}  className="c-dot  hidden md:block" />
      <div ref={ring} className="c-ring hidden md:block" />
    </>
  )
}
