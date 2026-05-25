import React, { useState, useEffect, useRef } from 'react'
import { useInView } from '../hooks/useInView'

const skillCategories = [
  {
    title: 'Product Management',
    icon: '🎯',
    skills: [
      { name: 'User Research', level: 92 },
      { name: 'Agile/Scrum', level: 90 },
      { name: 'Backlog Prioritization', level: 88 },
      { name: 'Wireframing', level: 85 },
      { name: 'KPI Definition', level: 90 },
      { name: 'RICE Framework', level: 85 },
    ],
  },
  {
    title: 'Data & Analytics',
    icon: '📊',
    skills: [
      { name: 'Python (pandas, NumPy)', level: 90 },
      { name: 'SQL', level: 85 },
      { name: 'Power BI', level: 90 },
      { name: 'Machine Learning', level: 78 },
      { name: 'EDA', level: 88 },
      { name: 'Power Query', level: 85 },
    ],
  },
  {
    title: 'Tools & Others',
    icon: '🛠️',
    skills: [
      { name: 'MS Excel', level: 92 },
      { name: 'DAX Measures', level: 85 },
      { name: 'Git', level: 75 },
      { name: 'Whimsical', level: 80 },
      { name: 'Agile Tools', level: 85 },
      { name: 'Data Modeling', level: 82 },
    ],
  },
]

function SkillBar({ name, level, isVisible, delay }) {
  const barRef = useRef(null)

  useEffect(() => {
    if (isVisible && barRef.current) {
      barRef.current.style.width = `${level}%`
    }
  }, [isVisible, level])

  return (
    <div className="group">
      <div className="flex justify-between text-sm mb-1.5">
        <span className="text-gray-300 group-hover:text-white transition-colors">{name}</span>
        <span className="text-gray-500 group-hover:text-emerald-400 transition-colors">{level}%</span>
      </div>
      <div className="w-full h-2.5 bg-gray-800 rounded-full overflow-hidden relative">
        <div className="absolute inset-0 shimmer rounded-full" />
        <div
          ref={barRef}
          className="h-full bg-gradient-to-r from-emerald-500 via-green-500 to-lime-500 rounded-full transition-all duration-1000 ease-out relative"
          style={{ width: '0%', transitionDelay: `${delay}ms` }}
        >
          <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent shimmer rounded-full" />
        </div>
      </div>
    </div>
  )
}

function CircularSkill({ name, level, isVisible, delay }) {
  const [progress, setProgress] = useState(0)
  const circumference = 2 * Math.PI * 35

  useEffect(() => {
    if (isVisible) {
      const timer = setTimeout(() => setProgress(level), delay)
      return () => clearTimeout(timer)
    }
  }, [isVisible, level, delay])

  const offset = circumference - (progress / 100) * circumference

  return (
    <div className="flex flex-col items-center gap-2 group">
      <svg width="90" height="90" className="transform -rotate-90">
        <circle cx="45" cy="45" r="35" fill="none" stroke="#1f2937" strokeWidth="6" />
        <circle
          cx="45"
          cy="45"
          r="35"
          fill="none"
          stroke="url(#skillGradient)"
          strokeWidth="6"
          strokeLinecap="round"
          strokeDasharray={circumference}
          strokeDashoffset={offset}
          className="transition-all duration-1000 ease-out"
        />
      </svg>
      <span className="text-xs text-gray-300 font-medium">{name}</span>
      <span className="text-sm font-bold text-gradient">{Math.round(progress)}%</span>
    </div>
  )
}

export default function Skills() {
  const [ref, isVisible] = useInView(0.1)
  const [viewMode, setViewMode] = useState('bars')

  return (
    <section id="skills" className="relative py-28 md:py-36">
      <svg width="0" height="0">
        <defs>
          <linearGradient id="skillGradient" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#34d399" />
            <stop offset="100%" stopColor="#22c55e" />
          </linearGradient>
        </defs>
      </svg>

      <div className="absolute left-0 bottom-0 w-80 h-80 bg-green-500/5 rounded-full blur-[120px]" />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div
          ref={ref}
          className={`transition-all duration-1000 ${
            isVisible ? 'animate-slide-up' : 'opacity-0 translate-y-20'
          }`}
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4 text-center">
            My <span className="text-gradient">Skills</span>
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-emerald-500 via-green-500 to-lime-500 rounded-full mx-auto mb-4" />
          <p className="text-gray-500 text-center max-w-xl mx-auto mb-8">
            Technologies & tools I use to drive product innovation
          </p>

          <div className="flex justify-center mb-12">
            <div className="glass rounded-xl p-1 inline-flex">
              <button
                onClick={() => setViewMode('bars')}
                className={`px-4 py-2 text-sm rounded-lg transition-all ${
                  viewMode === 'bars' ? 'bg-emerald-500/20 text-emerald-400' : 'text-gray-400 hover:text-white'
                }`}
              >
                Bars
              </button>
              <button
                onClick={() => setViewMode('circles')}
                className={`px-4 py-2 text-sm rounded-lg transition-all ${
                  viewMode === 'circles' ? 'bg-emerald-500/20 text-emerald-400' : 'text-gray-400 hover:text-white'
                }`}
              >
                Circles
              </button>
            </div>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {skillCategories.map((category, idx) => (
              <div
                key={category.title}
                className="glass rounded-2xl p-8 hover:border-emerald-500/30 transition-all duration-500 hover:-translate-y-1 group"
              >
                <h3 className="text-xl font-bold text-white mb-8 flex items-center gap-3">
                  <span className="w-10 h-10 rounded-xl bg-emerald-500/20 flex items-center justify-center text-emerald-400 text-lg group-hover:scale-110 transition-transform">
                    {category.icon}
                  </span>
                  {category.title}
                </h3>
                
                {viewMode === 'bars' ? (
                  <div className="space-y-5">
                    {category.skills.map((skill) => (
                      <SkillBar key={skill.name} {...skill} isVisible={isVisible} delay={idx * 150} />
                    ))}
                  </div>
                ) : (
                  <div className="grid grid-cols-2 gap-4">
                    {category.skills.map((skill) => (
                      <CircularSkill key={skill.name} {...skill} isVisible={isVisible} delay={idx * 200} />
                    ))}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}