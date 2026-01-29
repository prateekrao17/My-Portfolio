'use client'

import { motion } from 'framer-motion'
import { useRouter } from 'next/navigation'

interface ProjectCardProps {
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
}

export default function ProjectCard({ project }: ProjectCardProps) {
  const router = useRouter()

  return (
    <motion.div
      whileHover={{ y: -8 }}
      className="bg-white rounded-xl overflow-hidden border border-[#e2e8f0] hover:border-[#2563eb] hover:shadow-xl transition-all cursor-pointer"
      onClick={() => router.push(`/projects/${project.id}`)}
    >
        {/* Project Image */}
        <div className="w-full h-56 bg-gradient-to-br from-[#2563eb] to-[#1e3a8a] flex items-center justify-center text-6xl overflow-hidden">
          {project.image}
        </div>

        {/* Content */}
        <div className="p-6">
          <h3 className="text-2xl font-bold text-[#0f172a] mb-2">
            {project.title}
          </h3>

          {/* Tags */}
          <div className="flex flex-wrap gap-2 mb-4">
            {project.tags.slice(0, 3).map((tag, index) => (
              <span
                key={index}
                className="px-3 py-1 text-sm bg-[#f1f5f9] text-[#2563eb] rounded-full"
              >
                {tag}
              </span>
            ))}
          </div>

          {/* Problem */}
          <p className="text-[#475569] text-sm mb-4 line-clamp-2">
            <strong>Problem:</strong> {project.problem}
          </p>

          {/* Impact */}
          <div className="p-4 bg-[#f1f5f9] rounded-lg border border-[#e2e8f0]">
            <strong className="text-[#0f172a] text-sm">Key Impact:</strong>
            <p className="text-[#475569] text-sm mt-2">
              {project.impact[0]}
            </p>
          </div>
        </div>
      </motion.div>
    )
}
