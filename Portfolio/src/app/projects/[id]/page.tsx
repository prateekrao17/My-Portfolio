'use client'

import { motion } from 'framer-motion'
import { useRouter, useParams } from 'next/navigation'
import { ArrowLeft, ExternalLink } from 'lucide-react'
import { projects } from '@/data/projects'

export default function ProjectDetail() {
  const router = useRouter()
  const params = useParams()
  const projectId = parseInt(params.id as string)
  
  const project = projects.find(p => p.id === projectId)
  const projectIndex = projects.findIndex(p => p.id === projectId)
  const nextProject = projects[(projectIndex + 1) % projects.length]
  const prevProject = projects[(projectIndex - 1 + projects.length) % projects.length]

  if (!project) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p>Project not found</p>
      </div>
    )
  }

  const containerVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6 },
    },
  }

  return (
    <motion.main
      initial="hidden"
      animate="visible"
      variants={containerVariants}
      className="min-h-screen bg-white"
    >
      {/* Header with Back Button */}
      <div className="sticky top-0 z-50 bg-white border-b border-[#e2e8f0] py-4 px-8">
        <div className="max-w-5xl mx-auto flex items-center justify-between">
          <button
            onClick={() => router.back()}
            className="flex items-center gap-2 text-[#2563eb] hover:text-[#1e3a8a] transition-colors"
          >
            <ArrowLeft size={20} />
            <span className="text-sm font-medium">Back to Projects</span>
          </button>
          <span className="text-xs text-[#94a3b8]">
            {projectIndex + 1} of {projects.length}
          </span>
        </div>
      </div>

      {/* Hero Image */}
      <div className="w-full h-80 bg-gradient-to-br from-[#2563eb] to-[#1e3a8a] flex items-center justify-center text-9xl overflow-hidden">
        {project.image}
      </div>

      {/* Content */}
      <div className="max-w-3xl mx-auto px-8 py-20 space-y-16">
        {/* Title Section */}
        <motion.div variants={containerVariants} className="space-y-4">
          <h1 className="text-4xl font-bold text-[#0f172a]">{project.title}</h1>
          <p className="text-xl text-[#64748b]">{project.tagline}</p>
        </motion.div>

        {/* Problem */}
        <motion.div variants={containerVariants} className="space-y-4">
          <h2 className="text-sm uppercase font-bold text-[#64748b] tracking-wide">
            The Problem
          </h2>
          <p className="text-base leading-relaxed text-[#334155]">
            {project.problem}
          </p>
        </motion.div>

        {/* Role & Approach */}
        <motion.div variants={containerVariants} className="space-y-4">
          <h2 className="text-sm uppercase font-bold text-[#64748b] tracking-wide">
            My Role & Approach
          </h2>
          <div className="space-y-3">
            <div className="flex flex-wrap gap-2 mb-4">
              {project.role.map((r, idx) => (
                <span
                  key={idx}
                  className="px-3 py-1 bg-[#f1f5f9] text-[#2563eb] text-xs font-medium rounded-full"
                >
                  {r}
                </span>
              ))}
            </div>
            <ul className="space-y-2">
              {project.approach.map((point, idx) => (
                <li key={idx} className="flex gap-3 text-base text-[#334155]">
                  <span className="text-[#2563eb] font-bold">•</span>
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </div>
        </motion.div>

        {/* Key Results */}
        <motion.div variants={containerVariants} className="space-y-4">
          <h2 className="text-sm uppercase font-bold text-[#64748b] tracking-wide">
            Key Results
          </h2>
          <p className="text-base leading-relaxed text-[#334155] mb-6">
            {project.impact.join(' • ')}
          </p>
        </motion.div>

        {/* Metrics */}
        <motion.div variants={containerVariants} className="space-y-4">
          <h2 className="text-sm uppercase font-bold text-[#64748b] tracking-wide">
            Metrics
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {Object.entries(project.metrics).map(([key, value]) => (
              <div
                key={key}
                className="p-4 bg-[#f1f5f9] rounded-lg border border-[#e2e8f0]"
              >
                <div className="text-2xl font-bold text-[#2563eb]">{value}</div>
                <div className="text-xs text-[#64748b] mt-1">{key}</div>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Skills Applied */}
        <motion.div variants={containerVariants} className="space-y-4">
          <h2 className="text-sm uppercase font-bold text-[#64748b] tracking-wide">
            Skills Applied
          </h2>
          <div className="flex flex-wrap gap-2">
            {project.tags.map((tag, idx) => (
              <span
                key={idx}
                className="px-4 py-2 bg-white border border-[#e2e8f0] text-[#334155] text-sm rounded-lg hover:border-[#2563eb] transition-colors"
              >
                {tag}
              </span>
            ))}
          </div>
        </motion.div>

        {/* Links */}
        {(project.links.github || project.links.caseStudy) && (
          <motion.div variants={containerVariants} className="space-y-4 pt-8 border-t border-[#e2e8f0]">
            <h2 className="text-sm uppercase font-bold text-[#64748b] tracking-wide">
              Resources
            </h2>
            <div className="flex gap-4">
              {project.links.github && project.links.github !== '#' && (
                <a
                  href={project.links.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 px-6 py-3 bg-[#0f172a] text-white rounded-lg hover:bg-[#1e3a8a] transition-colors"
                >
                  <ExternalLink size={16} />
                  View on GitHub
                </a>
              )}
              {project.links.caseStudy && project.links.caseStudy !== '#' && (
                <a
                  href={project.links.caseStudy}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 px-6 py-3 border border-[#2563eb] text-[#2563eb] rounded-lg hover:bg-[#f1f5f9] transition-colors"
                >
                  <ExternalLink size={16} />
                  Read Case Study
                </a>
              )}
            </div>
          </motion.div>
        )}
      </div>

      {/* Next/Previous Navigation */}
      <div className="bg-[#f8fafc] border-t border-[#e2e8f0] py-16 px-8">
        <div className="max-w-5xl mx-auto">
          <h3 className="text-sm uppercase font-bold text-[#64748b] mb-8 tracking-wide">
            Explore More
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Previous Project */}
            <button
              onClick={() => router.push(`/projects/${prevProject.id}`)}
              className="text-left p-6 bg-white rounded-xl border border-[#e2e8f0] hover:border-[#2563eb] hover:shadow-lg transition-all group"
            >
              <div className="text-xs text-[#94a3b8] mb-2 uppercase">← Previous</div>
              <h4 className="text-lg font-bold text-[#0f172a] group-hover:text-[#2563eb] transition-colors">
                {prevProject.title}
              </h4>
              <p className="text-sm text-[#64748b] mt-2">{prevProject.tagline}</p>
            </button>

            {/* Next Project */}
            <button
              onClick={() => router.push(`/projects/${nextProject.id}`)}
              className="text-left p-6 bg-white rounded-xl border border-[#e2e8f0] hover:border-[#2563eb] hover:shadow-lg transition-all group"
            >
              <div className="text-xs text-[#94a3b8] mb-2 uppercase text-right">Next →</div>
              <h4 className="text-lg font-bold text-[#0f172a] group-hover:text-[#2563eb] transition-colors">
                {nextProject.title}
              </h4>
              <p className="text-sm text-[#64748b] mt-2">{nextProject.tagline}</p>
            </button>
          </div>
        </div>
      </div>

      {/* Back to Projects Button */}
      <div className="text-center py-12">
        <button
          onClick={() => router.push('/#projects')}
          className="inline-flex items-center gap-2 px-8 py-3 text-[#2563eb] font-semibold hover:text-[#1e3a8a] transition-colors"
        >
          ← Back to all projects
        </button>
      </div>
    </motion.main>
  )
}
