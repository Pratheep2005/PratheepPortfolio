import { useEffect, useState } from "react"
import Hero from "./component/Hero.jsx"
import About from "./component/About.jsx"
import Skills from "./component/Skills.jsx"
import Projects from "./component/Projects.jsx"
import Contact from "./component/Contact.jsx"
import Learning from "./component/Learning.jsx"

function App() {
  const [activeSection, setActiveSection] = useState("home")
  const [menuOpen, setMenuOpen] = useState(false)
  const navItems = [
    { id: "about", label: "About" }, { id: "skills", label: "Stack" },
    { id: "projects", label: "Work" }, { id: "learning", label: "Learning" }, { id: "contact", label: "Contact" },
  ]

  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return
        entry.target.classList.add("is-visible")
        setActiveSection(entry.target.id)
      })
    }, { rootMargin: "-20% 0px -40% 0px", threshold: 0 })
    document.querySelectorAll("main section[id]").forEach((section) => observer.observe(section))
    return () => observer.disconnect()
  }, [])

  return (
    <div className="site-bg">
      <header className="top-nav">
        <a className="brand" href="#home" aria-label="Mervin home">
          <span> </span>
         Arockia Pratheep 
        </a>

        <button className="menu-toggle" type="button" aria-label="Toggle navigation menu" aria-expanded={menuOpen} onClick={() => setMenuOpen((open) => !open)}>
          <span></span><span></span>
        </button>
        <nav className={menuOpen ? "nav-links is-open" : "nav-links"} aria-label="Portfolio sections">
          {navItems.map((item) => (
            <a className={activeSection === item.id ? "is-active" : undefined} href={`#${item.id}`} key={item.id} onClick={() => setMenuOpen(false)}>{item.label}</a>
          ))}
        </nav>
      </header>
      <main className="portfolio-shell">
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Learning />
        <Contact />
      </main>
      <footer className="site-footer portfolio-shell">
        <a className="brand" href="#home" aria-label="Mervin home">
          <span>M</span>
          Arockia Pratheep K
        </a>
        <nav aria-label="Social and contact links">
          <a href="mailto:pratheepk2005@gmail.com">Email</a>
          <a href="https://github.com/Pratheep2005/" target="_blank" rel="noreferrer">GitHub</a>
          <a href="https://www.linkedin.com/in/arockia-pratheep-1b4b96309/" target="_blank" rel="noreferrer">LinkedIn</a>
          <a href="https://wa.me/9163847336705" target="_blank" rel="noreferrer">WhatsApp</a>
        </nav>
      </footer>
    </div>
  )
}

export default App
