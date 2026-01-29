'use client'

import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'

export default function Certifications() {
  const { ref, inView } = useInView({
    threshold: 0.1,
    triggerOnce: true,
  })

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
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

  const certifications = {
    ibm: [
      {
        title: 'Data Analyst Professional Certificate',
        date: '2024',
        status: 'Completed',
      },
      {
        title: 'Product Manager Professional Certificate',
        date: '2025',
        status: 'In Progress',
      },
      {
        title: 'Introduction to Artificial Intelligence',
        date: 'Nov 2025',
        status: 'Completed',
      },
    ],
    linkedin: [
      {
        title: 'Becoming a Product Manager',
        date: 'Sept 2025',
        status: 'Completed',
      },
      {
        title: 'Product Management Development',
        date: '2025',
        status: 'Completed',
      },
    ],
  }

  return (
    <section className="py-20 px-8 bg-[#f8fafc]">
      <div className="max-w-5xl mx-auto">
        <motion.div
          ref={ref}
          variants={containerVariants}
          initial="hidden"
          animate={inView ? 'visible' : 'hidden'}
          className="space-y-16"
        >
          {/* Header */}
          <motion.div variants={itemVariants}>
            <h2 className="text-3xl font-bold text-[#0f172a] mb-2">
              Certifications
            </h2>
            <p className="text-base text-[#64748b]">
              Professional credentials validating expertise
            </p>
          </motion.div>

          {/* IBM Certifications */}
          <motion.div variants={itemVariants} className="space-y-6">
            <div className="flex items-center gap-3 pb-4 border-b border-[#e2e8f0]">
              <div className="text-3xl">🏢</div>
              <h3 className="text-xl font-semibold text-[#0f172a]">
                IBM Certifications
              </h3>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {certifications.ibm.map((cert, index) => (
                <motion.div
                  key={index}
                  whileHover={{ y: -4 }}
                  className="bg-white rounded-xl p-6 border border-[#e2e8f0] hover:border-[#2563eb] hover:shadow-lg transition-all cursor-pointer"
                >
                  <div className="flex items-start justify-between mb-4">
                    <div className="text-4xl">📜</div>
                    <span
                      className={`text-xs font-semibold px-2 py-1 rounded-full ${
                        cert.status === 'Completed'
                          ? 'bg-green-100 text-green-700'
                          : 'bg-blue-100 text-blue-700'
                      }`}
                    >
                      {cert.status}
                    </span>
                  </div>
                  <h4 className="font-semibold text-[#0f172a] text-sm mb-2">
                    {cert.title}
                  </h4>
                  <p className="text-xs text-[#64748b]">{cert.date}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* LinkedIn Learning */}
          <motion.div variants={itemVariants} className="space-y-6">
            <div className="flex items-center gap-3 pb-4 border-b border-[#e2e8f0]">
              <div className="text-3xl">💼</div>
              <h3 className="text-xl font-semibold text-[#0f172a]">
                LinkedIn Learning
              </h3>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {certifications.linkedin.map((cert, index) => (
                <motion.div
                  key={index}
                  whileHover={{ y: -4 }}
                  className="bg-white rounded-xl p-6 border border-[#e2e8f0] hover:border-[#2563eb] hover:shadow-lg transition-all cursor-pointer"
                >
                  <div className="flex items-start justify-between mb-4">
                    <div className="text-4xl">📘</div>
                    <span className="text-xs font-semibold px-2 py-1 rounded-full bg-green-100 text-green-700">
                      Completed
                    </span>
                  </div>
                  <h4 className="font-semibold text-[#0f172a] text-sm mb-2">
                    {cert.title}
                  </h4>
                  <p className="text-xs text-[#64748b]">{cert.date}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* View All Link */}
          <motion.div variants={itemVariants} className="text-center pt-6">
            <a
              href="https://www.credly.com/users/prateek-rao.5058c6ad"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-[#2563eb] font-semibold hover:text-[#1e3a8a] transition-colors"
            >
              View all credentials on Credly →
            </a>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}
