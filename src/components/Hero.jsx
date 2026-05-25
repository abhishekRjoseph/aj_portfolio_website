import React, { useState, useEffect } from 'react'

const words = ['Products', 'Solutions', 'Insights', 'Strategies', 'Experiences']
const stats = [
  { value: '4+', label: 'Years Experience' },
  { value: 'CSPO', label: 'Scrum Certified' },
  { value: 'IIT', label: 'Madras' },
]

export default function Hero() {
  const [wordIndex, setWordIndex] = useState(0)
  const [charIndex, setCharIndex] = useState(0)
  const [isDeleting, setIsDeleting] = useState(false)
  const [displayText, setDisplayText] = useState('')
  const [imgError, setImgError] = useState(false)

  useEffect(() => {
    const currentWord = words[wordIndex]
    let timeout

    if (!isDeleting && charIndex < currentWord.length) {
      timeout = setTimeout(() => {
        setDisplayText(currentWord.slice(0, charIndex + 1))
        setCharIndex(c => c + 1)
      }, 100)
    } else if (!isDeleting && charIndex === currentWord.length) {
      timeout = setTimeout(() => setIsDeleting(true), 2000)
    } else if (isDeleting && charIndex > 0) {
      timeout = setTimeout(() => {
        setDisplayText(currentWord.slice(0, charIndex - 1))
        setCharIndex(c => c - 1)
      }, 50)
    } else if (isDeleting && charIndex === 0) {
      setIsDeleting(false)
      setWordIndex((w) => (w + 1) % words.length)
    }

    return () => clearTimeout(timeout)
  }, [charIndex, isDeleting, wordIndex])

  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center pt-20 pb-16 overflow-hidden">
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-emerald-500/10 rounded-full blur-[128px] animate-pulse" />
      <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-green-500/10 rounded-full blur-[100px] animate-pulse" style={{ animationDelay: '2s' }} />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
        <div className="animate-fade-in">
          {/* Avatar */}
          <div className="flex justify-center mb-8">
            <div className="relative group">
              <div className="w-24 h-24 rounded-full bg-gradient-to-br from-emerald-500 via-green-500 to-lime-500 p-[3px] shadow-2xl shadow-emerald-500/30">
                <div className="w-full h-full rounded-full bg-gray-950 overflow-hidden flex items-center justify-center">
                  {!imgError ? (
                    <img
                      src="/profile.jpg"
                      alt="Abhishek Joseph"
                      className="w-full h-full object-cover rounded-full group-hover:scale-110 transition-transform duration-500"
                      onError={() => setImgError(true)}
                    />
                  ) : (
                    <span className="text-2xl font-bold text-gradient">AJ</span>
                  )}
                </div>
              </div>
              <div className="absolute -bottom-1 -right-1 w-6 h-6 bg-emerald-500 rounded-full border-2 border-gray-950 flex items-center justify-center">
                <div className="w-2 h-2 bg-white rounded-full animate-ping absolute" />
                <div className="w-2 h-2 bg-white rounded-full" />
              </div>
            </div>
          </div>

          <h1 className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-bold mb-6 leading-[1.1]">
            <span className="block text-white">Hi, I'm</span>
            <span className="text-gradient inline-block mt-2">Abhishek Joseph</span>
          </h1>

          <div className="h-16 sm:h-20 flex items-center justify-center mb-6">
            <p className="text-xl sm:text-2xl md:text-3xl text-gray-300">
              I build{' '}
              <span className="text-emerald-400 font-semibold">
                {displayText}
                <span className="animate-pulse">|</span>
              </span>
            </p>
          </div>

          <p className="text-base sm:text-lg text-gray-500 max-w-2xl mx-auto mb-10 leading-relaxed">
            Data Science & Product Management professional with 4+ years of experience across 
            Fintech, Healthcare, F&B and Retail sectors. Skilled in Agile methodologies, 
            Machine Learning, and User-centred design.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <a
              href="#projects"
              className="group relative px-8 py-4 bg-gradient-to-r from-emerald-600 to-green-600 text-white font-semibold rounded-xl transition-all duration-300 overflow-hidden"
            >
              <span className="relative z-10">View My Work</span>
              <div className="absolute inset-0 bg-gradient-to-r from-emerald-500 to-green-500 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              <div className="absolute inset-0 bg-[linear-gradient(45deg,transparent,rgba(255,255,255,0.1),transparent)] translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-700" />
            </a>
            <a
              href="#contact"
              className="group relative px-8 py-4 bg-white/[0.03] text-white font-semibold rounded-xl border border-white/10 transition-all duration-300 hover:bg-white/10 hover:border-emerald-500/30 overflow-hidden"
            >
              Get In Touch
              <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-gradient-to-r from-emerald-400 to-green-400 group-hover:w-full transition-all duration-500" />
            </a>
          </div>

          <div className="grid grid-cols-3 gap-4 sm:gap-6 mt-16 max-w-lg mx-auto">
            {stats.map((stat, idx) => (
              <div
                key={stat.label}
                className="glass rounded-2xl p-4 sm:p-5 hover:bg-white/[0.08] transition-all duration-300"
                style={{ animationDelay: `${idx * 0.3}s` }}
              >
                <div className="text-2xl sm:text-3xl font-bold text-gradient">{stat.value}</div>
                <div className="text-[10px] sm:text-xs text-gray-500 mt-1 leading-tight">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="absolute right-8 top-1/3 hidden lg:block">
        <div className="text-3xl glass rounded-xl p-3 animate-float">📊</div>
        <div className="text-3xl glass rounded-xl p-3 absolute mt-16 ml-8 animate-float" style={{ animationDelay: '2s' }}>🤖</div>
        <div className="text-3xl glass rounded-xl p-3 absolute mt-32 animate-float" style={{ animationDelay: '4s' }}>📈</div>
      </div>

      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 animate-float">
        <span className="text-[10px] text-gray-600 tracking-widest uppercase">Scroll</span>
        <div className="w-5 h-8 border-2 border-white/20 rounded-full flex justify-center relative overflow-hidden">
          <div className="w-1 h-2 bg-gradient-to-b from-emerald-400 to-green-400 rounded-full mt-2 animate-bounce" />
          <div className="absolute inset-0 bg-gradient-to-b from-emerald-500/20 to-transparent animate-pulse" />
        </div>
      </div>
    </section>
  )
}