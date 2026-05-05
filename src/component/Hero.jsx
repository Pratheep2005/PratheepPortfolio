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
                    Available for full-stack roles
                </div>

                <p className="eyebrow">Backend focused full-stack engineer</p>
                <h1>Hi, I&apos;m Mervin.</h1>

                <h2>MERN Stack Developer (Junior) </h2>

                <p>
                    I build secure and scalable web applications with strong backend architecture and clean, functional user interfaces.
                </p>

                <p>
                    Focused on backend systems, API design, and real-world application structure — while growing into a complete full-stack engineer.
                </p>

                <p>
                    Full-Stack Developer | Backend-Focused Engineer
                    60+ DSA Problems Solved
                    MERN Stack | Go Backend Enthusiast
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
