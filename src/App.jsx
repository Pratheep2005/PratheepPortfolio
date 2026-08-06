import Hero from "./component/Hero.jsx"
import About from "./component/About.jsx"
import Skills from "./component/Skills.jsx"
import Projects from "./component/Projects.jsx"
import Contact from "./component/Contact.jsx"
import Learning from "./component/Learning.jsx"

function App() {
  return (
    <div className="site-bg">
      <header className="top-nav">
        <a className="brand" href="#home" aria-label="Mervin home">
          <span>M </span>
          Mervin
        </a>

        <nav aria-label="Portfolio sections">
          <a href="#about">About</a>
          <a href="#skills">Skills</a>
          <a href="#projects">Projects</a>
          <a href="#learning">Learning</a>
          <a href="#contact">Contact</a>
        </nav>
      </header>
      <main className="portfolio-shell">
        <Hero />
        <Projects />
        <Learning/>
        <About />
        <Skills />
        <Contact />
      </main>
    </div>
  )
}

export default App
