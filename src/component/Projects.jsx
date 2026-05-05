export default function Projects() {
  const projects = [
    {
      title: "Searching Visualizer",
      description: "Interactive visual tool for understanding search algorithms through clean step-by-step animation.",
      stack: "HTML, CSS, JavaScript",
      link: "https://searching-visualizer-psi.vercel.app/",
      type: "Algorithm UI",
      photo:"./searching.png",
      git:"https://github.com/mervin-06/searching_visualizer"
    },
    {
      title: "Resume Builder",
      description: "Dynamic resume generator with structured input, reusable sections, and export-ready layouts.",
      stack: "React, Node.js",
      link: "https://resume-builder-project-theta.vercel.app/",
      type: "Productivity App",
      photo:"./resume.png",
      git:"https://github.com/mervin-06/Resume_Builder_Project"
    },
    {
      title: "Expense Tracker",
      description: "MERN finance app with JWT authentication, protected routes, and persistent expense analytics.",
      stack: "MongoDB, Express, React, Node.js, JWT",
      link: "https://money-expense-frontend.vercel.app/",
      type: "MERN App",
      photo:"./money.png",
      git:"https://github.com/mervin-06/money-expense-tracker"
    },
  ]

  return (
    <section className="section" id="projects">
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
            <div>
              <h3>{project.title}</h3>
              <p>{project.description}</p>
            </div>
            <p className="stack">{project.stack}</p>
            <div className="card-actions">
              <a
                href={project.link || "#"}
                className={project.link ? "text-link" : "text-link disabled"}
                target={project.link ? "_blank" : undefined}
                rel={project.link ? "noreferrer" : undefined}
                aria-disabled={!project.link}
              >
                Live Demo
              </a>
              <a href={project.git} 
              target={project.git ? "_blank" : undefined}
              rel={project.link ? "noreferrer" : undefined}
              className="text-link">GitHub</a>
            </div>
          </article> 
        ))}
      </div>
    </section>
  );
}
