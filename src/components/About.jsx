
import {
  GraduationCap,
  BriefcaseBusiness,
  Code2,
  ArrowUpRight,
  CheckCircle2
} from 'lucide-react'

import './About.css'

const About = () => {
  return (
    <section className="about section-padding" id="about">
      <div className="container">

        {/* Section Heading */}
        <div className="section-heading">
          <span className="section-tag">GET TO KNOW ME</span>
          <h2>About <span>Me</span></h2>
          <p>A little more about my journey and passion for development.</p>
        </div>

        <div className="about-container">

          {/* Left Content */}
          <div className="about-content">

            <h3>
              Turning ideas into
              <span> digital experiences.</span>
            </h3>

            <p>
              I'm Yashwanth G, an Information Science and Engineering
              graduate from SJBIT, Bengaluru. I'm passionate about
              software development and enjoy building applications
              that solve real-world problems.
            </p>

            <p>
              My technical interests include Java Full Stack
              Development, React, Spring Boot and database
              management. I enjoy learning new technologies,
              improving my coding skills and developing practical
              projects.
            </p>

            <p>
              I have also gained practical experience through my
              Full Stack Web Development internship at SuprMentor,
              where I worked on web application development and
              collaborated with a team.
            </p>

            <div className="about-highlights">
              <div>
                <CheckCircle2 size={19} />
                <span>Passionate about development</span>
              </div>

              <div>
                <CheckCircle2 size={19} />
                <span>Always learning new technologies</span>
              </div>

              <div>
                <CheckCircle2 size={19} />
                <span>Interested in solving real-world problems</span>
              </div>
            </div>

            <a href="#contact" className="about-link">
              Let's Connect <ArrowUpRight size={18} />
            </a>

          </div>

          {/* Right Cards */}
          <div className="about-cards">

           
<div className="about-card">
  <div className="about-card-icon">
    <GraduationCap size={25} />
  </div>

  <div className="education-details">
    <h4>Education</h4>

    <div className="education-item">
      <h3>B.E. Information Science</h3>
      <p>SJBIT, Bengaluru</p>
      <span>CGPA: 8.4</span>
    </div>

    <div className="education-item">
      <h3>PUC</h3>
      <p>Government PU College, Sagar</p>
      <span>Percentage: 89.83%</span>
    </div>

    <div className="education-item">
      <h3>SSLC</h3>
      <p>VSHS, Nisarani</p>
      <span>Percentage: 90.72%</span>
    </div>
  </div>
</div>


            <div className="about-card">
              <div className="about-card-icon">
                <BriefcaseBusiness size={25} />
              </div>

              <div>
                <h4>Internship</h4>
                <h3>Full Stack Web Development</h3>
                <p>SuprMentor Technologies</p>
                <span>Jan 2026 – May 2026</span>
              </div>
            </div>

            <div className="about-card">
              <div className="about-card-icon">
                <Code2 size={25} />
              </div>

              <div>
                <h4>Primary Focus</h4>
                <h3>Java Full Stack Development</h3>
                <p>Frontend & Backend Development</p>
                <span>Java · React · Spring Boot · MySQL</span>
              </div>
            </div>

          </div>

        </div>
      </div>
    </section>
  )
}

export default About
