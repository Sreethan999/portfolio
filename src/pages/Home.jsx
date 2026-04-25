import { Link } from 'react-router-dom';
import './Home.css';

export default function Home() {
  const skills = [
    'React.js', 'JavaScript', 'Python', 'Node.js',
    'HTML & CSS', 'Java', 'SQL', 'Git & GitHub',
    'REST APIs', 'React Router', 'Tailwind CSS', 'MongoDB',
  ];

  const interests = [
    'Machine Learning & Neural Networks',
    'Web Development & Modern Frameworks',
    'Human-Computer Interaction',
    'Cloud Computing & DevOps',
    'Algorithms & Data Structures',
  ];

  return (
    <main className="home">

      {/* ── HERO ── */}
      <section className="hero">
        <div className="hero-left">
          <p className="hero-tag">Portfolio </p>

          <h1 className="hero-name">
            Panjugula <br />
            <em>Sreethan</em>
          </h1>

          <p className="hero-role">
            Full Stack Developer · B.Tech CSE Mahindra University
          </p>

          <p className="hero-bio">
            A developer driven by curiosity, building thoughtful digital experiences
            that sit at the intersection of clean code and considered design.
          </p>

          <div className="hero-cta">
            <Link to="/projects" className="btn btn-primary">
              View Projects
            </Link>

            <a href="mailto:srtn05@gmail.com" className="btn btn-ghost">
              Contact
            </a>
          </div>
        </div>

        <div className="hero-right">
          <div className="profile-frame">

            <img
              src="src\assets\profile.jpg"
              alt="Sreethan Reddy"
              className="profile-img"
            />

            <div className="frame-deco" />
          </div>
        </div>

        <div className="hero-line" />
      </section>

      {/* ── ABOUT ── */}
      <section className="about-section">
        <p className="section-label">About Me</p>

        <div className="about-grid">
          <div className="about-text">
            <h2>
              Thoughtful code,<br />
              purposeful design.
            </h2>

            <p>
              I'm a Computer Science student with a passion for building things
              that work beautifully. My approach combines technical rigor with an
              eye for user experience.
            </p>

            <p>
              When I'm not writing code, you'll find me exploring new frameworks,
              contributing to open source, or reading about emerging technologies
              that shape the future.
            </p>
          </div>

          <div className="interests">
            <h3>Research Interests</h3>

            <ul className="interest-list">
              {interests.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* ── SKILLS ── */}
      <section className="skills-section">
        <div className="skills-wrap">
          <p className="section-label">Skills</p>

          <div className="skills-grid">
            {skills.map((s) => (
              <span key={s} className="skill-tag">
                {s}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* ── CONTACT DETAILS ── */}
      <section className="contact-section">
        <p className="section-label">Personal Details</p>

        <div className="contact-grid">
          {[
            { label: 'Full Name', value: 'Panjugula Sreethan' },
            { label: 'Phone', value: '+91 9515672005' },
            { label: 'Personal Email', value: 'srtn05@gmail.com' },
            { label: 'College Email', value: 'se23ucse138@mahindrauniversity.edu.in' },
            { label: 'GitHub', value: 'github.com/Sreethan999' },
            { label: 'LinkedIn', value: 'linkedin.com/in/SreethanReddy' },
          ].map(({ label, value }) => (
            <div className="contact-item" key={label}>
              <p className="contact-item-label">{label}</p>
              <p className="contact-item-value">{value}</p>
            </div>
          ))}
        </div>
      </section>

      <footer>
        <span>© 2026 Panjugula Sreethan</span>
        <span>Built with React · Deployed on GitHub Pages</span>
      </footer>

    </main>
  );
}