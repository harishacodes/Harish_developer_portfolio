import profileImg from '../assets/Harishimg.jpg'
import Tilt3D from './Tilt3D'

export default function About() {
  return (
    <section id="about" aria-labelledby="about-heading">
      <div className="section-header">
        <span className="section-num" aria-hidden="true">02</span>
        <h2 id="about-heading" className="section-title">About Me</h2>
        <div className="section-line" aria-hidden="true"></div>
      </div>
      <div className="about-grid">

        {/* Left: Photo + Terminal */}
        <div className="about-left">
          <div className="profile-photo-ring">
            <div className="profile-photo-inner">
              <img
                src={profileImg}
                alt="Harish A — Full Stack Software Developer and MCA Student Developer portrait"
                width="180"
                height="180"
                loading="eager"
                fetchpriority="high"
                decoding="async"
                style={{ width: '100%', height: '100%', objectFit: 'cover', borderRadius: '50%', aspectRatio: '1 / 1' }}
              />
            </div>
            <div className="profile-status" aria-hidden="true"></div>
          </div>

          <Tilt3D className="about-terminal" maxTilt={5} scale={1.01}>
            <div className="t-bar">
              <div className="t-dot" aria-hidden="true"></div>
              <div className="t-dot" aria-hidden="true"></div>
              <div className="t-dot" aria-hidden="true"></div>
              <span className="t-title">harish_profile.json</span>
            </div>
            <pre className="t-body" style={{ fontFamily: 'inherit', whiteSpace: 'pre-wrap' }}>
              <span className="tc">{'// Resume Data\n'}</span>
              {'{\n  '}
              <span className="tk">"name"</span>: <span className="ts">"Harish A"</span>,{'\n  '}
              <span className="tk">"email"</span>: <span className="ts">"harishcodes07@gmail.com"</span>,{'\n  '}
              <span className="tk">"phone"</span>: <span className="ts">"+91-6380240413"</span>,{'\n  '}
              <span className="tk">"location"</span>: <span className="ts">"Tiruvannamalai"</span>,{'\n  '}
              <span className="tk">"degree"</span>: <span className="ts">"BCA (2023–2026) · MCA"</span>,{'\n  '}
              <span className="tk">"cgpa"</span>: <span className="tv">8.2</span>,{'\n  '}
              <span className="tk">"github"</span>: <span className="ts">"harishacodes"</span>,{'\n  '}
              <span className="tk">"available"</span>: <span className="tv">true</span>
              {'\n}\n'}
              <span style={{ color:'var(--cyan)' }} aria-hidden="true">█</span>
            </pre>
          </Tilt3D>
        </div>

        {/* Right: Text */}
        <div className="about-text">
          <h3>From student to <br /><em>builder</em> — one <br />line at a time.</h3>
          <p>
            I&apos;m <strong>Harish A</strong>, an MCA student developer and aspiring Full Stack Software Developer specializing in React.js, JavaScript, and Tailwind CSS on the frontend. On the backend, I build REST APIs and scalable web applications using Python (Flask), Node.js, and MySQL — backed by hands-on software engineering experience from my <a href="#experience" className="inline-link">internships</a> at Kaashiv InfoTech, Chennai, and Upskill Campus.
          </p>
          <p>
            As a frontend developer, web application developer, and AI projects developer, I enjoy turning ideas into clean, responsive digital products. Explore my <a href="#skills" className="inline-link">technical skills</a>, <a href="#projects" className="inline-link">featured projects</a>, and <a href="#edu-cert" className="inline-link">education &amp; certifications</a>, or <a href="#contact" className="inline-link">contact me</a> for full-time, internship, or freelance opportunities.
          </p>
          <div className="about-stats">
            <div className="stat-card"><div className="stat-num">7+</div><div className="stat-label">Projects Built</div></div>
            <div className="stat-card"><div className="stat-num">8.2</div><div className="stat-label">CGPA</div></div>
            <div className="stat-card"><div className="stat-num">2</div><div className="stat-label">Internships Done</div></div>
            <div className="stat-card"><div className="stat-num">10</div><div className="stat-label">Certifications</div></div>
          </div>
        </div>
      </div>
    </section>
  )
}
