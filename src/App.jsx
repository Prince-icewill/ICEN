import { useState, useEffect } from 'react'
import Cursor   from './components/Cursor'
import Loader   from './components/Loader'
import Nav      from './components/Nav'
import Hero     from './components/Hero'
import Marquee  from './components/Marquee'
import About    from './components/About'
import Services from './components/Services'
import Work     from './components/Work'
import Packages from './components/Packages'
import Process  from './components/Process'
import Contact  from './components/Contact'
import Footer   from './components/Footer'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

export default function App() {
  const [loaderDone, setLoaderDone] = useState(false)

  useEffect(() => {
    if (!loaderDone) return

    // Scroll reveals — runs after loader exits
    const revealEls = document.querySelectorAll('.reveal')
    revealEls.forEach(el => {
      gsap.to(el, {
        opacity: 1,
        y: 0,
        duration: 0.9,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: el,
          start: 'top 83%',
          once: true,
        },
      })
    })

    // Smooth anchor links
    const links = document.querySelectorAll('a[href^="#"]')
    const handleClick = e => {
      const href = e.currentTarget.getAttribute('href')
      const target = document.querySelector(href)
      if (target) {
        e.preventDefault()
        target.scrollIntoView({ behavior: 'smooth' })
      }
    }
    links.forEach(l => l.addEventListener('click', handleClick))
    return () => links.forEach(l => l.removeEventListener('click', handleClick))
  }, [loaderDone])

  return (
    <>
      <Cursor />
      <Loader onDone={() => setLoaderDone(true)} />
      <Nav />
      <main>
        <Hero loaderDone={loaderDone} />
        <Marquee />
        <About />
        <Services />
        <Work />
        <Packages />
        <Process />
        <Contact />
      </main>
      <Footer />
    </>
  )
}
