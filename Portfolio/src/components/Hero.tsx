'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'
import { ChevronDown } from 'lucide-react'

export default function Hero() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.3,
      },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6 },
    },
  }

  return (
    <section className="hero-section" style={{ height: '25vh', minHeight: '300px', background: 'var(--gradient-primary)', position: 'relative', display: 'flex', alignItems: 'center', justifyContent: 'center', overflow: 'hidden' }}>
      {/* Subtle Grid Background */}
      <div className="absolute inset-0 opacity-[0.02]">
        <div 
          className="w-full h-full"
          style={{
            backgroundImage: 'linear-gradient(0deg, transparent 24%, rgba(37, 99, 235, .1) 25%, rgba(37, 99, 235, .1) 26%, transparent 27%, transparent 74%, rgba(37, 99, 235, .1) 75%, rgba(37, 99, 235, .1) 76%, transparent 77%, transparent), linear-gradient(90deg, transparent 24%, rgba(37, 99, 235, .1) 25%, rgba(37, 99, 235, .1) 26%, transparent 27%, transparent 74%, rgba(37, 99, 235, .1) 75%, rgba(37, 99, 235, .1) 76%, transparent 77%, transparent)',
            backgroundSize: '50px 50px',
          }}
        />
      </div>

      <div className="max-w-3xl mx-auto px-6 relative z-10 text-center">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="text-center"
        >
          {/* Profile Photo */}
          <motion.div variants={itemVariants} className="mb-3">
            <div className="hero-photo" style={{ border: '3px solid var(--purple-accent)', boxShadow: '0 0 30px rgba(139, 127, 216, 0.5)', width: '100px', height: '100px', margin: '0 auto', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', background: 'linear-gradient(180deg, rgba(255,255,255,0.02), rgba(255,255,255,0.01))' }}>
              <span className="text-3xl">👤</span>
            </div>
          </motion.div>

          {/* Name */}
          <motion.h1 
            variants={itemVariants}
            className="text-2xl md:text-3xl font-bold mb-1"
            style={{ color: '#f8fafc' }}
          >
            Prateek Rao
          </motion.h1>

          {/* Info Line */}
          <motion.p 
            variants={itemVariants}
            className="text-sm font-medium mb-3"
            style={{ color: 'var(--muted)' }}
          >
            Product Manager | Data & Analytics | AI | UX
          </motion.p>

          {/* CTA Buttons */}
          <motion.div 
            variants={itemVariants}
            className="flex flex-col sm:flex-row gap-3 justify-center"
          >
            <Link href="#projects" className="btn-primary text-sm">
              View Work
            </Link>
            <a href="/resume.pdf" download className="btn-secondary text-sm">
              Resume
            </a>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}

