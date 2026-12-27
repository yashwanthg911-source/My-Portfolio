
import {
  ArrowUpRight,
  Download,
  Code2
} from 'lucide-react'

import {
  FaGithub,
  FaLinkedinIn
} from 'react-icons/fa'

import profileImage from '../assets/Yashwanth_G.webp'
import './Hero.css'

const Hero = () => {
  return (
    <section className="hero" id="home">
      <div className="container hero-container">

        {/* Left Content */}
        <div className="hero-content">

          <div className="availability">
            <span className="status-dot"></span>
            Open to Opportunities
          </div>

          <p className="hero-greeting">Hello, I'm</p>

          <h1>
            Yashwanth <span>G.</span>
          </h1>

          <h2>
            Java Full Stack Developer
          </h2>

          <p className="hero-description">
            I'm an Information Science graduate passionate about
            building web applications and solving real-world
            problems through technology. I enjoy working with
            Java, React and modern web technologies to create
            useful digital experiences.
          </p>

          <div className="hero-buttons">
            <a
              href="/Yashwanth_Resume.pdf"
              download
              className="primary-btn"
            >
              <Download size={18} />
              Download Resume
            </a>

            <a href="#projects" className="secondary-btn">
              View Projects
              <ArrowUpRight size={18} />
            </a>
          </div>

          {/* Social Links */}
          <div className="hero-socials">
            <span>Connect with me</span>

            <a
              href="https://github.com/yashwanthg911-source"
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub"
            >
              <FaGithub size={21} />
            </a>

            <a
              href="https://www.linkedin.com/in/yashwanthg07/"
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn"
            >
              <FaLinkedinIn size={21} />
            </a>
          </div>

        </div>

        {/* Right Image */}
        <div className="hero-image-section">

          <div className="hero-image-bg"></div>

          <div className="hero-image-wrapper">
            <img
              src={profileImage}
              alt="Yashwanth G - Java Full Stack Developer"
              className="hero-profile-image"
            />
          </div>

          <div className="floating-card">
            <div className="floating-icon">
              <Code2 size={22} />
            </div>

            <div>
              <h4>Developer</h4>
              <p>Building with passion</p>
            </div>
          </div>

        </div>

      </div>
    </section>
  )
}

export default Hero
