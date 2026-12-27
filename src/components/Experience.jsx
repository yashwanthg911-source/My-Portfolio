
import {
  BriefcaseBusiness,
  CalendarDays,
  MapPin,
  Users,
} from 'lucide-react'

import './Experience.css'

function Experience() {
  return (
    <section className="experience" id="experience">
      <div className="container">

        <div className="section-heading">
          <span className="section-label">MY JOURNEY</span>
          <h2>Work <span>Experience</span></h2>
          <p>
            My professional experience and practical learning
            through industry exposure.
          </p>
        </div>

        <div className="experience-card">

          <div className="experience-header">
            <div className="experience-icon">
              <BriefcaseBusiness size={27} />
            </div>

            <div className="experience-title">
              <h3>Full Stack Web Development Intern</h3>
              <h4>SuprMentor Technologies</h4>
              <span className="internship-badge">
                Virtual Internship
              </span>
            </div>
          </div>

          <div className="experience-meta">
            <span>
              <CalendarDays size={16} />
              January 2026 – May 2026
            </span>

            <span>
              <MapPin size={16} />
              Remote
            </span>
          </div>

          <div className="experience-divider"></div>

          <h4 className="responsibility-heading">
            Key Responsibilities
          </h4>

          <ul className="experience-list">
            <li>
              Worked on web application development as part
              of a full stack development internship.
            </li>
            <li>
              Contributed to the development of a Fitness
              Tracker application.
            </li>
            <li>
              Worked with frontend development and backend
              integration.
            </li>
            <li>
              Collaborated with a team of five members and
              contributed to project activities.
            </li>
          </ul>

          <div className="experience-team">
            <Users size={19} />
            <span>Collaborated with a team of 5 members</span>
          </div>

        </div>
      </div>
    </section>
  )
}

export default Experience
