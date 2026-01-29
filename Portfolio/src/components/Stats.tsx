'use client'

import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'

const statsData = [
  {
    value: '50%',
    label: 'Less Work',
    icon: '📦',
  },
  {
    value: '25%',
    label: 'More Engagement',
    icon: '📈',
  },
  {
    value: '1.5x',
    label: 'User Activity',
    icon: '👥',
  },
  {
    value: '30%',
    label: 'Conversion Rate',
    icon: '💰',
  },
]

export default function Stats() {
  const { ref, inView } = useInView({
    triggerOnce: true,
    threshold: 0.1,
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
    hidden: { opacity: 0, scale: 0.8 },
    visible: {
      opacity: 1,
      scale: 1,
      transition: { duration: 0.6 },
    },
  }

  return (
    <section className="py-10">
      <div className="container">
        <h2 className="text-lg font-semibold mb-6">Impact at a Glance</h2>
        <motion.div
          ref={ref}
          variants={containerVariants}
          initial="hidden"
          animate={inView ? 'visible' : 'hidden'}
          className="grid grid-cols-2 md:grid-cols-4 gap-4"
        >
          {statsData.map((stat, index) => (
            <motion.div
              key={index}
              variants={itemVariants}
              className="stat-card"
            >
              <div className="text-3xl mb-2">{stat.icon}</div>
              <div className="text-2xl font-bold mb-1" style={{ color: 'white' }}>
                {stat.value}
              </div>
              <p className="text-xs font-medium" style={{ color: 'var(--muted)' }}>{stat.label}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
