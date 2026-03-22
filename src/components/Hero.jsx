import { motion } from 'framer-motion'
import { FaGithub, FaFacebook, FaLinkedin, FaInstagram } from 'react-icons/fa'
import profileImg from '../assets/images/profile-img.jpg'

const Hero = () => {
  const socialLinks = [
    { icon: FaGithub, url: 'https://github.com/ducdhse182218', name: 'GitHub' },
    { icon: FaFacebook, url: '#', name: 'Facebook' },
    { icon: FaLinkedin, url: '#', name: 'LinkedIn' },
    { icon: FaInstagram, url: '#', name: 'Instagram' }
  ]

  const scrollToFooter = () => {
    const element = document.querySelector('footer')
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }
  }

  return (
    <section id="home" className="hero">
      <div className="hero-container">
        <motion.div
          className="hero-image"
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
        >
          <img src={profileImg} alt="Profile" />
        </motion.div>
        <motion.div
          className="hero-content"
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
          >
            Hi, I'm <span className="highlight">Duong Huu Duc</span>
          </motion.h1>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.5 }}
          >
            I'm a Software Developer
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.6 }}
          >
            Welcome to my personal profile! I'm passionate about creating beautiful and functional 
            web experiences. With a strong foundation in modern web technologies, I enjoy turning 
            complex problems into simple, elegant solutions.
          </motion.p>
          <motion.div
            className="hero-social"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.7 }}
          >
            {socialLinks.map((social, index) => (
              <a
                key={index}
                href={social.url}
                className="social-icon"
                aria-label={social.name}
              >
                <social.icon />
              </a>
            ))}
          </motion.div>
          <motion.button
            className="cta-button"
            onClick={scrollToFooter}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.8 }}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            Contact Me
          </motion.button>
        </motion.div>
      </div>
    </section>
  )
}

export default Hero
