import portfolioImg from '../assets/portfolio.jpg'
import chatbotImg from '../assets/Ai-chatbot.jpg'
import expenseImg from '../assets/Hotel-bill.jpg'
import Tilt3D from './Tilt3D'

const PROJECTS = [
  {
    cls: 'p1',
    thumb: portfolioImg,
    width: 960,
    height: 421,
    alt: 'Harish A Full Stack Developer Portfolio website screenshot built with React.js and Tailwind CSS',
    tags: ['HTML', 'CSS', 'Tailwind', 'JS'],
    name: 'Personal Portfolio Website',
    desc: 'Designed and developed a fully responsive personal web developer portfolio with smooth scrolling, contact form, and mobile-first design.',
    live: '#hero', // TODO: replace with live Vercel URL after deployment if desired
    code: 'https://github.com/harishacodes/Portfolio',
  },
  {
    cls: 'p2',
    thumb: chatbotImg,
    width: 705,
    height: 412,
    alt: 'Gemini-powered AI Chatbot web application interface built by Harish A using Flask and Tailwind CSS',
    tags: [],
    name: 'AI Chatbot — Gemini Powered',
    desc: 'Full-stack AI chatbot with HTML/Tailwind frontend and Python Flask backend using Gemini API for real-time conversations.',
    live: 'https://github.com/harishacodes/Ai-Chatbot', // TODO: replace with live URL when deployed
    code: 'https://github.com/harishacodes/Ai-Chatbot',
  },
  {
    cls: 'p3',
    thumb: expenseImg,
    width: 960,
    height: 492,
    alt: 'Street Light Food Billing web application dashboard built by Harish A for order and sales management',
    tags: [],
    name: 'Food Billing application',
    desc: 'Street Light is a web-based billing application for managing food orders, generating bills, and tracking daily and monthly sales.',
    live: 'https://streetlightbillapp.netlify.app/',
    code: 'https://github.com/harishacodes/Hotel-Bill',
  },
  {
    cls: 'p4',
    visual: 'AI',
    tags: ['React', 'Flask', 'Gemini API', 'MySQL'],
    name: 'AI Study Companion',
    desc: 'A full-stack learning assistant that turns study topics into concise explanations, quizzes, and personalized revision plans.',
    features: ['AI-powered summaries and quizzes', 'Topic-based learning history', 'Responsive study dashboard'],
    live: '#contact', // TODO: replace with live project URL
    code: 'https://github.com/harishacodes', // TODO: replace with project repo URL
  },
  {
    cls: 'p5',
    visual: 'MERN',
    tags: ['React', 'Node.js', 'Express', 'MongoDB'],
    name: 'Team Task Workspace',
    desc: 'A collaborative project workspace for creating tasks, assigning teammates, tracking progress, and managing deadlines.',
    features: ['JWT-based authentication', 'Role-based task assignment', 'Live status and activity updates'],
    live: '#contact', // TODO: replace with live project URL
    code: 'https://github.com/harishacodes', // TODO: replace with project repo URL
  },
  {
    cls: 'p6',
    visual: 'BUDGET',
    tags: ['React', 'Node.js', 'MySQL', 'Chart.js'],
    name: 'Smart Expense Tracker',
    desc: 'A practical finance dashboard for recording expenses, setting budgets, and visualizing monthly spending patterns.',
    features: ['Category-wise spending analytics', 'Budget alerts and monthly reports', 'Secure REST API data storage'],
    live: '#contact', // TODO: replace with live project URL
    code: 'https://github.com/harishacodes', // TODO: replace with project repo URL
  },
]

export default function Projects() {
  return (
    <section id="projects" aria-labelledby="projects-heading">
      <div className="section-header">
        <span className="section-num" aria-hidden="true">04</span>
        <h2 id="projects-heading" className="section-title">Projects</h2>
        <div className="section-line" aria-hidden="true"></div>
      </div>

      <div className="projects-grid">
        {PROJECTS.map((p) => {
          const isLiveExternal = p.live.startsWith('http')
          const isCodeExternal = p.code.startsWith('http')
          return (
            <Tilt3D as="article" key={p.name} className={`project-card ${p.cls}`} maxTilt={6} scale={1.015}>

              <div className="p-thumb">
                {p.thumb
                  ? (
                    <img
                      src={p.thumb}
                      alt={p.alt}
                      width={p.width}
                      height={p.height}
                      loading="lazy"
                      decoding="async"
                    />
                  )
                  : <div className="p-visual" aria-hidden="true">{p.visual}</div>
                }

                <div className="p-tags">
                  {p.tags.map((t) => (
                    <span key={t} className="ptag">{t}</span>
                  ))}
                </div>
              </div>

              <div className="p-body">
                <h3 className="p-name">{p.name}</h3>
                <p className="p-desc">{p.desc}</p>
                {p.features && (
                  <ul className="p-features">
                    {p.features.map(feature => <li key={feature}>{feature}</li>)}
                  </ul>
                )}

                <div className="p-links">
                  <a
                    href={p.live}
                    target={isLiveExternal ? '_blank' : undefined}
                    rel={isLiveExternal ? 'noopener noreferrer' : undefined}
                    aria-label={`${p.name} — Live`}
                    className="pl pl-live"
                  >
                    Live
                  </a>
                  <a
                    href={p.code}
                    target={isCodeExternal ? '_blank' : undefined}
                    rel={isCodeExternal ? 'noopener noreferrer' : undefined}
                    aria-label={`${p.name} — GitHub`}
                    className="pl pl-code"
                  >
                    GitHub
                  </a>
                </div>
              </div>

            </Tilt3D>
          )
        })}
      </div>

      <div className="coming-soon-box">
        <div>
          <div style={{
            fontSize:'10px',
            letterSpacing:'.25em',
            textTransform:'uppercase',
            color:'var(--amber)',
            marginBottom:'7px'
          }}>
            // In Progress
          </div>

          <h3 style={{
            fontFamily:'Bebas Neue, sans-serif',
            fontSize:'26px',
            letterSpacing:'.04em',
            fontWeight: 400
          }}>
            More Projects Coming Soon
          </h3>

          <div style={{
            fontSize:'12px',
            color:'var(--gray)',
            marginTop:'5px'
          }}>
            Building MERN stack &amp; React projects. Follow GitHub for updates.
          </div>
        </div>

        <a
          href="https://github.com/harishacodes"
          target="_blank"
          rel="noopener noreferrer"
          className="btn btn-outline"
          style={{ whiteSpace:'nowrap' }}
        >
          GitHub ↗
        </a>
      </div>
    </section>
  )
}
