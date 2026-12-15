
import React from 'react';

function App() {
  const skills = [
    'AWS',
    'Linux',
    'Docker',
    'Kubernetes',
    'Jenkins',
    'Terraform',
    'Git & GitHub',
    'CI/CD',
    'CloudWatch'
  ];

  const projects = [
    {
      title: 'AWS EC2 Deployment',
      description: 'Deploying and managing cloud-based virtual servers using Amazon EC2.',
      tech: 'AWS | EC2 | Linux'
    },
    {
      title: 'AWS S3 Static Website',
      description: 'Hosting static websites using Amazon S3 and cloud infrastructure.',
      tech: 'AWS | S3 | Cloud'
    },
    {
      title: 'AWS VPC Architecture',
      description: 'Designing secure cloud networking with VPC, subnets and route tables.',
      tech: 'AWS | VPC | Networking'
    },
    {
      title: 'Load Balancing & Auto Scaling',
      description: 'Building scalable cloud infrastructure with load balancing and auto scaling.',
      tech: 'AWS | ELB | Auto Scaling'
    }
  ];

  return (
    <div className="app">
      <nav className="navbar">
        <h2>MEGHA.DEV</h2>
        <div className="nav-links">
          <a href="#home">Home</a>
          <a href="#about">About</a>
          <a href="#skills">Skills</a>
          <a href="#projects">Projects</a>
          <a href="#contact">Contact</a>
        </div>
      </nav>

      <section className="hero" id="home">
        <p className="tag">CLOUD & DEVOPS ENGINEERING</p>
        <h1>Hi, I'm <span>Megha Wankhede</span></h1>
        <h2>DevOps Engineer</h2>
        <p>
          Passionate about cloud infrastructure, automation,
          CI/CD pipelines and building scalable systems.
        </p>
        <a className="btn" href="#projects">Explore My Projects</a>
      </section>

      <section id="about" className="section">
        <h2>About Me</h2>
        <p>
          I am a DevOps and Cloud Engineering enthusiast interested
          in AWS infrastructure, Linux administration, automation,
          containerization and continuous deployment.
          I enjoy learning new technologies and building practical
          cloud engineering projects.
        </p>
      </section>

      <section id="skills" className="section">
        <h2>Technical Skills</h2>
        <div className="skill-grid">
          {skills.map((skill) => (
            <div className="skill-card" key={skill}>
              {skill}
            </div>
          ))}
        </div>
      </section>

      <section id="projects" className="section">
        <h2>AWS & DevOps Projects</h2>
        <div className="project-grid">
          {projects.map((project) => (
            <div className="project-card" key={project.title}>
              <h3>{project.title}</h3>
              <p>{project.description}</p>
              <span>{project.tech}</span>
            </div>
          ))}
        </div>
      </section>

      <section id="contact" className="section">
        <h2>Let's Connect</h2>
        <p>Interested in cloud engineering and DevOps opportunities.</p>
        <a
          className="btn"
          href="https://github.com/wankhedemegha848-a11y"
          target="_blank"
          rel="noreferrer"
        >
          Visit My GitHub
        </a>
      </section>

      <footer>
        © 2026 Megha Wankhede | Cloud Native Infrastructure Platform
      </footer>
    </div>
  );
}

export default App;
