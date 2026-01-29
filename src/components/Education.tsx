'use client'

import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'

export default function Education() {
  const { ref, inView } = useInView({
    threshold: 0.1,
    triggerOnce: true,
  })

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.2,
      },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5 },
    },
  }

  const education = [
    {
      degree: 'MBA',
      field: 'Finance & Operations',
      institution: 'IET Lucknow',
      duration: '2023 - 2025',
      icon: '🎓',
    },
    {
      degree: 'B.Sc',
      field: 'Computer Science & Physics',
      institution: 'DDU University',
      duration: '2019 - 2022',
      icon: '📚',
    },
  ]

  const certifications = [
    { name: 'IBM Data', emoji: '📊' },
    { name: 'IBM PM', emoji: '📋' },
    { name: 'IBM AI', emoji: '🤖' },
    { name: 'LinkedIn PM', emoji: '💼' },
  ]

  return (
    <section className="section py-16">
      <div className="container">
        <motion.div
          ref={ref}
          variants={containerVariants}
          initial="hidden"
          animate={inView ? 'visible' : 'hidden'}
          className="space-y-12"
        >
          {/* Education */}
          <div>
            <motion.h2 variants={itemVariants} className="text-lg font-semibold text-dark mb-6">
              Education
            </motion.h2>

            <motion.div
              variants={containerVariants}
              className="grid grid-cols-1 md:grid-cols-2 gap-6"
            >
              {education.map((edu, index) => (
                <motion.div
                  key={index}
                  variants={itemVariants}
                  className="card p-6 text-center"
                >
                  <div className="text-3xl mb-2">{edu.icon}</div>
                  <h3 className="text-base font-semibold text-dark mb-1">
                    {edu.degree}
                  </h3>
                  <p className="text-xs text-light mb-2">{edu.field}</p>
                  <p className="text-xs font-medium text-dark mb-1">
                    {edu.institution}
                  </p>
                  <p className="text-xs text-muted">{edu.duration}</p>
                </motion.div>
              ))}
            </motion.div>
          </div>

          {/* Certifications */}
          <div>
            <motion.h3 variants={itemVariants} className="text-lg font-semibold text-dark mb-6">
              Certifications
            </motion.h3>

            <motion.div
              variants={containerVariants}
              className="grid grid-cols-2 md:grid-cols-4 gap-4"
            >
              {certifications.map((cert, index) => (
                <motion.div
                  key={index}
                  variants={itemVariants}
                  className="card p-4 text-center flex flex-col items-center gap-2"
                >
                  <span className="text-2xl">{cert.emoji}</span>
                  <p className="text-xs font-medium text-dark text-center">
                    {cert.name}
                  </p>
                </motion.div>
              ))}
            </motion.div>

            <motion.div
              variants={itemVariants}
              className="mt-4 text-center"
            >
              <a
                href="https://www.credly.com/users/prateek-rao.5058c6ad"
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm text-royal-600 hover:text-royal-900 font-medium"
              >
                View All on Credly →
              </a>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
