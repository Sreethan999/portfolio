import './Projects.css';

const projects = [
  {
    number: '01',
    year: '2026',
    title: 'Project One',
    description:
      'Restaurant reservation system. Developed a web-based application that allows users to book tables at their favourite restaurants.',
    tech: ['React', 'Node.js', 'Supabase'],
    github: 'https://github.com/Sreethan999/Restaurant_Reservation_System',
  },
  {
    number: '02',
    year: '2026',
    title: 'Project Two',
    description:
      'Developed a salary prediction model using machine learning techniques.',
    tech: ['React', 'Node.js', 'PostgreSQL'],
    github: 'https://github.com/Sreethan999/salary-prediction',
  },
  
];

export default function Projects() {
  return (
    <main className="projects-page">
      <div className="projects-header">
        <p className="section-label">Selected Work</p>
        <h1 className="projects-title">My <em>Projects</em></h1>
      </div>

      <div className="projects-grid">
        {projects.map((project) => (
          <a
            key={project.number}
            className="project-card"
            href={project.github}
            target="_blank"
            rel="noopener noreferrer"
          >
            <p className="project-number">{project.number} / {project.year}</p>
            <h2 className="project-title">{project.title}</h2>
            <p className="project-desc">{project.description}</p>
            <div className="project-tech">
              {project.tech.map((t) => (
                <span key={t} className="tech-badge">{t}</span>
              ))}
            </div>
            <span className="project-link">View on GitHub</span>
          </a>
        ))}
      </div>

      <footer>
        <span>© 2026 P.Sreethan</span>
        <span>Built with React · Deployed on GitHub Pages</span>
      </footer>
    </main>
  );
}
