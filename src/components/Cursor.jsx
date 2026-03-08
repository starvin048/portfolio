import { useEffect, useRef } from 'react'

export default function Cursor() {
  const dot = useRef(null)
  const ring = useRef(null)

  useEffect(() => {
    let mx = 0, my = 0, rx = 0, ry = 0
    const move = (e) => {
      mx = e.clientX; my = e.clientY
      dot.current.style.transform = `translate(${mx - 4}px,${my - 4}px)`
    }
    const tick = () => {
      rx += (mx - rx) * 0.1
      ry += (my - ry) * 0.1
      ring.current.style.transform = `translate(${rx - 18}px,${ry - 18}px)`
      requestAnimationFrame(tick)
    }
    document.addEventListener('mousemove', move)
    tick()
    const hover = () => { ring.current.style.width = '48px'; ring.current.style.height = '48px'; ring.current.style.opacity = '0.8' }
    const unhover = () => { ring.current.style.width = '36px'; ring.current.style.height = '36px'; ring.current.style.opacity = '0.4' }
    document.querySelectorAll('a,button,[data-hover]').forEach(el => {
      el.addEventListener('mouseenter', hover)
      el.addEventListener('mouseleave', unhover)
    })
    return () => document.removeEventListener('mousemove', move)
  }, [])

  return <>
    <div ref={dot} style={{ position:'fixed',top:0,left:0,width:8,height:8,background:'var(--violet)',borderRadius:'50%',pointerEvents:'none',zIndex:9999,willChange:'transform',transition:'background 0.2s' }} />
    <div ref={ring} style={{ position:'fixed',top:0,left:0,width:36,height:36,border:'1.5px solid var(--violet)',borderRadius:'50%',pointerEvents:'none',zIndex:9998,willChange:'transform',opacity:0.35,transition:'width 0.2s,height 0.2s,opacity 0.2s' }} />
  </>
}
