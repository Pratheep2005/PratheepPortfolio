export default function Skills() {
    const skillGroups = [ 
        { title: "Frontend", description: "Responsive interfaces and modern UI development", skills: ["React.js" , "JavaScript" ,"Tailwind CSS ", "HTML5" ," CSS3"] },
        { title: "Backend", description: "Server-side development and application logic", skills: ["Node.js"] },
        { title: "Database", description: "Data persistence and modeling", skills: ["MongoDB"] },
        { title: "DevOps", description: "Deployment-aware application delivery", skills: ["Vercel", "Environment Config"] },
        { title: "Tools", description: "Development, testing, and deployment workflow", skills: ["Git", "Postman", "VS Code",] },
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
