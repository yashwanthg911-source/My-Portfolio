
import {
  Award,
  Database,
  Code2
} from 'lucide-react'

import './Certifications.css'

const certifications = [
  {
    id: 1,
    title: 'SQL Problem Solving',
    issuer: 'HackerRank',
    year: '2025',
    description:
      'Demonstrated problem-solving skills using SQL queries and database concepts.',
    icon: <Database size={27} />
  },
  {
    id: 2,
    title: 'Data Structures & Algorithms in Java',
    issuer: 'Udemy',
    year: '2024',
    description:
      'Learned fundamental data structures, algorithms and problem-solving techniques using Java.',
    icon: <Code2 size={27} />
  }
]

function Certifications() {
  return (
    <section className="certifications" id="certifications">
      <div className="container">

        <div className="section-heading">
          <span className="section-label">MY LEARNING</span>
          <h2>Certifi<span>cations</span></h2>
          <p>
            Certifications and courses that support my
            technical knowledge and continuous learning.
          </p>
        </div>

        <div className="certifications-grid">
          {certifications.map((cert) => (
            <div className="certification-card" key={cert.id}>

              <div className="certification-top">
                <div className="certification-icon">
                  {cert.icon}
                </div>

                <Award
                  className="certification-award"
                  size={23}
                />
              </div>

              <div className="certification-content">
                <span className="certification-issuer">
                  {cert.issuer}
                </span>

                <h3>{cert.title}</h3>

                <p>{cert.description}</p>
              </div>

              <div className="certification-footer">
                <span>{cert.issuer}</span>
                <span>{cert.year}</span>
              </div>

            </div>
          ))}
        </div>

      </div>
    </section>
  )
}

export default Certifications
