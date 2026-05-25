import React from 'react'
import { useInView } from '../hooks/useInView'

export default function Education() {
  const [ref, isVisible] = useInView(0.1)

  const education = [
    {
      degree: 'Degree in Programming and Data Science',
      school: 'Indian Institute of Technology (IIT), Madras',
      period: '2022 - Present',
      icon: '🎓',
    },
    {
      degree: 'M.Tech (Production & Industrial Engineering)',
      school: 'Sam Higginbottom University, Allahabad',
      period: '2018 - 2020',
      type: 'Post Graduate',
      icon: '⚙️',
    },
    {
      degree: 'B.Tech Mechanical Engineering',
      school: 'Sam Higginbottom University, Allahabad',
      period: '2014 - 2018',
      type: 'CGPA 7.81/10',
      icon: '🔧',
    },
  ]

  return (
    <section className="relative py-20 md:py-28 border-t border-white/5">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div
          ref={ref}
          className={`transition-all duration-1000 ${
            isVisible ? 'animate-slide-up' : 'opacity-0 translate-y-20'
          }`}
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-4 text-center">
            <span className="text-gradient">Education</span>
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-emerald-500 via-green-500 to-lime-500 rounded-full mx-auto mb-12" />

          <div className="grid gap-6">
            {education.map((edu, idx) => (
              <div
                key={edu.degree}
                className="glass rounded-2xl p-6 hover:border-emerald-500/30 transition-all duration-300 hover:-translate-y-0.5"
                style={{ animationDelay: `${idx * 150}ms`, animation: isVisible ? `slideUp 0.6s ${idx * 0.15}s forwards` : 'none', opacity: isVisible ? 0 : 0 }}
              >
                <div className="flex items-start gap-5">
                  <div className="w-14 h-14 rounded-2xl bg-emerald-500/20 flex items-center justify-center flex-shrink-0 text-2xl">
                    {edu.icon}
                  </div>
                  <div className="min-w-0">
                    <span className="text-xs text-emerald-400 font-medium">{edu.period}</span>
                    <h3 className="text-lg font-bold text-white mt-0.5">{edu.degree}</h3>
                    <p className="text-sm text-gray-400">{edu.school}</p>
                    <span className="inline-block mt-2 px-3 py-1 text-[10px] rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 uppercase tracking-wider">
                      {edu.type}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}