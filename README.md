# 🌿 Abhishek Joseph — Portfolio Website

A modern, animated portfolio website built with **React 19**, **Vite 6**, and **Tailwind CSS 3**. Features a neon green dark theme with premium animations, 3D interactions, and a custom cursor.

![Portfolio Screenshot](./public/profile.jpg)

## 🚀 Tech Stack

- **React 19** — UI library
- **Vite 6** — Build tool & dev server
- **Tailwind CSS 3** — Utility-first CSS framework
- **Custom CSS** — Animations, gradients, glass morphism

## ✨ Features

### 🎨 Design
- **Neon Green Dark Theme** — Emerald/green/lime gradients on a gray-950 background
- **Glass Morphism** — Frosted glass cards with backdrop blur
- **Animated Gradients** — Text, borders, progress bars, and section dividers
- **Custom Scrollbar** — Slim green-themed scrollbar

### 🖱️ Interactions
- **Custom Cursor** — Neon green dot with trailing effect, scales on hover over links/buttons
- **3D Particle Network** — 120 interactive particles with Z-depth, mouse repulsion, and green connection lines
- **Typewriter Effect** — Cycling words with typing/deleting animation
- **3D Flip Card** — About section profile photo flips 180° on click to reveal bio
- **3D Tilt Cards** — Project cards follow mouse movement with glow behind
- **Expandable Timeline** — Click experience cards to expand/collapse achievements
- **Animated Form** — Underline animates on input focus, success shows ping animation

### 📱 Sections
| Section | Content |
|---------|---------|
| **Hero** | Avatar, typewriter, CTA buttons, stats cards |
| **About** | 3D flip card with profile photo + detailed bio |
| **Skills** | Toggle between animated bar charts & SVG circular progress rings |
| **Projects** | 3D tilt cards with featured/all filter |
| **Experience** | Interactive timeline with expandable achievements |
| **Education** | Cards showing IIT Madras, M.Tech, B.Tech |
| **Contact** | Contact info, social links, animated contact form |
| **Footer** | Copyright & quick links |

## 📁 Project Structure

```
Portfolio/
├── public/
│   ├── profile.jpg          # Your profile photo
│   └── vite.svg
├── src/
│   ├── components/
│   │   ├── Navbar.jsx       # Sticky nav with active section tracking
│   │   ├── Hero.jsx         # Landing section with typewriter
│   │   ├── About.jsx        # 3D flip card profile
│   │   ├── Skills.jsx       # Toggleable skill visualization
│   │   ├── Projects.jsx     # 3D tilt project cards
│   │   ├── Experience.jsx   # Expandable timeline
│   │   ├── Education.jsx    # Education history
│   │   ├── Contact.jsx      # Form + social links
│   │   ├── Footer.jsx       # Site footer
│   │   ├── Particles.jsx    # 3D particle background
│   │   └── CustomCursor.jsx # Custom cursor component
│   ├── hooks/
│   │   └── useInView.js     # IntersectionObserver hook
│   ├── App.jsx              # Main app with loading screen
│   ├── main.jsx             # Entry point
│   └── index.css            # Global styles & animations
├── index.html
├── package.json
├── vite.config.js
├── tailwind.config.js
├── postcss.config.js
└── README.md
```

## 🛠️ Getting Started

### Prerequisites
- Node.js 18+ 
- npm 9+

### Installation

```bash
# Clone or navigate to the project
cd Portfolio

# Install dependencies
npm install

# Start development server
npm run dev
```

The dev server will start at `http://localhost:5173/` (or next available port).

### Build for Production

```bash
npm run build
```

The output will be in the `dist/` folder, ready to deploy to any static hosting (Netlify, Vercel, GitHub Pages, etc.)

### Preview Production Build

```bash
npm run preview
```

## 📸 Adding Your Photo

Place your profile picture in the `public/` folder:

```
public/profile.jpg
```

Requirements:
- Square aspect ratio (1:1) recommended
- At least 400×400px for crisp display
- Supported formats: JPG, PNG, WebP

> If no photo is found, the site gracefully falls back to showing your initials with gradient styling.

## 🎨 Customization

### Colors
The theme uses Tailwind's emerald/green/lime palette. To change colors:
1. Update gradient classes in components (e.g., `from-emerald-500`)
2. Modify `text-gradient` in `src/index.css`
3. Update `glow-green` shadow values in `src/index.css`

### Content
- **Personal Info** — Edit `src/components/About.jsx` (name, email, location)
- **Skills** — Edit skill data in `src/components/Skills.jsx`
- **Projects** — Edit project data in `src/components/Projects.jsx`
- **Experience** — Edit experience data in `src/components/Experience.jsx`
- **Education** — Edit education data in `src/components/Education.jsx`
- **Contact** — Edit email, phone, social links in `src/components/Contact.jsx`

## 📄 Resume Data

The portfolio is populated with real resume data including:
- Data Science & Product Management experience (3+ years)
- Analyst role at Innova Management LLC (Dubai)
- Data Science Internship at ePayLater (Fintech)
- Product Manager Fellowship at Nextleap
- Education: IIT Madras, M.Tech, B.Tech
- CSPO Certification, Power BI, Python, ML expertise

## 📬 Connect

- **Email**: abhishekjosephofficial@gmail.com
- **Phone**: +91 8419028229
- **LinkedIn**: [linkedin.com/in/abhishekjoseph](https://linkedin.com/in/abhishekjoseph)

---

Built with ❤️ using React + Vite + Tailwind CSS