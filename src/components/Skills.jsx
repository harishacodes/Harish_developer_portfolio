import { useState, useEffect, useRef } from 'react'
import Tilt3D from './Tilt3D'

const CIRC = 2 * Math.PI * 42

const TABS = [
  {
    key: 'frontend', icon: '⚡', label: 'Frontend',
    skills: [
      { icon:'🌐', name:'HTML & CSS',    sub:'Core Web',      pct:92, cls:'rc-cyan'   },
      { icon:'⚡', name:'JavaScript',    sub:'ES6+',          pct:80, cls:'rc-pink'   },
      { icon:'⚛',  name:'React.js',      sub:'Component UI',  pct:85, cls:'rc-cyan'   },
      { icon:'🎨', name:'Tailwind CSS',  sub:'Utility-First', pct:88, cls:'rc-amber'  },
      { icon:'🅱',  name:'Bootstrap',     sub:'CSS Framework', pct:76, cls:'rc-purple' },
      { icon:'📱', name:'Responsive',    sub:'Mobile-First',  pct:70, cls:'rc-green'  },
    ]
  },
  {
    key: 'backend', icon: '⚙', label: 'Backend',
    skills: [
      { icon:'🐍', name:'Python',        sub:'Flask/Scripts', pct:76, cls:'rc-amber'  },
      { icon:'🟢', name:'Node.js',       sub:'Server Side',   pct:68, cls:'rc-green'  },
      { icon:'🔗', name:'REST API',      sub:'API Design',    pct:74, cls:'rc-cyan'   },
      { icon:'🗄',  name:'MySQL',         sub:'Relational DB', pct:68, cls:'rc-pink'   },
      { icon:'🤖', name:'Gemini AI API', sub:'AI Integration',pct:72, cls:'rc-purple' },
      { icon:'🍃', name:'MongoDB',       sub:'NoSQL·Learning',pct:65, cls:'rc-amber'  },
    ]
  },
  {
    key: 'tools', icon: '🛠', label: 'Tools & Design',
    skills: [
      { icon:'🐙', name:'Git & GitHub', sub:'Version Control',pct:82, cls:'rc-pink'   },
      { icon:'🎨', name:'Figma',        sub:'UI Design',       pct:76, cls:'rc-purple' },
      { icon:'🖼',  name:'Photoshop',   sub:'Image Editing',   pct:65, cls:'rc-cyan'   },
      { icon:'💼', name:'MS Office',   sub:'Productivity',    pct:80, cls:'rc-green'  },
      { icon:'🔍', name:'Debugging',   sub:'Dev Tools',       pct:78, cls:'rc-amber'  },
    ]
  }
]

const PILLS = ['HTML','CSS','JavaScript','React.js','Tailwind CSS','Bootstrap','Python','Flask','Node.js','MySQL','REST API','Gemini AI API','Git','GitHub','Figma','Photoshop']

function RingCard({ icon, name, sub, pct, cls, animate }) {
  const offset = animate ? CIRC - (pct / 100) * CIRC : CIRC
  return (
    <Tilt3D className={`ring-card ${cls}`} maxTilt={9} scale={1.03}>
      <div className="ring-wrap">
        <svg className="ring-svg" viewBox="0 0 96 96" aria-hidden="true">
          <circle className="ring-track" cx="48" cy="48" r="42" />
          <circle
            className="ring-fill" cx="48" cy="48" r="42"
            style={{
              strokeDasharray: CIRC,
              strokeDashoffset: offset,
              transition: animate ? 'stroke-dashoffset 1.4s cubic-bezier(.25,.46,.45,.94)' : 'none'
            }}
          />
        </svg>
        <div className="ring-label">
          <div className="ring-icon" aria-hidden="true">{icon}</div>
          <div className="ring-pct">{pct}%</div>
        </div>
      </div>
      <h3 className="ring-name" style={{ fontWeight: 400 }}>{name}</h3>
      <div className="ring-sub">{sub}</div>
    </Tilt3D>
  )
}

export default function Skills() {
  const [activeTab, setActiveTab] = useState('frontend')
  const [animate, setAnimate] = useState(false)
  const ref = useRef(null)

  useEffect(() => {
    const obs = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setAnimate(true)
          obs.disconnect()
        }
      },
      { threshold: 0 }
    )
    if (ref.current) obs.observe(ref.current)
    return () => obs.disconnect()
  }, [])

  const switchTab = (key) => {
    setAnimate(false)
    setActiveTab(key)
    setTimeout(() => setAnimate(true), 60)
  }

  const current = TABS.find(t => t.key === activeTab)

  return (
    <section id="skills" ref={ref} aria-labelledby="skills-heading">
      <div className="section-header">
        <span className="section-num" aria-hidden="true">03</span>
        <h2 id="skills-heading" className="section-title">Skills</h2>
        <div className="section-line" aria-hidden="true"></div>
      </div>

      <div className="skill-tabs" role="tablist" aria-label="Skill categories">
        {TABS.map(t => (
          <button
            key={t.key}
            id={`tab-${t.key}`}
            type="button"
            role="tab"
            aria-selected={activeTab === t.key}
            aria-controls={`panel-${t.key}`}
            className={`skill-tab${activeTab === t.key ? ' active' : ''}`}
            onClick={() => switchTab(t.key)}
          >
            <span><span aria-hidden="true">{t.icon}</span> {t.label}</span>
          </button>
        ))}
      </div>

      <div id={`panel-${activeTab}`} className="ring-grid" role="tabpanel" aria-labelledby={`tab-${activeTab}`}>
        {current.skills.map(s => <RingCard key={s.name} {...s} animate={animate} />)}
      </div>

      <ul className="tech-cloud" aria-label="All technologies" style={{ listStyle: 'none' }}>
        {PILLS.map(p => <li key={p} className="tc-pill">{p}</li>)}
      </ul>
    </section>
  )
}
