export default function Projects() {
  const projects = [
    {
      title: "Searching Visualizer",
      description: "Built an interactive tool using React to visualize Linear and Binary Search algorithms with step-by-step execution.",
      stack: "React",
      link: "https://searching-visualizer-psi.vercel.app/",
      type: "Algorithm UI",
      photo: "./searching.png",
      git: "https://github.com/mervin-06/searching_visualizer"
    },
    {
      title: "Resume Builder",
      description: "Developed a React-based resume builder with structured input handling and real-time preview of resume sections.",
      stack: "React",
      link: "https://resume-builder-project-theta.vercel.app/",
      type: "Productivity App",
      photo: "./resume.png",
      git: "https://github.com/mervin-06/Resume_Builder_Project"
    },
    {
      title: "Expense Tracker",
      description: "Built a full-stack expense tracking application using React (TypeScript), Node.js, and MongoDB with JWT-based authentication, protected routes, and user-specific data management.",
      stack: "React (TypeScript), Node.js, MongoDB, JWT",
      link: "https://money-expense-frontend.vercel.app/",
      type: "Full-Stack App",
      photo: "./money.png",
      git: "https://github.com/mervin-06/money-expense-tracker"
    },
  ]

  return (
    <section className="section projects-section" id="projects" data-reveal>
      <div className="section-heading">
        <p className="eyebrow">Projects</p>
        <h2>Selected work built with clarity and scale in mind.</h2>
      </div>

      <div className="projects-grid">
        {projects.map((project) => (
          <article className="card project-card" key={project.title}>
            <div className="project-preview">
              <img src={project.photo} alt={`${project.title} preview`} />
              <span>{project.type}</span>
            </div>
            <div className="project-content">
              <div className="project-copy">
                <h3>{project.title}</h3>
                <p>{project.description}</p>
              </div>
              <div className="stack" aria-label={`${project.title} technologies`}>
                {project.stack.split(",").map((technology) => (
                  <span className="pill" key={`${project.title}-${technology.trim()}`}>{technology.trim()}</span>
                ))}
              </div>
              <div className="card-actions">
                <a
                  href={project.link || "#"}
                  className={project.link ? "text-link" : "text-link disabled"}
                  target={project.link ? "_blank" : undefined}
                  rel={project.link ? "noreferrer" : undefined}
                  aria-disabled={!project.link}
                >
                  Live demo <span aria-hidden="true">↗</span>
                </a>
                <a href={project.git}
                  target={project.git ? "_blank" : undefined}
                  rel={project.link ? "noreferrer" : undefined}
                  className="text-link">Source <span aria-hidden="true">↗</span></a>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
