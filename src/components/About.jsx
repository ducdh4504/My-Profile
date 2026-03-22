import { useEffect, useRef } from 'react'
import { motion, useInView } from 'framer-motion'

const About = () => {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })

  return (
    <section id="about" className="about">
      <div className="container">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <h2 className="section-title">About Me</h2>
          <div className="about-card">
            <p>
              I'm a passionate software developer with a keen eye for design and a love for 
              creating user-friendly applications. My journey in technology began with curiosity 
              and has evolved into a career focused on building innovative solutions.
            </p>
            <p>
              I believe in writing clean, maintainable code and always strive to learn new 
              technologies and best practices. When I'm not coding, you can find me exploring 
              new frameworks, contributing to open-source projects, or sharing knowledge with 
              the developer community.
            </p>
            <p>
              My goal is to create digital experiences that are not only functional but also 
              delightful to use, making technology more accessible to everyone.
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

export default About

