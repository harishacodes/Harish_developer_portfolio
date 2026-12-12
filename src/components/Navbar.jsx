export default function Navbar({ theme, toggleTheme }) {
  return (
    <nav className="fixed top-[22px] left-1/2 -translate-x-1/2 z-[1000] flex gap-[3px] bg-brand-bg/90 backdrop-blur-[20px] border border-brand-border rounded-[50px] p-[6px]">
      <a href="#hero" className="active px-4 py-[7px] rounded-[50px] text-[10.5px] uppercase tracking-[.12em] text-brand-gray transition-all duration-220 hover:bg-brand-cyan hover:text-black hover:font-bold active:bg-brand-cyan active:text-black active:font-bold">Home</a>
      <a href="#about" className="px-4 py-[7px] rounded-[50px] text-[10.5px] uppercase tracking-[.12em] text-brand-gray transition-all duration-220 hover:bg-brand-cyan hover:text-black hover:font-bold">About</a>
      <a href="#skills" className="px-4 py-[7px] rounded-[50px] text-[10.5px] uppercase tracking-[.12em] text-brand-gray transition-all duration-220 hover:bg-brand-cyan hover:text-black hover:font-bold">Skills</a>
      <a href="#projects" className="px-4 py-[7px] rounded-[50px] text-[10.5px] uppercase tracking-[.12em] text-brand-gray transition-all duration-s220 hover:bg-brand-cyan hover:text-black hover:font-bold">projects</a>
      <a href="#experience" className="px-4 py-[7px] rounded-[50px] text-[10.5px] uppercase tracking-[.12em] text-brand-gray transition-all duration-220 hover:bg-brand-cyan hover:text-black hover:font-bold">Experience</a>
      <a href="#edu-cert" className="px-4 py-[7px] rounded-[50px] text-[10.5px] uppercase tracking-[.12em] text-brand-gray transition-all duration-220 hover:bg-brand-cyan hover:text-black hover:font-bold">Education</a>
      <a href="#contact" className="px-4 py-[7px] rounded-[50px] text-[10.5px] uppercase tracking-[.12em] text-brand-gray transition-all duration-220 hover:bg-brand-cyan hover:text-black hover:font-bold">Contact</a>
      <button
        onClick={toggleTheme}
        className="ml-2 px-3 py-1 rounded-full bg-brand-border text-brand-cyan text-[10px] font-bold uppercase transition-colors hover:bg-brand-cyan hover:text-black"
      >
        {theme === 'dark' ? '☀️' : '🌙'}
      </button>
    </nav>
  )
}
