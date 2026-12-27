
import {
  Mail,
  MapPin,
  ArrowUpRight
} from 'lucide-react'

import {
  FaGithub,
  FaLinkedinIn
} from 'react-icons/fa'

import './Contact.css'

function Contact() {
  return (
    <section className="contact" id="contact">
      <div className="container">

        <div className="section-heading">
          <span className="section-label">GET IN TOUCH</span>
          <h2>Let's <span>Connect</span></h2>
          <p>
            I'm open to opportunities and collaborations.
            Feel free to reach out!
          </p>
        </div>

        <div className="contact-card">

          <div className="contact-intro">
            <h3>Have an opportunity in mind?</h3>
            <p>
              I'm looking forward to starting my professional
              journey as a developer. Let's connect and discuss
              how I can contribute to your team.
            </p>

            <a
              href="mailto:yashwanthg911@gmail.com"
              className="contact-button"
            >
              <Mail size={18} />
              Send Me an Email
              <ArrowUpRight size={17} />
            </a>
          </div>

          <div className="contact-details">

            <a
              href="mailto:yashwanthg911@gmail.com"
              className="contact-item"
            >
              <div className="contact-item-icon">
                <Mail size={21} />
              </div>
              <div>
                <span>Email</span>
                <h4>yashwanthg911@gmail.com</h4>
              </div>
              <ArrowUpRight size={17} />
            </a>

            <a
              href="https://github.com/yashwanthg911-source"
              target="_blank"
              rel="noopener noreferrer"
              className="contact-item"
            >
              <div className="contact-item-icon">
                <FaGithub size={21} />
              </div>
              <div>
                <span>GitHub</span>
                <h4>yashwanthg911-source</h4>
              </div>
              <ArrowUpRight size={17} />
            </a>

            <a
              href="https://www.linkedin.com/in/yashwanthg07/"
              target="_blank"
              rel="noopener noreferrer"
              className="contact-item"
            >
              <div className="contact-item-icon">
                <FaLinkedinIn size={21} />
              </div>
              <div>
                <span>LinkedIn</span>
                <h4>Connect with me</h4>
              </div>
              <ArrowUpRight size={17} />
            </a>

            <div className="contact-item">
              <div className="contact-item-icon">
                <MapPin size={21} />
              </div>
              <div>
                <span>Location</span>
                <h4>Bengaluru, India</h4>
              </div>
            </div>

          </div>
        </div>

      </div>
    </section>
  )
}

export default Contact
