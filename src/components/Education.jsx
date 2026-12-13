const CERTS = [
  { org:'GUVI', name:'Build Your Own Ticketing App in a Week' },
  { org:'Learnz Development Hub', name:'First Step into Frontend Development with AI' },
  { org:'Cognitive Class.ai', name:'Python for Data Science' },
  { org:'Accenture', name:'Data Analytics and Visualization Job Simulation' },
  { org:'Edu tantr', name:'Prompt Engineering and Generative AI (Gen AI)' },
  { org:'Oracle', name:'Oracle Cloud Infrastructure 2025 Certified AI Foundations Associate' },
  { org:'Udacity', name:'AWS AI Practitioner Challenge' },
  { org:'Infosys Springboard', name:'Object Oriented Programming using Python' },
  { org:'HCLTech & Naukri Campus', name:'Naukri Campus Young Turks 2026' },
]

export default function Education() {
  return (
    <section id="edu-cert" aria-labelledby="education-heading">
      <div className="section-header">
        <span className="section-num" aria-hidden="true">06</span>
        <h2 id="education-heading" className="section-title">Education</h2>
        <div className="section-line" aria-hidden="true"></div>
      </div>
      <div className="edu-cert-grid">
        <div>
          <div className="edu-card">
            <div className="edu-tag">// Degree</div>
            <h3 className="edu-degree">Master of Computer Applications (MCA)</h3>
            <div className="edu-college">Hindusthan College of Arts and Science</div>
            <div className="edu-meta"><span aria-hidden="true">📍</span> India · 2026 – 2028</div>
            <div className="edu-cgpa">Pursuing</div>
            <div className="edu-cgpa-label">Master&apos;s Degree</div>
          </div>
          <div className="edu-card">
            <div className="edu-tag">// Degree</div>
            <h3 className="edu-degree">Bachelor of Computer Applications (BCA)</h3>
            <div className="edu-college">Shanmuga Industries Arts &amp; Science College</div>
            <div className="edu-meta"><span aria-hidden="true">📍</span> India · Jun 2023 – May 2026</div>
            <div className="edu-cgpa">8.2</div>
            <div className="edu-cgpa-label">CGPA / 10.0</div>
          </div>
          <div className="edu-card">
            <h3 className="edu-tag" style={{ fontWeight: 400 }}>// Online Profiles</h3>
            <div style={{ display:'flex', flexDirection:'column', gap:'13px', marginTop:'4px' }}>
              {[
                { href:'https://github.com/harishacodes', icon:'⌥', label:'github.com/harishacodes', external:true },
                { href:'https://www.linkedin.com/in/harish-a-496753305/', icon:'in', label:'linkedin.com/in/harish-a', external:true },
                { href:'#hero', icon:'🌐', label:'Harish A (Portfolio)', external:false },
              ].map(l => (
                <a
                  key={l.label}
                  href={l.href}
                  target={l.external ? '_blank' : undefined}
                  rel={l.external ? 'noopener noreferrer' : undefined}
                  style={{ textDecoration:'none', color:'var(--white)', fontSize:'12.5px', transition:'color .2s', display:'inline-flex', alignItems:'center', gap:'8px', minHeight:'32px' }}
                  onMouseOver={e => e.currentTarget.style.color='var(--cyan)'}
                  onMouseOut={e => e.currentTarget.style.color='var(--white)'}
                ><span aria-hidden="true">{l.icon}</span>{l.label}</a>
              ))}
            </div>
          </div>
        </div>
        <div>
          <h3 style={{ fontSize:'9.5px', letterSpacing:'.28em', textTransform:'uppercase', color:'var(--pink)', marginBottom:'20px', fontWeight:400 }}>// Certifications</h3>
          <div className="cert-list">
            {CERTS.map(c => (
              <div key={c.name} className="cert-card" style={c.muted ? { borderStyle:'dashed', opacity:.55 } : {}}>
                <div className="cert-copy">
                  <div className="cert-org" style={c.muted ? { color:'var(--gray)' } : {}}>{c.org}</div>
                  <div className="cert-name" style={c.muted ? { color:'var(--gray)' } : {}}>{c.name}</div>
                  {c.date && <div className="cert-date">Completed {c.date}</div>}
                  {c.credential && <a href={c.credential} target="_blank" rel="noopener noreferrer" className="cert-credential">Verify credential ↗</a>}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
