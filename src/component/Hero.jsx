export default function Hero() {
    const highlights = [
        { value: "Backend", label: "Auth, APIs, database design" },
        { value: "Full-stack", label: "React interfaces with secure services" },
        { value: "MERN", label: "Production-minded app architecture" },
    ]

    return (
        <section className="hero" id="home">
            <div className="hero-copy">
                <div className="availability">
                    <span></span>
                    Available for Software Engineering roles
                    
                </div>

                <p className="eyebrow">Full-Stack Developer (Backend-Focused)</p>

                <h1>Hi, I'm Mervin.</h1>

                <h2>I build scalable backend systems and modern web applications.</h2>

                <p>
                    Full-stack developer focused on backend engineering using Go and Node.js,
                    with frontend experience in React and TypeScript.
                </p>

                <p>
                    I design secure APIs, authentication systems, and structured applications
                    with clean architecture and real-world usability in mind.
                </p>

                <p>
                    60+ DSA problems solved • MERN Stack • Exploring Go for backend systems
                </p>

                <div className="btns" aria-label="Primary actions">
                    <a className="btn primary" href="#projects">View Projects</a>
                    <a className="btn secondary" href="./MervinResume.pdf" download>Download Resume</a>
                </div>

                <div className="hero-stats" aria-label="Development strengths">
                    {highlights.map((item) => (
                        <div className="stat-card" key={item.value}>
                            <strong>{item.value}</strong>
                            <span>{item.label}</span>
                        </div>
                    ))}
                </div>
            </div>

            <div className="hero-visual" aria-label="Profile and engineering summary">
                <div className="profile-card">
                    <div className="profile-frame">
                        <img src="/profile.png" alt="Mervin profile visual" />
                    </div>

                    <div className="profile-meta">
                        <span className="status-dot"></span>
                        <div>
                            <strong>Mervin</strong>
                            <p>Full-stack developer</p>
                        </div>
                    </div>
                </div>

                <div className="code-card">
                    <div className="window-dots" aria-hidden="true">
                        <span></span>
                        <span></span>
                        <span></span>
                    </div>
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
