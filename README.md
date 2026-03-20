# 🚀 Sagar Kharat — Portfolio Website

A world-class futuristic developer portfolio built with Next.js 14, Framer Motion, and Tailwind CSS.

## ✨ Features

- 🌌 **Cyberpunk dark theme** with neon blue/purple accents
- 🎯 **Custom animated cursor** with ring trail effect  
- 💫 **Interactive particles background** with mouse repulsion
- ⌨️ **Typewriter animation** cycling through roles
- 🪟 **Glassmorphism UI** throughout
- 📱 **Fully responsive** — mobile-first design
- 🤖 **AI Chatbot** powered by Claude (Anthropic API)
- 📊 **Animated skill bars** and stat counters
- 🗂️ **Project cards** with hover effects
- 📅 **Animated timeline** of journey milestones
- 🏆 **Achievements & Certifications** with modal preview
- 📬 **Contact form** with status feedback
- ⚡ **Cinematic scroll animations** on every section

## 🛠️ Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Styling**: Tailwind CSS with custom cyberpunk tokens
- **Animations**: Framer Motion
- **Icons**: Lucide React
- **Fonts**: Orbitron + Rajdhani + JetBrains Mono
- **AI Chatbot**: Anthropic Claude API

## 🚀 Getting Started

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Build for production
npm run build

# Start production server
npm start
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## 🌐 Deploy to Vercel

1. Push this project to your GitHub repo: `SagarKharat1122/portfolio`
2. Visit [vercel.com](https://vercel.com) and import the repo
3. Click **Deploy** — Vercel auto-detects Next.js
4. Done! Your portfolio is live 🎉

## 📁 Project Structure

```
src/
├── app/
│   ├── layout.tsx       # Root layout with fonts & metadata
│   ├── page.tsx         # Main page assembling all sections
│   └── globals.css      # Global styles, CSS vars, animations
├── components/
│   ├── ui/
│   │   ├── Cursor.tsx           # Custom animated cursor
│   │   ├── Particles.tsx        # Interactive canvas particles
│   │   ├── Navbar.tsx           # Sticky nav with active state
│   │   ├── SectionHeader.tsx    # Reusable section title
│   │   ├── ChatBot.tsx          # AI chatbot (Claude-powered)
│   │   └── Footer.tsx           # Footer with socials
│   └── sections/
│       ├── HeroSection.tsx       # Hero + typing animation
│       ├── AboutSection.tsx      # Story + code block visual
│       ├── StatsSection.tsx      # Animated counters
│       ├── SkillsSection.tsx     # Skill bars by category
│       ├── ProjectsSection.tsx   # Project cards
│       ├── ExperienceSection.tsx # Internship experience
│       ├── TimelineSection.tsx   # Journey timeline
│       ├── AchievementsSection.tsx # Hackathons & awards
│       ├── CertificationsSection.tsx # Certs with modal
│       └── ContactSection.tsx    # Contact form + links
```

## 🎨 Customization

Edit section data directly in each component file:
- Projects → `ProjectsSection.tsx`
- Skills → `SkillsSection.tsx`  
- Achievements → `AchievementsSection.tsx`
- Timeline → `TimelineSection.tsx`

## 📧 Contact

**Sagar Kharat** — [GitHub](https://github.com/SagarKharat1122)
