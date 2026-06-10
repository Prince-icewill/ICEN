import { useEffect, useRef } from 'react'
import gsap from 'gsap'

export default function Loader({ onDone }) {
  const loaderRef = useRef(null)
  const wordRef   = useRef(null)
  const barRef    = useRef(null)
  const subRef    = useRef(null)

  useEffect(() => {
    const tl = gsap.timeline({ onComplete: onDone })

    tl.to(wordRef.current, { y: '0%', duration: 0.9, ease: 'power4.out' })
      .to(barRef.current,  { width: 100, duration: 0.65, ease: 'power2.out' }, '-=0.3')
      .to(subRef.current,  { opacity: 1, duration: 0.5 }, '-=0.15')
      .to(loaderRef.current, {
          opacity: 0,
          duration: 0.55,
          ease: 'power2.in',
          delay: 0.55,
          onComplete: () => {
            if (loaderRef.current) loaderRef.current.style.display = 'none'
          },
        })
  }, [onDone])

  return (
    <div className="loader" ref={loaderRef}>
      <div className="ld-word">
        <span ref={wordRef} style={{ transform: 'translateY(110%)' }}>ICEN</span>
      </div>
      <div className="ld-bar" ref={barRef} />
      <div className="ld-sub" ref={subRef}>FREEZE. FOCUS. ELEVATE.</div>
    </div>
  )
}
