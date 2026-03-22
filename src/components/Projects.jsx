import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import drugHelperImg from '../assets/images/drug-helper.png'

const Projects = () => {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })

  const projects = [
    {
      title: 'DRUG-HELPER',
      image: drugHelperImg,
      description: 'A comprehensive web platform helping people stay away from addictive substances, check their addiction level through assessments, and connect with professional consultants.',
      technologies: [
        'ReactJS + TypeScript',
        'ASP.NET Core Web API',
        'SQL Server',
        'JWT Bearer Token',
        'Firebase',
        'Google Auth',
        'Google Maps API'
      ],
      url: '#'
    },
    {
      title: 'Project 2',
      description: 'Project 2 description',
      technologies: [
        'Technology 1',
        'Technology 2',
        'Technology 3'
      ],
      url: '#'
    },
    {
      title: 'Project 3',
      description: 'Project 3 description',
      technologies: [
        'Technology 1',
        'Technology 2',
        'Technology 3'
      ],
      url: '#'
    }
  ]

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15
      }
    }
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0 }
  }

  return (
    <section id="projects" className="projects">
      <div className="container">
        <motion.h2
          className="section-title"
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          Projects
        </motion.h2>
        <motion.div
          ref={ref}
          className="projects-grid"
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? 'visible' : 'hidden'}
        >
          {projects.map((project, index) => (
            <motion.div
              key={index}
              className="project-card"
              variants={itemVariants}
              whileHover={{ y: -5 }}
              transition={{ type: 'spring', stiffness: 300 }}
            >
              <h3>{project.title}</h3>
              {project.image && (
                <div className="project-image">
                  <img src={project.image} alt={project.title} />
                </div>
              )}
              <p>{project.description}</p>
              {project.technologies && (
                <div className="project-technologies">
                  <h4>Technologies:</h4>
                  <div className="tech-tags">
                    {project.technologies.map((tech, techIndex) => (
                      <span key={techIndex} className="tech-tag">
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              )}
              <motion.a
                href={project.url}
                className="project-button"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                View Project
              </motion.a>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}

export default Projects

