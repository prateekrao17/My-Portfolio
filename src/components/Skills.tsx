'use client'

import { motion } from 'framer-motion'
import { useRef, useState } from 'react'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import { skillsData } from '@/data/experience'
import { useInView } from 'react-intersection-observer'

const skillCategories = [
  {
    name: 'Product Thinking',
    icon: '📋',
    description: 'End-to-end product strategy',
    skills: ['PRD/BRD Writing', 'User Research', 'Roadmap Planning', 'Journey Mapping', 'Agile/Scrum', 'Feature Prioritization', 'Product-Market Fit'],
  },
  {
    name: 'Data Capability',
    icon: '📊',
    description: 'Data-driven decision making',
    skills: ['SQL & Python', 'Excel & Power BI', 'Google Analytics', 'A/B Testing', 'KPI Tracking', 'Funnel Analysis', 'User Segmentation'],
  },
  {
    name: 'Tools Proficiency',
    icon: '🛠️',
    description: 'Technical collaboration',
    skills: ['Figma', 'Jira', 'Notion', 'GitHub', 'WebEngage', 'Amplitude', 'ERP Systems'],
  },
  {
    name: 'AI & Technology',
    icon: '🤖',
    description: 'AI-powered products',
    skills: ['LLMs & NLP', 'Conversational AI', 'Machine Learning', 'AI Product Strategy', 'Automation', 'AI-Driven Features'],
  },
]

export default function Skills() {
  const scrollRef = useRef<HTMLDivElement>(null)
  const [canScrollLeft, setCanScrollLeft] = useState(false)
  const [canScrollRight, setCanScrollRight] = useState(true)
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.1 })

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1, delayChildren: 0.2 },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6 } },
  }

  const checkScroll = () => {
    if (scrollRef.current) {
      setCanScrollLeft(scrollRef.current.scrollLeft > 0)
      setCanScrollRight(
        scrollRef.current.scrollLeft <
          scrollRef.current.scrollWidth - scrollRef.current.clientWidth - 10
      )
    }
  }

  const scroll = (direction: 'left' | 'right') => {
    if (scrollRef.current) {
      const scrollAmount = 400
      scrollRef.current.scrollBy({
        left: direction === 'left' ? -scrollAmount : scrollAmount,
        behavior: 'smooth',
      })
      setTimeout(checkScroll, 300)
    }
  }

  return (
    <section className="py-20 bg-[#f8fafc]">
      <div className="container mx-auto px-8">
        <motion.div
          ref={ref}
          variants={containerVariants}
          initial="hidden"
          animate={inView ? 'visible' : 'hidden'}
          className="space-y-12"
        >
          {/* Header */}
          <motion.div variants={itemVariants}>
            <h2 className="text-3xl font-bold text-[#0f172a] mb-2">
              Capabilities
            </h2>
            <p className="text-base text-[#64748b]">
              Core competencies across product, data, and technology
            </p>
          </motion.div>

          {/* Horizontal Scroll Skills */}
          <motion.div variants={itemVariants} className="relative">
            {/* Left Arrow */}
            {canScrollLeft && (
              <button
                onClick={() => scroll('left')}
                className="absolute left-0 top-1/2 -translate-y-1/2 z-10 p-2 bg-white rounded-full shadow-lg text-[#2563eb] hover:bg-[#f1f5f9] transition-all"
              >
                <ChevronLeft size={24} />
              </button>
            )}

            {/* Scroll Container */}
            <div
              ref={scrollRef}
              onScroll={checkScroll}
              onLoad={checkScroll}
              className="overflow-x-auto scroll-smooth scrollbar-hide flex gap-6 pb-4"
              style={{
                scrollBehavior: 'smooth',
                WebkitOverflowScrolling: 'touch',
              }}
            >
              {skillCategories.map((category, index) => (
                <motion.div
                  key={index}
                  whileHover={{ y: -4 }}
                  className="flex-shrink-0 w-[300px] bg-white rounded-xl border border-[#e2e8f0] p-6 hover:border-[#2563eb] hover:shadow-xl transition-all cursor-pointer"
                >
                  <div className="mb-4">
                    <div className="text-5xl mb-3">{category.icon}</div>
                    <h3 className="text-lg font-bold text-[#0f172a]">
                      {category.name}
                    </h3>
                    <p className="text-xs text-[#64748b] mt-1">{category.description}</p>
                  </div>

                  <ul className="space-y-2">
                    {category.skills.map((skill, skillIndex) => (
                      <li
                        key={skillIndex}
                        className="flex items-start gap-2 text-[#475569] text-sm"
                      >
                        <span className="w-1.5 h-1.5 bg-[#2563eb] rounded-full mt-1 flex-shrink-0" />
                        <span>{skill}</span>
                      </li>
                    ))}
                  </ul>
                </motion.div>
              ))}
            </div>

            {/* Right Arrow */}
            {canScrollRight && (
              <button
                onClick={() => scroll('right')}
                className="absolute right-0 top-1/2 -translate-y-1/2 z-10 p-2 bg-white rounded-full shadow-lg text-[#2563eb] hover:bg-[#f1f5f9] transition-all"
              >
                <ChevronRight size={24} />
              </button>
            )}
          </motion.div>

          {/* Scroll Indicators */}
          <motion.div variants={itemVariants} className="flex justify-center gap-2">
            {[0, 1, 2].map((index) => (
              <div
                key={index}
                className={`w-2 h-2 rounded-full transition-all ${
                  index === 0 ? 'bg-[#2563eb] w-8' : 'bg-[#cbd5e1]'
                }`}
              />
            ))}
          </motion.div>

          {/* Product Process Flowchart */}
          <motion.div variants={itemVariants} className="mt-16">
            <h3 className="text-2xl font-bold text-[#0f172a] mb-8">
              Product Development Process
            </h3>
            <div className="flex flex-col md:flex-row items-center justify-between gap-4">
              {[
                { num: '1', label: 'Discover' },
                { num: '2', label: 'Define' },
                { num: '3', label: 'Design' },
                { num: '4', label: 'Develop' },
                { num: '5', label: 'Iterate' },
              ].map((step, index) => (
                <div key={index} className="flex items-center">
                  <div className="w-16 h-16 bg-[#2563eb] rounded-full flex items-center justify-center text-white font-bold text-xl">
                    {step.num}
                  </div>
                  <p className="ml-3 font-semibold text-[#0f172a]">{step.label}</p>
                  {index < 4 && (
                    <div className="hidden md:block w-12 h-1 bg-[#cbd5e1] mx-4" />
                  )}
                </div>
              ))}
            </div>
          </motion.div>
        </motion.div>
      </div>

      <style jsx>{`
        .scrollbar-hide::-webkit-scrollbar {
          display: none;
        }
        .scrollbar-hide {
          -ms-overflow-style: none;
          scrollbar-width: none;
        }
      `}</style>
    </section>
  )
}
