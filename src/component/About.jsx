export default function About() {
    const strengths = [
        "JWT auth & secure routes",
        "REST APIs & backend architecture",
        "MongoDB & MySQL modeling",
        "Clean React UI",
    ]

    return (
        <section className="section about-section" id="about">
            <div className="section-heading">
                <p className="eyebrow">About</p>
                <h2>Backend-focused developer building scalable systems.</h2>
            </div>

            <div className="about-layout">
                <div className="about-card">
                    <p>
                        I’m a MERN stack developer focused on backend systems — building secure APIs, authentication flows, and scalable architectures.
                        I also create clean React interfaces and have solved 60+ DSA problems to strengthen my problem-solving skills.
                        I focus on writing maintainable code and designing systems that scale in real-world applications.
                        Currently evolving into a complete full-stack engineer with deeper system-level understanding.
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
