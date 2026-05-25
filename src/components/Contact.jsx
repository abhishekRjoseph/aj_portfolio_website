import React, { useState } from 'react'
import { useInView } from '../hooks/useInView'

export default function Contact() {
  const [ref, isVisible] = useInView(0.1)
  const [formData, setFormData] = useState({ name: '', email: '', message: '' })
  const [submitted, setSubmitted] = useState(false)
  const [focused, setFocused] = useState('')

  const handleChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value })

  const handleSubmit = (e) => {
    e.preventDefault()
    setSubmitted(true)
    setFormData({ name: '', email: '', message: '' })
    setTimeout(() => setSubmitted(false), 3000)
  }

  const socialLinks = [
    {
      name: 'GitHub',
      url: 'https://github.com/abhishekjoseph',
      icon: (
        <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
          <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z" />
        </svg>
      ),
      color: 'hover:bg-gray-800/50 hover:text-gray-300',
    },
    {
      name: 'LinkedIn',
      url: 'https://linkedin.com/in/abhishekjoseph',
      icon: (
        <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
          <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
        </svg>
      ),
      color: 'hover:bg-blue-600/20 hover:text-blue-400',
    },
    {
      name: 'Email',
      url: 'mailto:abhishekjosephofficial@gmail.com',
      icon: (
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
        </svg>
      ),
      color: 'hover:bg-emerald-600/20 hover:text-emerald-400',
    },
    {
      name: 'Phone',
      url: 'tel:+918419028229',
      icon: (
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
        </svg>
      ),
      color: 'hover:bg-green-600/20 hover:text-green-400',
    },
  ]

  return (
    <section id="contact" className="relative py-28 md:py-36">
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-1/3 left-1/4 w-96 h-96 bg-emerald-500/5 rounded-full blur-[150px]" />
        <div className="absolute bottom-1/3 right-1/4 w-64 h-64 bg-green-500/5 rounded-full blur-[100px]" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div
          ref={ref}
          className={`transition-all duration-1000 ${
            isVisible ? 'animate-slide-up' : 'opacity-0 translate-y-20'
          }`}
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4 text-center">
            Let's{' '}
            <span className="text-gradient">Connect</span>
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-emerald-500 via-green-500 to-lime-500 rounded-full mx-auto mb-4" />
          <p className="text-gray-500 text-center max-w-xl mx-auto mb-16">
            Have a project in mind or want to discuss product opportunities? Let's talk.
          </p>

          <div className="grid md:grid-cols-5 gap-8 max-w-5xl mx-auto">
            <div className="md:col-span-2 space-y-6">
              <div className="glass rounded-2xl p-6">
                <h3 className="text-lg font-semibold text-white mb-6">Contact Info</h3>
                <div className="space-y-5">
                  {[
                    { icon: '📧', label: 'Email', value: 'abhishekjosephofficial@gmail.com' },
                    { icon: '📞', label: 'Phone', value: '+91 8419028229' },
                    { icon: '📍', label: 'Location', value: 'New Delhi, India' },
                    { icon: '🕐', label: 'Availability', value: 'Open to opportunities', highlight: true },
                  ].map((item) => (
                    <div key={item.label} className="flex items-center gap-4 group">
                      <div className="w-12 h-12 rounded-xl bg-emerald-500/10 flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform duration-300">
                        <span className="text-lg">{item.icon}</span>
                      </div>
                      <div>
                        <p className="text-xs text-gray-500">{item.label}</p>
                        <p className={`font-medium text-sm ${item.highlight ? 'text-emerald-400' : 'text-white'}`}>
                          {item.value}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="glass rounded-2xl p-6">
                <h3 className="text-lg font-semibold text-white mb-4">Connect With Me</h3>
                <div className="flex gap-2 flex-wrap">
                  {socialLinks.map((social) => (
                    <a
                      key={social.name}
                      href={social.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`w-11 h-11 rounded-xl bg-white/5 flex items-center justify-center text-gray-500 transition-all duration-300 ${social.color}`}
                      aria-label={social.name}
                      data-hoverable
                    >
                      {social.icon}
                    </a>
                  ))}
                </div>
              </div>
            </div>

            <div className="md:col-span-3">
              <div className="glass rounded-2xl p-8 h-full">
                {submitted ? (
                  <div className="h-full flex flex-col items-center justify-center text-center py-12">
                    <div className="w-20 h-20 rounded-2xl bg-emerald-500/20 flex items-center justify-center mb-6 relative">
                      <svg className="w-10 h-10 text-emerald-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                      <div className="absolute inset-0 rounded-2xl bg-emerald-400/20 animate-ping" />
                    </div>
                    <h3 className="text-2xl font-bold text-white mb-2">Message Sent! 🎉</h3>
                    <p className="text-gray-400">Thank you! I'll get back to you within 24 hours.</p>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-5">
                    <div className="relative">
                      <label htmlFor="name" className="block text-sm text-gray-400 mb-2">Your Name</label>
                      <div className={`relative rounded-xl transition-all duration-300 ${focused === 'name' ? 'ring-1 ring-emerald-500/50' : ''}`}>
                        <input
                          type="text" id="name" name="name" value={formData.name} onChange={handleChange}
                          onFocus={() => setFocused('name')} onBlur={() => setFocused('')} required
                          className="w-full px-4 py-3.5 bg-white/5 border border-white/10 rounded-xl text-white placeholder-gray-600 focus:outline-none transition-all"
                          placeholder="John Doe"
                        />
                        <div className={`absolute bottom-0 left-0 h-0.5 bg-gradient-to-r from-emerald-400 to-green-400 rounded-full transition-all duration-500 ${focused === 'name' ? 'w-full' : 'w-0'}`} />
                      </div>
                    </div>

                    <div className="relative">
                      <label htmlFor="email" className="block text-sm text-gray-400 mb-2">Your Email</label>
                      <div className={`relative rounded-xl transition-all duration-300 ${focused === 'email' ? 'ring-1 ring-emerald-500/50' : ''}`}>
                        <input
                          type="email" id="email" name="email" value={formData.email} onChange={handleChange}
                          onFocus={() => setFocused('email')} onBlur={() => setFocused('')} required
                          className="w-full px-4 py-3.5 bg-white/5 border border-white/10 rounded-xl text-white placeholder-gray-600 focus:outline-none transition-all"
                          placeholder="john@example.com"
                        />
                        <div className={`absolute bottom-0 left-0 h-0.5 bg-gradient-to-r from-emerald-400 to-green-400 rounded-full transition-all duration-500 ${focused === 'email' ? 'w-full' : 'w-0'}`} />
                      </div>
                    </div>

                    <div className="relative">
                      <label htmlFor="message" className="block text-sm text-gray-400 mb-2">Your Message</label>
                      <div className={`relative rounded-xl transition-all duration-300 ${focused === 'message' ? 'ring-1 ring-emerald-500/50' : ''}`}>
                        <textarea
                          id="message" name="message" value={formData.message} onChange={handleChange}
                          onFocus={() => setFocused('message')} onBlur={() => setFocused('')} required
                          rows={5}
                          className="w-full px-4 py-3.5 bg-white/5 border border-white/10 rounded-xl text-white placeholder-gray-600 focus:outline-none transition-all resize-none"
                          placeholder="Tell me about your project or opportunity..."
                        />
                        <div className={`absolute bottom-0 left-0 h-0.5 bg-gradient-to-r from-emerald-400 to-green-400 rounded-full transition-all duration-500 ${focused === 'message' ? 'w-full' : 'w-0'}`} />
                      </div>
                    </div>

                    <button
                      type="submit" data-hoverable
                      className="group relative w-full py-4 bg-gradient-to-r from-emerald-600 to-green-600 text-white font-semibold rounded-xl transition-all duration-300 overflow-hidden shadow-lg shadow-emerald-500/20"
                    >
                      <span className="relative z-10 flex items-center justify-center gap-2">
                        Send Message
                        <svg className="w-5 h-5 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
                        </svg>
                      </span>
                      <div className="absolute inset-0 bg-gradient-to-r from-emerald-500 to-green-500 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                      <div className="absolute inset-0 bg-[linear-gradient(45deg,transparent,rgba(255,255,255,0.1),transparent)] translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-700" />
                    </button>
                  </form>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}