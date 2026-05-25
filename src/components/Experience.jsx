import React, { useState } from 'react'
import { useInView } from '../hooks/useInView'

const experiences = [
  {
    id: 1,
    role: 'Analyst (Remote)',
    company: 'Innova Management LLC, Dubai, U.A.E',
    period: 'Dec 2021 - Present',
    description: 'Boutique advisory firm focused on Finance, Analytics and Operations consulting. Collaborated with Consulting Managers to define project requirements and deliver data-driven solutions.',
    achievements: [
      'Designed interactive Power BI dashboards for product teams tracking user behavior & sales performance',
      'Worked in Agile/Scrum environment — daily stand-ups, sprint planning, stakeholder communication',
      'Developed data science driven solutions optimizing business operations and decision-making',
      'Built financial dashboards for QSR chains with star schema modeling and 25+ DAX measures',
      'Processed and cleaned 1M+ rows using Power Query and Excel for client deliverables',
    ],
    icon: '📊',
    gradient: 'from-emerald-500 to-green-500',
  },
  {
    id: 2,
    role: 'Data Science Intern',
    company: 'ePayLater, Gurgaon, India',
    period: 'Dec 2022 - Feb 2023',
    description: 'Fintech firm — market leader in serving Kirana (Mom & Pop) stores in India. Built automation tools and analytics solutions.',
    achievements: [
      'Developed Python-based reporting tool using pptx library to auto-generate KPI-driven PowerPoint reports',
      'Built real-time employee location tracking system using Pytesseract optimizing field operations',
      'Conducted EDA to uncover insights, identify key features, and predict workflow bottlenecks',
      'Helped product team save significant man-hours through automated reporting',
    ],
    icon: '💳',
    gradient: 'from-green-500 to-lime-500',
  },
  {
    id: 3,
    role: 'Product Manager Fellow',
    company: 'Nextleap — Top Fellow',
    period: '2024',
    description: 'Graduated as a Top Fellow, acquiring product management skills through hands-on projects.',
    achievements: [
      'Led design of ticketing optimization system for BookMyShow — staggered releases, CAPTCHA, Verified Fan queue',
      'Proposed NFT-powered blockchain ticketing to ensure authenticity and eliminate scalping',
      'Defined KPIs (Conversion Rate, Queue Abandonment, Fan Engagement) using RICE framework',
      'Applied user segmentation and competitive benchmarking for product roadmap decisions',
    ],
    icon: '🚀',
    gradient: 'from-teal-500 to-emerald-500',
  },
]

function TimelineItem({ exp, idx, isVisible, isExpanded, onToggle }) {
  return (
    <div className="group">
      <div
        className={`relative flex items-start gap-6 pb-12 transition-all duration-700 ${
          isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-10'
        }`}
        style={{ transitionDelay: `${idx * 200}ms` }}
      >
        <div className="relative flex-shrink-0">
          <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${exp.gradient} p-[2px] shadow-lg shadow-emerald-500/20`}>
            <div className="w-full h-full rounded-2xl bg-gray-950 flex items-center justify-center text-xl">
              {exp.icon}
            </div>
          </div>
          {idx < experiences.length - 1 && (
            <div className="absolute top-14 left-1/2 -translate-x-1/2 w-[2px] h-12 bg-gradient-to-b from-emerald-500/50 to-transparent" />
          )}
        </div>

        <div className="flex-1 min-w-0">
          <div
            className={`glass rounded-2xl p-6 transition-all duration-300 cursor-pointer hover:border-emerald-500/30 ${
              isExpanded ? 'border-emerald-500/30' : ''
            }`}
            onClick={() => onToggle(exp.id)}
          >
            <div className="flex items-start justify-between gap-4">
              <div className="min-w-0">
                <span className="text-xs text-emerald-400 font-medium">{exp.period}</span>
                <h3 className="text-lg font-bold text-white mt-0.5">{exp.role}</h3>
                <p className="text-sm text-emerald-400/80">{exp.company}</p>
              </div>
              <button className="flex-shrink-0 w-8 h-8 rounded-lg bg-white/5 flex items-center justify-center transition-transform duration-300 hover:bg-emerald-500/20">
                <svg
                  className={`w-4 h-4 text-gray-400 transition-transform duration-300 ${isExpanded ? 'rotate-180' : ''}`}
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
              </button>
            </div>

            <p className="text-gray-400 text-sm leading-relaxed mt-4">{exp.description}</p>

            <div
              className={`overflow-hidden transition-all duration-400 ${
                isExpanded ? 'max-h-96 mt-4 opacity-100' : 'max-h-0 opacity-0'
              }`}
            >
              <div className="space-y-2.5 pt-4 border-t border-white/5">
                {exp.achievements.map((ach, i) => (
                  <div key={i} className="flex items-start gap-3">
                    <span className="w-5 h-5 rounded-full bg-emerald-500/20 flex items-center justify-center flex-shrink-0 mt-0.5">
                      <svg className="w-3 h-3 text-emerald-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                    </span>
                    <span className="text-gray-400 text-sm">{ach}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default function Experience() {
  const [ref, isVisible] = useInView(0.1)
  const [expandedId, setExpandedId] = useState(null)

  return (
    <section id="experience" className="relative py-28 md:py-36">
      <div className="absolute right-0 top-1/3 w-72 h-72 bg-emerald-500/5 rounded-full blur-[120px]" />
      
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div
          ref={ref}
          className={`transition-all duration-1000 ${
            isVisible ? 'animate-slide-up' : 'opacity-0 translate-y-20'
          }`}
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4 text-center">
            Work <span className="text-gradient">Experience</span>
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-emerald-500 via-green-500 to-lime-500 rounded-full mx-auto mb-4" />
          <p className="text-gray-500 text-center max-w-xl mx-auto mb-16">
            Click on any role to see detailed achievements
          </p>

          <div className="space-y-2">
            {experiences.map((exp, idx) => (
              <TimelineItem
                key={exp.id}
                exp={exp}
                idx={idx}
                isVisible={isVisible}
                isExpanded={expandedId === exp.id}
                onToggle={(id) => setExpandedId(expandedId === id ? null : id)}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}