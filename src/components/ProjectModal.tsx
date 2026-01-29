'use client'

import { motion, AnimatePresence } from 'framer-motion'
import { X, ExternalLink, Github } from 'lucide-react'
import Link from 'next/link'

interface ProjectModalProps {
  project: {
    id: number
    title: string
    tagline: string
    image: string
    problem: string
    role: string[]
    approach: string[]
    impact: string[]
    tags: string[]
    metrics: Record<string, string>
    links: {
      github?: string
      caseStudy?: string
    }
  }
  isOpen: boolean
  onClose: () => void
}

export default function ProjectModal({ project, isOpen, onClose }: ProjectModalProps) {
  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/50 z-40"
          />

          {/* Modal */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4"
          >
            <div className="bg-white rounded-2xl max-w-3xl w-full max-h-[90vh] overflow-y-auto">
              {/* Close Button */}
              <button
                onClick={onClose}
                className="absolute top-4 right-4 z-10 p-2 hover:bg-[#f1f5f9] rounded-lg transition-colors"
              >
                <X size={24} className="text-[#475569]" />
              </button>

              {/* Hero Image */}
              <div className="w-full h-64 bg-gradient-to-br from-[#2563eb] to-[#1e3a8a] flex items-center justify-center text-7xl">
                {project.image}
              </div>

              {/* Content */}
              <div className="p-8">
                {/* Title */}
                <h1 className="text-4xl font-bold text-[#0f172a] mb-2">
                  {project.title}
                </h1>
                <p className="text-xl text-[#2563eb] font-semibold mb-6">
                  {project.tagline}
                </p>

                {/* Problem Section */}
                <div className="mb-8">
                  <h2 className="text-2xl font-bold text-[#0f172a] mb-3">
                    Problem
                  </h2>
                  <p className="text-[#475569] leading-relaxed text-lg">
                    {project.problem}
                  </p>
                </div>

                {/* Role & Approach */}
                <div className="mb-8">
                  <h2 className="text-2xl font-bold text-[#0f172a] mb-3">
                    My Role & Approach
                  </h2>
                  <div className="mb-4">
                    <h3 className="font-semibold text-[#0f172a] mb-2">Role:</h3>
                    <div className="flex flex-wrap gap-2">
                      {project.role.map((r, index) => (
                        <span
                          key={index}
                          className="px-3 py-1 bg-[#f1f5f9] text-[#2563eb] rounded-lg text-sm"
                        >
                          {r}
                        </span>
                      ))}
                    </div>
                  </div>
                  <div>
                    <h3 className="font-semibold text-[#0f172a] mb-2">Approach:</h3>
                    <ul className="space-y-2">
                      {project.approach.map((item, index) => (
                        <li key={index} className="text-[#475569] flex gap-3">
                          <span className="text-[#2563eb] font-bold">•</span>
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* Key Results */}
                <div className="mb-8">
                  <h2 className="text-2xl font-bold text-[#0f172a] mb-3">
                    Key Results
                  </h2>
                  <ul className="space-y-2">
                    {project.impact.map((item, index) => (
                      <li key={index} className="text-[#475569] flex gap-3">
                        <span className="text-[#2563eb] font-bold">•</span>
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Metrics */}
                {Object.keys(project.metrics).length > 0 && (
                  <div className="mb-8 grid grid-cols-2 gap-4">
                    {Object.entries(project.metrics).map(([key, value]) => (
                      <div
                        key={key}
                        className="p-4 bg-[#f1f5f9] rounded-lg border border-[#e2e8f0]"
                      >
                        <p className="text-sm text-[#475569] mb-1">{key}</p>
                        <p className="text-2xl font-bold text-[#2563eb]">{value}</p>
                      </div>
                    ))}
                  </div>
                )}

                {/* Skills */}
                <div className="mb-8">
                  <h3 className="font-semibold text-[#0f172a] mb-3">Skills Used</h3>
                  <div className="flex flex-wrap gap-2">
                    {project.tags.map((tag, index) => (
                      <span
                        key={index}
                        className="px-4 py-2 bg-white border border-[#e2e8f0] text-[#0f172a] rounded-full text-sm hover:border-[#2563eb] transition-colors"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Links */}
                <div className="flex gap-4 pt-6 border-t border-[#e2e8f0]">
                  {project.links.github && (
                    <a
                      href={project.links.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-6 py-3 bg-[#2563eb] text-white rounded-lg hover:bg-[#1e3a8a] transition-colors"
                    >
                      <Github size={20} />
                      View on GitHub
                    </a>
                  )}
                  {project.links.caseStudy && (
                    <a
                      href={project.links.caseStudy}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-6 py-3 border border-[#2563eb] text-[#2563eb] rounded-lg hover:bg-[#f1f5f9] transition-colors"
                    >
                      <ExternalLink size={20} />
                      Read Case Study
                    </a>
                  )}
                </div>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  )
}
