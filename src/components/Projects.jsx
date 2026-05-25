import React, { useRef, useState } from 'react'
import { useInView } from '../hooks/useInView'

const projects = [
  {
    title: 'FP&A Dashboard — F&B Sector',
    description: 'Financial dashboard for a QSR chain with multiple outlets. Built star schema with 5+ dimension tables and 1 fact table.',
    tags: ['Power BI', 'DAX', 'Power Query', 'Excel'],
    icon: '📈',
    color: 'from-emerald-500 to-green-500',
    github: '#',
    live: '#',
    featured: true,
  },
  {
    title: 'Automated Reporting Tool',
    description: 'Python-based tool using pptx library to auto-generate KPI-driven PowerPoint reports, saving product team significant man-hours.',
    tags: ['Python', 'pptx', 'KPI', 'Automation'],
    icon: '🤖',
    color: 'from-cyan-500 to-emerald-500',
    github: '#',
    live: '#',
    featured: true,
  }
  ,
  {
    title: 'BookMyShow Ticketing Optimization',
    description: 'Designed staggered releases, CAPTCHA, and gamified "Verified Fan" queue to reduce bot interference and enhance fairness.',
    tags: ['Product Strategy', 'RICE', 'UX', 'Blockchain'],
    icon: '🎫',
    color: 'from-emerald-500 to-cyan-500',
    github: '#',
    live: '#',
    featured: true,
  },
  {
    title: 'EDA & Pipeline Optimization',
    description: 'Conducted Exploratory Data Analysis to uncover insights, identify key features, and predict workflow bottlenecks for Fintech operations.',
    tags: ['Python', 'EDA', 'ML', 'Fintech'],
    icon: '🔍',
    color: 'from-green-400 to-emerald-600',
    github: '#',
    live: '#',
    featured: false,
  },
]

function ProjectCard({ project, idx, isVisible }) {
  const cardRef = useRef(null)
  const [tilt, setTilt] = useState({ x: 0, y: 0 })
  const [isHovered, setIsHovered] = useState(false)

  const handleMouseMove = (e) => {
    if (!cardRef.current) return
    const rect = cardRef.current.getBoundingClientRect()
    const x = (e.clientX - rect.left) / rect.width - 0.5
    const y = (e.clientY - rect.top) / rect.height - 0.5
    setTilt({ x: y * -20, y: x * 20 })
  }

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => { setIsHovered(false); setTilt({ x: 0, y: 0 }) }}
      className="group perspective-1000"
      style={{
        animation: isVisible ? `slideUp 0.6s ${idx * 0.1}s forwards` : 'none',
        opacity: isVisible ? 0 : 0,
      }}
    >
      <div
        className="relative preserve-3d transition-all duration-500 ease-out"
        style={{
          transform: isHovered ? `rotateX(${tilt.x}deg) rotateY(${tilt.y}deg) scale3d(1.02,1.02,1.02)` : 'rotateX(0) rotateY(0)',
        }}
      >
        <div
          className={`absolute -inset-2 rounded-3xl bg-gradient-to-r ${project.color} opacity-0 blur-xl transition-opacity duration-500 ${isHovered ? 'opacity-30' : ''}`}
        />

        <div className="relative glass rounded-2xl p-6 hover:border-emerald-500/30 transition-all duration-300 overflow-hidden">
          <div className={`absolute inset-0 bg-gradient-to-r from-transparent via-white/[0.03] to-transparent translate-x-[-100%] transition-transform duration-700 ${isHovered ? 'translate-x-[100%]' : ''}`} />

          {project.featured && (
            <div className="absolute top-4 right-4">
              <span className="px-2 py-1 text-[10px] rounded-full bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 uppercase tracking-wider">
                Featured
              </span>
            </div>
          )}

          <div className="text-5xl mb-5 group-hover:scale-110 transition-transform duration-500">{project.icon}</div>
          
          <h3 className="text-lg font-bold text-white mb-3 group-hover:text-gradient transition-all">
            {project.title}
          </h3>
          
          <p className="text-gray-400 text-sm leading-relaxed mb-5 line-clamp-3">
            {project.description}
          </p>
          
          <div className="flex flex-wrap gap-2 mb-6">
            {project.tags.map((tag) => (
              <span
                key={tag}
                className="px-3 py-1 text-xs rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 hover:bg-emerald-500/20 transition-all"
              >
                {tag}
              </span>
            ))}
          </div>
          
          <div className="flex gap-3">
            <a
              href={project.github}
              className="flex items-center gap-2 px-4 py-2 text-sm text-gray-300 hover:text-white bg-white/5 hover:bg-white/10 rounded-lg transition-all"
            >
              <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z"/></svg>
              Code
            </a>
            <a
              href={project.live}
              className="flex items-center gap-2 px-4 py-2 text-sm text-white bg-gradient-to-r from-emerald-600 to-green-600 hover:from-emerald-500 hover:to-green-500 rounded-lg transition-all"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"/></svg>
              Live
            </a>
          </div>
        </div>
      </div>
    </div>
  )
}

export default function Projects() {
  const [ref, isVisible] = useInView(0.05)
  const [filter, setFilter] = useState('featured')

  const filtered = filter === 'all' ? projects : projects.filter(p => p.featured)

  return (
    <section id="projects" className="relative py-28 md:py-36">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div
          ref={ref}
          className={`transition-all duration-1000 ${isVisible ? 'animate-slide-up' : 'opacity-0 translate-y-20'}`}
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4 text-center">
            Featured <span className="text-gradient">Projects</span>
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-emerald-500 via-green-500 to-lime-500 rounded-full mx-auto mb-4" />
          <p className="text-gray-500 text-center max-w-xl mx-auto mb-8">
            Key projects from my data science & product management journey
          </p>

          <div className="flex justify-center mb-12">
            <div className="glass rounded-xl p-1 inline-flex gap-1">
              {['all', 'featured'].map((f) => (
                <button
                  key={f}
                  onClick={() => setFilter(f)}
                  className={`px-5 py-2 text-sm rounded-lg capitalize transition-all ${
                    filter === f ? 'bg-emerald-500/20 text-emerald-400 shadow-sm' : 'text-gray-400 hover:text-white'
                  }`}
                >
                  {f}
                </button>
              ))}
            </div>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filtered.map((project, idx) => (
              <ProjectCard
                key={project.title}
                project={project}
                idx={idx}
                isVisible={isVisible}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}