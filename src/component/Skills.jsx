export default function Skills() {
    const skillGroups = [ 
        { title: "Frontend", description: "Clean interfaces and layouts", skills: ['HTML','CSS','JS',"React js","React Ts"] },
        { title: "Backend", description: "APIs, routing, and services", skills: ["Node.js", "Express","Go"] },
        { title: "Database", description: "Data persistence and modeling", skills: ["MongoDB","MySql"] },
        { title: "DevOps", description: "Deployment-aware application delivery", skills: ["Vercel", "Environment Config"] },
        { title: "Tools", description: "Daily development workflow", skills: ["Git", "Postman", "VS Code"] },
    ]

    return (
        <section className="section skills-section" id="skills" data-reveal>
            <div className="section-heading">
                <p className="eyebrow">Skills</p>
                <h2>Core stack for scalable web applications.</h2>
            </div>

            <div className="skills-grid">
                {skillGroups.map((group) => (
                    <article className="card skill-card" key={group.title}>
                        <div className="card-topline"></div>
                        <h3>{group.title}</h3>
                        <p>{group.description}</p>
                        <div className="pill-row">
                            {group.skills.map((skill) => (
                                <span className="pill" key={skill}>{skill}</span>
                            ))}
                        </div>
                    </article>
                ))}
            </div>
        </section>
    )
}
