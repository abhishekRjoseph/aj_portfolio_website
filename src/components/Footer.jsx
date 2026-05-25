import React from 'react'

export default function Footer() {
  return (
    <footer className="relative py-8 border-t border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          <a href="#home" className="text-xl font-bold text-gradient">
            AJ
          </a>
          <p className="text-gray-500 text-sm text-center">
            &copy; {new Date().getFullYear()} Abhishek Joseph. All rights reserved.
          </p>
          <div className="flex gap-4">
            <a href="#" className="text-gray-500 hover:text-gray-300 transition-all text-sm">Privacy</a>
            <a href="#" className="text-gray-500 hover:text-gray-300 transition-all text-sm">Terms</a>
            <a href="#" className="text-gray-500 hover:text-gray-300 transition-all text-sm">Sitemap</a>
          </div>
        </div>
      </div>
    </footer>
  )
}