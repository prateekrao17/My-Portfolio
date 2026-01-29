'use client'

import { useState } from 'react'
import { experienceTimeline } from '@/data/experience'
import { ChevronDown } from 'lucide-react'

export default function Experience() {
  const [expandedId, setExpandedId] = useState<number | null>(null)

  const toggleExpand = (id: number) => {
    setExpandedId(expandedId === id ? null : id)
  }

  return (
    <section className="section py-16">
      <div className="container">
        <h2 className="text-2xl font-bold text-dark mb-12">Professional Journey</h2>

        <div className="space-y-4">
          {experienceTimeline.map((experience) => (
            <div key={experience.id}>
              {/* Collapsed View */}
              <button
                onClick={() => toggleExpand(experience.id)}
                className="w-full card p-6 text-left hover:border-royal-600 transition flex items-start justify-between gap-4"
              >
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-2">
                    <div className="w-10 h-10 bg-royal-600 text-white rounded-full flex items-center justify-center font-bold text-sm">
                      {experience.company.substring(0, 2)}
                    </div>
                    <div>
                      <h3 className="font-semibold text-dark text-base">
                        {experience.role}
                      </h3>
                      <p className="text-xs text-light">{experience.company}</p>
                    </div>
                  </div>
                  <p className="text-xs text-muted mb-2">{experience.period}</p>
                  <div className="flex flex-wrap gap-2">
                    {experience.skills.slice(0, 3).map((skill) => (
                      <span key={skill} className="tag text-xs">
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
                <ChevronDown
                  size={20}
                  className={`flex-shrink-0 text-light transition transform ${
                    expandedId === experience.id ? 'rotate-180' : ''
                  }`}
                />
              </button>

              {/* Expanded View */}
              {expandedId === experience.id && (
                <div className="bg-silver-100 p-6 -mt-0 border border-t-0 border-silver-200 rounded-b-lg">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                    <div>
                      <h4 className="text-xs font-semibold text-royal-600 uppercase mb-1">
                        Location
                      </h4>
                      <p className="text-sm text-dark">{experience.location}</p>
                    </div>
                    <div>
                      <h4 className="text-xs font-semibold text-royal-600 uppercase mb-1">
                        Period
                      </h4>
                      <p className="text-sm text-dark">{experience.period}</p>
                    </div>
                  </div>

                  <div className="mb-4">
                    <h4 className="text-xs font-semibold text-royal-600 uppercase mb-2">
                      Key Achievements
                    </h4>
                    <ul className="space-y-2">
                      {experience.highlights.map((highlight, idx) => (
                        <li key={idx} className="text-sm text-light flex gap-2">
                          <span className="text-royal-600">•</span>
                          <span>{highlight}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div>
                    <h4 className="text-xs font-semibold text-royal-600 uppercase mb-2">
                      Skills
                    </h4>
                    <div className="flex flex-wrap gap-2">
                      {experience.skills.map((skill) => (
                        <span key={skill} className="tag">
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
