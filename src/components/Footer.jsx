
import { ArrowUp } from 'lucide-react'
import { FaGithub, FaLinkedinIn } from 'react-icons/fa'

import './Footer.css'

function Footer() {
  return (
    <footer className="footer">
      <div className="container">

        <div className="footer-content">

          <a href="#home" className="footer-logo">
            YG<span>.</span>
          </a>

          <p>
            Designed and developed by Yashwanth G.
          </p>

          <div className="footer-socials">
            <a
              href="https://github.com/yashwanthg911-source"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
            >
              <FaGithub size={19} />
            </a>

            <a
              href="https://www.linkedin.com/in/yashwanthg07/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
            >
              <FaLinkedinIn size={19} />
            </a>
          </div>

          <a href="#home" className="back-to-top">
            <ArrowUp size={18} />
          </a>

        </div>

        <div className="footer-bottom">
          <p>© 2026 Yashwanth G. All rights reserved.</p>
          <p>Built with React.js</p>
        </div>

      </div>
    </footer>
  )
}

export default Footer
