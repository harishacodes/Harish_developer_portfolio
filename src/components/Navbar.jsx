export default function Navbar({ theme, toggleTheme }) {
  return (
    <nav aria-label="Primary navigation">
      <a href="#hero" className="active">Home</a>
      <a href="#about">About</a>
      <a href="#skills">Skills</a>
      <a href="#projects">Projects</a>
      <a href="#experience">Experience</a>
      <a href="#edu-cert">Education</a>
      <a href="#contact">Contact</a>
      <button
        type="button"
        onClick={toggleTheme}
        aria-label={theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'}
        className="theme-toggle"
      >
        {theme === 'dark' ? '☀️' : '🌙'}
      </button>
    </nav>
  )
}
