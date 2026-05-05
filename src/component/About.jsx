export default function About() {
    const strengths = [
        "JWT authentication & secure APIs",
        "REST API design & backend architecture",
        "MongoDB data modeling",
        "React (TypeScript) UI development",
    ]

    return (
        <section className="section about-section" id="about">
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
        </section>
    )
}
