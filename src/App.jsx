import { Suspense, lazy, useEffect, useState } from 'react'
import SEO from './components/SEO'
import Navbar from './components/Navbar'
import Hero from './components/Hero'

const About = lazy(() => import('./components/About'))
const Skills = lazy(() => import('./components/Skills'))
const Projects = lazy(() => import('./components/Projects'))
const Experience = lazy(() => import('./components/Experience'))
const Education = lazy(() => import('./components/Education'))
const Contact = lazy(() => import('./components/Contact'))
const Footer = lazy(() => import('./components/Footer'))

export default function App() {
  const [theme, setTheme] = useState('dark')

  useEffect(() => {
    const isLight = document.documentElement.classList.contains('light')
    setTheme(isLight ? 'light' : 'dark')
  }, [])

  const toggleTheme = () => {
    const next = theme === 'dark' ? 'light' : 'dark'
    setTheme(next)
    document.documentElement.classList.toggle('light', next === 'light')
    try {
      localStorage.setItem('portfolio-theme', next)
    } catch {}
    const themeMeta = document.querySelector('meta[name="theme-color"]')
    if (themeMeta) {
      themeMeta.setAttribute('content', next === 'light' ? '#f4f6fb' : '#060608')
    }
  }

  useEffect(() => {
    const mainEl = document.getElementById('main-content')
    if (!mainEl) return

    const getNavLinks = () =>
      document.querySelectorAll('.site-header nav a[href^="#"]')

    const setActive = (id) => {
      getNavLinks().forEach((a) =>
        a.classList.toggle('active', a.getAttribute('href') === '#' + id)
      )
    }

    const sectionObs = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActive(entry.target.id)
          }
        }
      },
      { rootMargin: '-35% 0px -55% 0px', threshold: 0 }
    )

    const revealObs = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible')
            revealObs.unobserve(entry.target)
          }
        }
      },
      { rootMargin: '0px 0px -8% 0px', threshold: 0.04 }
    )

    const observeElements = () => {
      mainEl.querySelectorAll('section[id]').forEach((s) => {
        sectionObs.observe(s)
        if (s.id !== 'hero' && !s.classList.contains('reveal-ready')) {
          s.classList.add('reveal-ready')
          const rect = s.getBoundingClientRect()
          if (rect.top < window.innerHeight * 0.96) {
            s.classList.add('is-visible')
          } else {
            revealObs.observe(s)
          }
        }
      })
    }

    observeElements()

    const mutObs = new MutationObserver(observeElements)
    mutObs.observe(mainEl, { childList: true, subtree: true })

    let scrollRaf = 0
    const updateScrollProgress = () => {
      scrollRaf = 0
      const doc = document.documentElement
      const maxScroll = doc.scrollHeight - window.innerHeight
      const progress = maxScroll > 0 ? Math.min(1, Math.max(0, window.scrollY / maxScroll)) : 0
      doc.style.setProperty('--scroll-progress', progress.toFixed(4))
    }

    const onScroll = () => {
      if (!scrollRaf) {
        scrollRaf = requestAnimationFrame(updateScrollProgress)
      }
    }

    updateScrollProgress()
    window.addEventListener('scroll', onScroll, { passive: true })

    return () => {
      sectionObs.disconnect()
      revealObs.disconnect()
      mutObs.disconnect()
      window.removeEventListener('scroll', onScroll)
      if (scrollRaf) cancelAnimationFrame(scrollRaf)
    }
  }, [])

  return (
    <>
      <SEO
        title="Harish A — Full Stack Software Developer Portfolio"
        description="Harish A — Full Stack Software Developer & MCA student from India. Portfolio showcasing React.js, JavaScript, Python, Flask, Node.js, and AI web apps."
        type="website"
      />
      <a href="#main-content" className="skip-link">Skip to main content</a>
      <Navbar theme={theme} toggleTheme={toggleTheme} />
      <main id="main-content">
        <Hero theme={theme} />
        <Suspense fallback={null}>
          <About />
          <Skills />
          <Projects />
          <Experience />
          <Education />
          <Contact />
          <Footer />
        </Suspense>
      </main>
    </>
  )
}
