
import {
  ExternalLink,
  ArrowUpRight,
  Search,
  Dumbbell
} from 'lucide-react'

import { FaGithub } from 'react-icons/fa'

import './Projects.css'

const projects = [
  {
    id: 1,
    title: 'FindIt',
    subtitle: 'Smart Lost & Found Platform',
    description:
      'A web-based platform that helps users report lost and found items, browse reports, and submit claims. Includes user authentication and claim management.',
    technologies: [
      'React.js',
      'Spring Boot',
      'MySQL',
      'JWT',
      'REST APIs'
    ],
    icon: <Search size={30} />,
    type: 'Full Stack Web Application',
    github: 'https://github.com/yashwanthg911-source/FindIt',
    demo: 'https://find-it-seven-orpin.vercel.app/',
    demoAvailable: true
  },
  {
    id: 2,
    title: 'Fitness Tracker',
    subtitle: 'Personal Fitness Management',
    description:
      'A fitness tracking application that allows users to manage their workout activities, record exercises, and monitor their fitness progress.',
    technologies: [
      'React.js',
      'Node.js',
      'Express.js',
      'MongoDB',
      'JWT'
    ],
    icon: <Dumbbell size={30} />,
    type: 'Full Stack Web Application',
    github: 'https://github.com/Yashwanth672/FitnessTracker',
    demo: '#',
    demoAvailable: false
  }
]

function Projects() {
  return (
    <section className="projects" id="projects">
      <div className="container">

        <div className="section-heading">
          <span className="section-label">MY WORK</span>
          <h2>Featured <span>Projects</span></h2>
          <p>
            Some of the projects I've built while learning
            and exploring full stack development.
          </p>
        </div>

        <div className="projects-grid">
          {projects.map((project) => (
            <div className="project-card" key={project.id}>

              <div className="project-top">
                <div className="project-icon">
                  {project.icon}
                </div>

                <span className="project-type">
                  {project.type}
                </span>
              </div>

              <div className="project-content">
                <h3>{project.title}</h3>
                <h4>{project.subtitle}</h4>

                <p>{project.description}</p>

                <div className="project-tech">
                  {project.technologies.map((tech) => (
                    <span key={tech}>{tech}</span>
                  ))}
                </div>
              </div>

              <div className="project-footer">
                <a
                  href={project.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="project-link github-link"
                >
                 <FaGithub size={18} />
                  GitHub
                  <ArrowUpRight size={15} />
                </a>

                {project.demoAvailable ? (
                  <a
                    href={project.demo}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="project-link demo-link"
                  >
                    Live Demo
                    <ExternalLink size={16} />
                  </a>
                ) : (
                  <span className="project-link demo-disabled">
                    Demo Coming Soon
                  </span>
                )}
              </div>

            </div>
          ))}
        </div>

      </div>
    </section>
  )
}

export default Projects
