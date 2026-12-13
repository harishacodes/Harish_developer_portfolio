export default function Footer() {
  return (
    <footer className="footer">
      <div role="navigation" aria-label="Footer navigation" className="footer-nav">
        <a href="#hero">Home</a>
        <a href="#about">About</a>
        <a href="#skills">Skills</a>
        <a href="#projects">Projects</a>
        <a href="#experience">Experience</a>
        <a href="#edu-cert">Education</a>
        <a href="#contact">Contact</a>
        <a href="/Harish_Resume.pdf" download="Harish_Resume.pdf">Resume</a>
      </div>
      <p>
        Designed &amp; Built by <span>HARISH A</span> — Full Stack Developer · © 2026
        &nbsp;·&nbsp; <a href="mailto:harishcodes07@gmail.com" style={{ color: 'inherit', textDecoration: 'none' }}>harishcodes07@gmail.com</a>
      </p>
    </footer>
  )
}
