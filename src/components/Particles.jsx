import React, { useEffect, useRef } from 'react'

export default function Particles() {
  const canvasRef = useRef(null)

  useEffect(() => {
    const canvas = canvasRef.current
    const ctx = canvas.getContext('2d')
    let animationFrameId
    let particles = []
    let mouse = { x: 0, y: 0 }

    const resize = () => {
      canvas.width = window.innerWidth
      canvas.height = window.innerHeight
    }
    window.addEventListener('resize', resize)
    document.addEventListener('mousemove', (e) => {
      mouse.x = e.clientX
      mouse.y = e.clientY
    })
    resize()

    class Particle {
      constructor() {
        this.reset()
      }
      reset() {
        this.x = Math.random() * canvas.width
        this.y = Math.random() * canvas.height
        this.z = Math.random() * 300
        this.size = Math.random() * 3 + 0.5
        this.speedX = (Math.random() - 0.5) * 0.3
        this.speedY = (Math.random() - 0.5) * 0.3
        this.speedZ = (Math.random() - 0.5) * 0.2
        this.opacity = Math.random() * 0.6 + 0.1
        this.hue = Math.random() * 60 + 140 // green range
      }
      update() {
        this.x += this.speedX
        this.y += this.speedY
        this.z += this.speedZ

        // Mouse interaction
        const dx = this.x - mouse.x
        const dy = this.y - mouse.y
        const dist = Math.sqrt(dx * dx + dy * dy)
        if (dist < 150) {
          const force = (150 - dist) / 150
          this.x += dx * force * 0.02
          this.y += dy * force * 0.02
        }

        // Wrap
        if (this.x < -50) this.x = canvas.width + 50
        if (this.x > canvas.width + 50) this.x = -50
        if (this.y < -50) this.y = canvas.height + 50
        if (this.y > canvas.height + 50) this.y = -50
        if (this.z < 0 || this.z > 300) this.speedZ *= -1
      }
      draw() {
        const scale = 1 + this.z / 600
        const size = this.size * scale
        const alpha = this.opacity * (1 - Math.abs(this.z - 150) / 150)
        ctx.beginPath()
        ctx.arc(this.x, this.y, size, 0, Math.PI * 2)
        const gradient = ctx.createRadialGradient(this.x, this.y, 0, this.x, this.y, size)
        gradient.addColorStop(0, `rgba(52, 211, 153, ${alpha + 0.3})`)
        gradient.addColorStop(1, `rgba(34, 197, 94, ${alpha})`)
        ctx.fillStyle = gradient
        ctx.fill()
      }
    }

    for (let i = 0; i < 120; i++) {
      particles.push(new Particle())
    }

    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height)

      particles.forEach(p => {
        p.update()
        p.draw()
      })

      // Connections
      particles.forEach((a, i) => {
        for (let j = i + 1; j < particles.length; j++) {
          const b = particles[j]
          const dx = a.x - b.x
          const dy = a.y - b.y
          const dist = Math.sqrt(dx * dx + dy * dy)
          if (dist < 150) {
            ctx.beginPath()
            ctx.moveTo(a.x, a.y)
            ctx.lineTo(b.x, b.y)
            ctx.strokeStyle = `rgba(52, 211, 153, ${0.08 * (1 - dist / 150) * (1 - Math.abs(a.z - b.z) / 300)})`
            ctx.lineWidth = 0.5
            ctx.stroke()
          }
        }
      })

      animationFrameId = requestAnimationFrame(animate)
    }
    animate()

    return () => {
      window.removeEventListener('resize', resize)
      cancelAnimationFrame(animationFrameId)
    }
  }, [])

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 pointer-events-none z-0"
    />
  )
}