
import {
  Code2,
  Monitor,
  Server,
  Database,
  Braces,
  Globe,
  Layers,
  Terminal,
  GitBranch
} from 'lucide-react'

import './Skills.css'

const skillCategories = [
  {
    title: 'Programming Languages',
    description: 'Languages I use to build applications and solve problems.',
    icon: <Code2 size={23} />,
    skills: [
      { name: 'Java', icon: <span className="java-icon">J</span> },
      { name: 'JavaScript', icon: <Braces size={20} /> },
      { name: 'SQL', icon: <Database size={20} /> }
    ]
  },
  {
    title: 'Frontend Development',
    description: 'Creating responsive and interactive user interfaces.',
    icon: <Monitor size={23} />,
    skills: [
      { name: 'HTML5', icon: <Globe size={20} /> },
      { name: 'CSS3', icon: <Layers size={20} /> },
      { name: 'React.js', icon: <Code2 size={20} /> }
    ]
  },
  {
    title: 'Backend Development',
    description: 'Building server-side applications and APIs.',
    icon: <Server size={23} />,
    skills: [
      { name: 'J2EE', icon: <Code2 size={20} /> },
      { name: 'JDBC', icon: <Database size={20} /> },
      { name: 'Servlet', icon: <Globe size={20} /> },
      { name: 'Hibernate', icon: <Layers size={20} /> },
      { name: 'REST APIs', icon: <Globe size={20} /> }
    ]
  },
  {
    title: 'Database & Tools',
    description: 'Managing data and working with development tools.',
    icon: <Database size={23} />,
    skills: [
      { name: 'MySQL', icon: <Database size={20} /> },
      { name: 'Git', icon: <GitBranch size={20} /> },
      { name: 'GitHub', icon: <GitBranch size={20} /> },
      { name: 'VS Code', icon: <Code2 size={20} /> }
    ]
  }
]
// Simple Java icon using text
const CoffeeIcon = () => (
  <span className="java-icon">J</span>
)

const Skills = () => {
  return (
    <section className="skills" id="skills">
      <div className="container">

        <div className="section-heading">
          <span className="section-tag">MY EXPERTISE</span>
          <h2>Technical <span>Skills</span></h2>
          <p>Technologies and tools I use to bring ideas to life.</p>
        </div>

        <div className="skills-grid">

          {skillCategories.map((category, index) => (
            <div className="skill-card" key={index}>

              <div className="skill-card-heading">
                <div className="skill-category-icon">
                  {category.icon}
                </div>

                <div>
                  <h3>{category.title}</h3>
                  <p>{category.description}</p>
                </div>
              </div>

              <div className="skill-list">
                {category.skills.map((skill, skillIndex) => (
                  <div className="skill-item" key={skillIndex}>
                    <div className="skill-item-icon">
                      {skill.icon}
                    </div>
                    <span>{skill.name}</span>
                  </div>
                ))}
              </div>

            </div>
          ))}

        </div>
      </div>
    </section>
  )
}

export default Skills
