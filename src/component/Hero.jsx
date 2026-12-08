export default function Hero() {
  const highlights = [
    { value: "Front - End", label: "React interfaces with secure services" },
  ]

  return (
    <section className="hero" id="home" data-reveal>
      <div className="hero-copy">
        <div className="availability"><span></span>Available for Software Engineering roles</div>
        <p className="eyebrow">Front-End Developer </p>
        <h1>Hi, I&apos;m <span>Arockia Pratheep.</span></h1>
        <h2>I build modern web applications and scalable software solutions.</h2>
        <p>Computer Science Engineering graduate focused on frontend development using React.js, with experience in building responsive, interactive, and user-friendly web applications.</p>
        <p>I enjoy solving real-world problems through clean code, efficient application design, and modern web technologies, while continuously strengthening my software development skills.</p>
        <p>• React.js Development • Frontend Engineering</p>
        <div className="btns" aria-label="Primary actions">
          <a className="btn primary" href="#projects">Explore my work <span aria-hidden="true">↗</span></a>
          <a className="btn secondary" href="/Pratheep.pdf" download>Download resume</a>
        </div>
        <div className="hero-stats" aria-label="Development strengths">
          {highlights.map((item) => <div className="stat-card" key={item.value}><strong>{item.value}</strong><span>{item.label}</span></div>)}
        </div>
      </div>

      <div className="hero-visual" aria-label="Profile and engineering summary">
        <div className="floating-note note-top"><span>01</span> Build with intent</div>
        <div className="floating-note note-bottom"><i></i> Systems in progress</div>
        <div className="profile-card">
          <div className="profile-frame"><img src="/profile.jpeg" alt="Portrait of Mervin" /></div>
          <div className="profile-meta"><span className="status-dot"></span><div><strong>Mervin</strong><p>Full-stack developer</p></div></div>
        </div>
        <div className="code-card">
          <div className="window-dots" aria-hidden="true"><span></span><span></span><span></span></div>
          <pre>{`const focus = {
  backend: ["auth", "apis", "db"],
  frontend: ["react", "clean-ui"],
  mindset: "secure + scalable"
}`}</pre>
        </div>
      </div>
    </section>
  )
}
