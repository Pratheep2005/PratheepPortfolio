export default function About() {
    const strengths = [
        "JWT authentication & secure APIs",
        "REST API design & backend architecture",
        "MongoDB data modeling",
        "React (TypeScript) UI development",
    ]

    return (
        <section className="section about-section" id="about" data-reveal>
            <div className="section-heading">
                <p className="eyebrow">About</p>
                <h2>Full-Stack Developer focused on backend systems and scalable applications.</h2>
            </div>

            <div className="about-layout">
                <div className="about-card">
                    <p>
                        I’m a full-stack developer with a strong focus on backend engineering, building secure APIs, authentication systems, and scalable web applications.
                        I work with Node.js, Go, and MongoDB on the backend, and React with TypeScript on the frontend to create clean and functional user interfaces.
                        I have solved 60+ Data Structures and Algorithms problems to strengthen my problem-solving skills and approach to building efficient systems.
                        I focus on writing maintainable code and continuously improving my understanding of real-world application architecture.
                    </p>
                </div>

                <div className="capability-card">
                    <h3>What I focus on</h3>
                    <ul>
                        {strengths.map((strength) => (
                            <li key={strength}>{strength}</li>
                        ))}
                    </ul>
                </div>
            </div>
            <div className="journey" aria-label="Engineering approach">
                <div><span>01</span><strong>Design the system</strong><p>Start with clear data flow, interfaces, and practical constraints.</p></div>
                <div><span>02</span><strong>Build the foundations</strong><p>Focus on secure APIs, authentication, and maintainable backend structure.</p></div>
                <div><span>03</span><strong>Refine the experience</strong><p>Connect reliable services to clean, purposeful user interfaces.</p></div>
            </div>
        </section>
    )
}
