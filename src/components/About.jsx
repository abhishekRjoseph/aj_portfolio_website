import React, { useState } from 'react'
import { useInView } from '../hooks/useInView'

const interests = ['Data Science', 'Product Management', 'Machine Learning', 'Agile', 'Power BI', 'Python']

export default function About() {
  const [ref, isVisible] = useInView(0.1)
  const [flipped, setFlipped] = useState(false)
  const [imgError, setImgError] = useState(false)

  return (
    <section id="about" className="relative py-28 md:py-36">
      <div className="absolute right-0 top-0 w-64 h-64 bg-emerald-500/5 rounded-full blur-[100px]" />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div
          ref={ref}
          className={`transition-all duration-1000 ${
            isVisible ? 'animate-slide-up' : 'opacity-0 translate-y-20'
          }`}
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4 text-center">
            About <span className="text-gradient">Me</span>
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-emerald-500 via-green-500 to-lime-500 rounded-full mx-auto mb-16" />

          <div className="grid md:grid-cols-2 gap-16 items-center">
            {/* 3D Flip Card */}
            <div
              className="perspective-1000 cursor-pointer mx-auto"
              style={{ maxWidth: 360 }}
              onClick={() => setFlipped(!flipped)}
            >
              <div
                className={`relative w-full aspect-square preserve-3d transition-all duration-700 ${
                  flipped ? 'rotate-y-180' : ''
                }`}
                style={{ transform: flipped ? 'rotateY(180deg)' : 'rotateY(0deg)' }}
              >
                <div className="absolute inset-0 backface-hidden">
                  <div className="w-full h-full rounded-2xl bg-gradient-to-br from-emerald-500 via-green-500 to-lime-500 p-1 shadow-2xl shadow-emerald-500/20">
                    <div className="w-full h-full rounded-2xl bg-gray-950 flex items-center justify-center overflow-hidden relative group">
                      <div className="absolute inset-0 opacity-10">
                        <div className="absolute top-0 left-0 w-32 h-32 bg-emerald-400 rounded-full blur-3xl animate-pulse" />
                        <div className="absolute bottom-0 right-0 w-40 h-40 bg-green-400 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }} />
                      </div>
                      {!imgError ? (
                        <img
                          src="/profile.jpg"
                          alt="Abhishek Joseph"
                          className="w-full h-full object-cover rounded-2xl group-hover:scale-105 transition-transform duration-700"
                          onError={() => setImgError(true)}
                        />
                      ) : (
                        <span className="text-7xl sm:text-8xl font-bold text-gradient">AJ</span>
                      )}
                      <div className="absolute bottom-6 left-0 right-0 text-center">
                        <p className="text-xs text-gray-500 bg-gray-950/60 backdrop-blur-sm inline-block px-3 py-1 rounded-full">Click to flip →</p>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="absolute inset-0 backface-hidden" style={{ transform: 'rotateY(180deg)' }}>
                  <div className="w-full h-full rounded-2xl bg-gradient-to-br from-emerald-900/50 via-gray-900 to-green-900/50 border border-white/10 p-8 flex flex-col items-center justify-center text-center glass-strong">
                    <span className="text-4xl mb-4">🎯</span>
                    <h3 className="text-xl font-bold text-white mb-3">Data-Driven Product Leader</h3>
                    <p className="text-gray-400 text-sm leading-relaxed mb-4">
                      IIT Madras • CSPO Certified • 4+ Years in Fintech, Healthcare & F&B sectors.
                      Turning data into actionable product strategies.
                    </p>
                    <div className="flex gap-3 flex-wrap justify-center">
                      <span className="px-3 py-1 text-xs rounded-full bg-emerald-500/20 text-emerald-400">CSPO</span>
                      <span className="px-3 py-1 text-xs rounded-full bg-emerald-500/20 text-emerald-400">ML</span>
                      <span className="px-3 py-1 text-xs rounded-full bg-emerald-500/20 text-emerald-400">Analytics</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="space-y-6">
              <h3 className="text-2xl md:text-3xl font-bold text-white leading-tight">
                Data Science & Product Management{' '}
                <span className="text-gradient">Professional</span>
              </h3>
              
              <p className="text-gray-400 leading-relaxed">
                I'm a Data Science and Product Management professional with 4+ years of hands-on experience 
                driving product innovation and optimizing user experiences through data insights. Skilled in 
                Agile methodologies, Machine Learning, and User-centred design. I've delivered high-impact 
                solutions in Fintech, Healthcare, F&B and Retail sectors.
              </p>

              <div className="grid grid-cols-2 gap-4 py-4">
                {[
                  { label: 'Name', value: 'Abhishek Joseph' },
                  { label: 'Email', value: 'abhishekjosephofficial@gmail.com' },
                  { label: 'Location', value: 'New Delhi, India' },
                  { label: 'Status', value: 'Open to work', highlight: true },
                ].map((item) => (
                  <div key={item.label} className="glass rounded-xl p-4 hover:bg-white/[0.08] transition-all duration-300">
                    <span className="text-xs text-gray-500">{item.label}</span>
                    <p className={`font-medium mt-0.5 ${item.highlight ? 'text-emerald-400' : 'text-white'}`}>
                      {item.value}
                    </p>
                  </div>
                ))}
              </div>

              <div>
                <p className="text-sm text-gray-500 mb-3">Core Expertise</p>
                <div className="flex flex-wrap gap-2">
                  {interests.map((interest, i) => (
                    <span
                      key={interest}
                      className="px-4 py-1.5 text-xs rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 hover:bg-emerald-500/20 transition-all duration-300"
                      style={{ animationDelay: `${i * 100}ms`, animation: isVisible ? `scaleIn 0.4s ${i * 0.1}s forwards` : 'none' }}
                    >
                      {interest}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}