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

  const toggleTheme = () => {
    const newTheme = theme === 'dark' ? 'light' : 'dark'
    setTheme(newTheme)
    document.body.className = newTheme === 'light' ? 'light' : ''
  }

  useEffect(() => {
    const mainEl = document.getElementById('main-content')
    if (!mainEl) return
    const links = document.querySelectorAll('nav[aria-label="Primary navigation"] a')
    const setActive = (id) => {
      links.forEach(a => a.classList.toggle('active', a.getAttribute('href') === '#' + id))
    }

    const obs = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActive(entry.target.id)
          }
        }
      },
      { rootMargin: '-40% 0px -50% 0px', threshold: 0 }
    )

    const observeSections = () => {
      mainEl.querySelectorAll('section[id]').forEach(s => obs.observe(s))
    }
    observeSections()

    const mutObs = new MutationObserver(observeSections)
    mutObs.observe(mainEl, { childList: true, subtree: true })

    return () => {
      obs.disconnect()
      mutObs.disconnect()
    }
  }, [])

  return (
    <>
      <SEO
        title="Harish A — Full Stack Developer | React.js & Python"
        description="Portfolio of Harish A, MCA student and Full Stack Software Developer building React.js, JavaScript, Python, Flask, Node.js, and AI web applications."
        type="website"
      />
      <a href="#main-content" className="skip-link">Skip to main content</a>
      <header>
        <Navbar theme={theme} toggleTheme={toggleTheme} />
      </header>
      <main id="main-content">
        <Hero />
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
