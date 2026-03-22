import { FaGithub, FaFacebook, FaLinkedin, FaInstagram, FaEnvelope, FaPhone, FaMapMarkerAlt } from 'react-icons/fa'

const Footer = () => {
  const socialLinks = [
    { icon: FaGithub, url: 'https://github.com/ducdhse182218', name: 'GitHub' },
    { icon: FaFacebook, url: '#', name: 'Facebook' },
    { icon: FaLinkedin, url: '#', name: 'LinkedIn' },
    { icon: FaInstagram, url: '#', name: 'Instagram' }
  ]

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-content">
          <div className="footer-section footer-about">
            <h3>About Me</h3>
            <p>
              Let's work together!
              I'm currently open for freelance projects and internship opportunities.

            </p>
            <div className="footer-social">
              {socialLinks.map((social, index) => (
                <a
                  key={index}
                  href={social.url}
                  className="footer-social-icon"
                  aria-label={social.name}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <social.icon />
                </a>
              ))}
            </div>
          </div>

          <div className="footer-section footer-contact">
            <h3>Contact Information</h3>
            <div className="contact-item">
              <FaPhone className="contact-icon" />
              <a href="tel:+84123456789">+84 915 560 131</a>
            </div>
            <div className="contact-item">
              <FaEnvelope className="contact-icon" />
              <a href="mailto:huuduc04052004@gmail.com">huuduc04052004@gmail.com</a>
            </div>
            <div className="contact-item">
              <FaMapMarkerAlt className="contact-icon" />
              <span>Thu Duc City, Ho Chi Minh City, Vietnam</span>
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <p>&copy; {new Date().getFullYear()} Duong Huu Duc. All rights reserved.</p>
        </div>
      </div>
    </footer>
  )
}

export default Footer

