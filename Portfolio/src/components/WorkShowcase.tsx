'use client'

import { useState } from 'react'
import Link from 'next/link'
import { projects } from '@/data/projects'
import { ChevronDown } from 'lucide-react'

export default function WorkShowcase() {
  const [expandedAcademic, setExpandedAcademic] = useState(false)

  const ProjectCard = ({ project }: { project: any }) => (
    <Link href={`/projects/${project.id}`}>
      <div className="card project-card p-4 cursor-pointer w-full hover:scale-105 transition-transform" style={{ minHeight: '140px' }}>
        <div className="project-image mb-3 rounded-md">{project.icon}</div>
        <h4 className="text-sm font-semibold mb-1" style={{ color: '#f8fafc' }}>{project.title}</h4>
        <p className="text-xs mb-2" style={{ color: 'var(--muted)' }}>{project.subtitle}</p>
        <div className="flex flex-wrap gap-1">
          {project.tags.slice(0, 2).map((tag: string) => (
            <span key={tag} className="tag">{tag}</span>
          ))}
        </div>
      </div>
    </Link>
  )

  return (
    <section className="section py-16">
      <div className="container">
        <h2 className="text-2xl font-bold mb-8" style={{ color: '#f8fafc' }}>Work Showcase</h2>

        {/* AI Products */}
        <div className="mb-16">
          <h3 className="text-lg font-semibold text-dark mb-6 flex items-center gap-2">
            <span className="text-2xl">🤖</span> AI Products at Uolo
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {projects.aiProducts.map((project) => (
              <ProjectCard key={project.id} project={project} />
            ))}
          </div>
        </div>

        {/* Workflow Optimization */}
        <div className="mb-16">
          <h3 className="text-lg font-semibold text-dark mb-6 flex items-center gap-2">
            <span className="text-2xl">⚙️</span> Product & Workflow
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {projects.workflow.map((project) => (
              <ProjectCard key={project.id} project={project} />
            ))}
          </div>
        </div>

        {/* Data & Growth */}
        <div className="mb-16">
          <h3 className="text-lg font-semibold text-dark mb-6 flex items-center gap-2">
            <span className="text-2xl">📊</span> Data & Growth
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {projects.dataGrowth.map((project) => (
              <div key={project.id} className="h-full">
                <ProjectCard project={project} />
              </div>
            ))}
          </div>
        </div>

        {/* Finance & Strategy */}
        <div className="mb-16">
          <h3 className="text-lg font-semibold text-dark mb-6 flex items-center gap-2">
            <span className="text-2xl">💰</span> Finance & Strategy
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {projects.financeStrategy.map((project) => (
              <ProjectCard key={project.id} project={project} />
            ))}
          </div>
        </div>

        {/* Academic Projects */}
        <div>
          <button
            onClick={() => setExpandedAcademic(!expandedAcademic)}
            className="w-full flex items-center justify-between p-4 card hover:bg-[rgba(255,255,255,0.01)] transition"
          >
            <h3 className="text-lg font-semibold mb-0 flex items-center gap-2" style={{ color: '#f8fafc' }}>
              <span className="text-2xl">🎓</span> Academic & Learning Projects
            </h3>
            <ChevronDown
              size={20}
              className={`transition transform ${
                expandedAcademic ? 'rotate-180' : ''
              }`}
            />
          </button>

          {expandedAcademic && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4">
              {projects.academic.map((project) => (
                <ProjectCard key={project.id} project={project} />
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  )
}
