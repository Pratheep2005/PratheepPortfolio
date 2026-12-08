export default function About() {
    const strengths = [
        "Building responsive web applications using React.js",
        "JavaScript & modern frontend developmen",
        "MongoDB data modeling",
        "Problem-solving & writing clean, maintainable code",
    ]

    return (
        <section className="section about-section" id="about" data-reveal>
            <div className="section-heading">
                <p className="eyebrow">About</p>
                <h2>Computer Science Engineering Graduate focused on backend systems and modern web applications.</h2>
            </div>

            <div className="about-layout">
                <div className="about-card">
                    <p>
                       I’m a Computer Science Engineering graduate with a strong interest in backend engineering and full-stack development. I have hands-on experience building web applications using Node.js, Go, and MongoDB on the backend, along with React and TypeScript on the frontend. I have solved 60+ Data Structures and Algorithms problems, strengthening my problem-solving and logical thinking skills. I focus on writing clean, maintainable code, developing efficient applications, and continuously improving my understanding of real-world software architecture.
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
                <div><span>01</span><strong>Understand the problem</strong><p>Analyze requirements, define clear objectives, and plan practical solutions.</p></div>
                <div><span>02</span><strong>Develop the solution</strong><p>Build functional web applications using modern technologies and maintainable code.</p></div>
                <div><span>03</span><strong>Improve and deliver</strong><p>Refine application performance, enhance user experience, and deliver reliable solutions.</p></div>
            </div>
        </section>
    )
}
