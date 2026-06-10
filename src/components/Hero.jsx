import { useEffect, useRef } from 'react'
import * as THREE from 'three'
import gsap from 'gsap'

export default function Hero({ loaderDone }) {
  const canvasRef = useRef(null)
  const rendererRef = useRef(null)

  /* ── Three.js particle system ── */
  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const scene    = new THREE.Scene()
    const camera   = new THREE.PerspectiveCamera(70, window.innerWidth / window.innerHeight, 0.1, 100)
    const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true })
    rendererRef.current = renderer
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
    renderer.setSize(window.innerWidth, window.innerHeight)
    camera.position.z = 5

    // Particles
    const N   = 220
    const geo = new THREE.BufferGeometry()
    const pos = new Float32Array(N * 3)
    const spd = new Float32Array(N)
    const amp = new Float32Array(N)
    for (let i = 0; i < N; i++) {
      pos[i * 3]     = (Math.random() - 0.5) * 18
      pos[i * 3 + 1] = (Math.random() - 0.5) * 14
      pos[i * 3 + 2] = (Math.random() - 0.5) * 10
      spd[i] = Math.random() * 0.005 + 0.002
      amp[i] = Math.random() * 2
    }
    geo.setAttribute('position', new THREE.BufferAttribute(pos, 3))
    const mat = new THREE.PointsMaterial({
      color: 0x8fa8c0, size: 0.045,
      transparent: true, opacity: 0.55, sizeAttenuation: true,
    })
    const pts = new THREE.Points(geo, mat)
    scene.add(pts)

    // Subtle grid
    const lineMat = new THREE.LineBasicMaterial({ color: 0x8fa8c0, transparent: true, opacity: 0.04 })
    for (let i = -4; i <= 4; i++) {
      const g1 = new THREE.BufferGeometry().setFromPoints([new THREE.Vector3(i * 2, -7, 0), new THREE.Vector3(i * 2, 7, 0)])
      const g2 = new THREE.BufferGeometry().setFromPoints([new THREE.Vector3(-9, i * 1.7, 0), new THREE.Vector3(9, i * 1.7, 0)])
      scene.add(new THREE.Line(g1, lineMat))
      scene.add(new THREE.Line(g2, lineMat))
    }

    let mx = 0, my = 0
    const onMove = e => {
      mx = (e.clientX / window.innerWidth  - 0.5) * 0.6
      my = (e.clientY / window.innerHeight - 0.5) * 0.4
    }
    window.addEventListener('mousemove', onMove)

    const clock = new THREE.Clock()
    let rafId
    const tick = () => {
      rafId = requestAnimationFrame(tick)
      const t = clock.getElapsedTime()
      const p = pts.geometry.attributes.position.array
      for (let i = 0; i < N; i++) {
        p[i * 3 + 1] += spd[i]
        if (p[i * 3 + 1] > 7) p[i * 3 + 1] = -7
        p[i * 3] += Math.sin(t * 0.3 + amp[i]) * 0.001
      }
      pts.geometry.attributes.position.needsUpdate = true
      pts.rotation.y = mx * 0.4 + t * 0.012
      pts.rotation.x = my * 0.25
      renderer.render(scene, camera)
    }
    tick()

    const onResize = () => {
      camera.aspect = window.innerWidth / window.innerHeight
      camera.updateProjectionMatrix()
      renderer.setSize(window.innerWidth, window.innerHeight)
    }
    window.addEventListener('resize', onResize)

    return () => {
      cancelAnimationFrame(rafId)
      window.removeEventListener('mousemove', onMove)
      window.removeEventListener('resize', onResize)
      renderer.dispose()
      geo.dispose()
      mat.dispose()
    }
  }, [])

  /* ── GSAP hero entrance (fires after loader) ── */
  useEffect(() => {
    if (!loaderDone) return

    gsap.to('.hero-h1 .line em', {
      y: '0%', duration: 1.1, stagger: 0.08, ease: 'power4.out', delay: 0.05,
    })
    gsap.to(['.hero-eye', '.hero-sub', '.hero-btns', '.scroll-ind'], {
      opacity: 1, y: 0, duration: 0.85, stagger: 0.13, ease: 'power3.out', delay: 0.4,
    })
  }, [loaderDone])

  return (
    <section id="hero" className="hero">
      <canvas ref={canvasRef} className="hero-canvas" />

      <div className="hero-inner">
        <p className="hero-eye">Premium Digital Studio — Lagos, Nigeria</p>

        <h1 className="hero-h1">
          {['BUILT', 'COLD.', 'BY', 'DESIGN.'].map(word => (
            <span key={word} className="line"><em>{word}</em></span>
          ))}
        </h1>

        <div className="hero-bot">
          <p className="hero-sub">
            We freeze the ordinary so your brand stands still and wins.
            Premium web experiences for businesses that refuse to be second.
          </p>
          <div className="hero-btns">
            <a href="#work"    className="btn-p">View Our Work</a>
            <a href="#contact" className="btn-s">Start a Project</a>
          </div>
        </div>
      </div>

      <div className="scroll-ind">
        <span>Scroll</span>
        <div className="scroll-ln" />
      </div>
    </section>
  )
}
