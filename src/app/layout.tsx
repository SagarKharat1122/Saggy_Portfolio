import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Sagar Kharat | Android Developer & Backend Engineer',
  description: 'Portfolio of Sagar Kharat — Android Developer, Backend Engineer & Problem Solver. Building real-world solutions with code.',
  keywords: ['Sagar Kharat', 'Android Developer', 'Backend Engineer', 'Java', 'Spring Boot', 'Firebase'],
  authors: [{ name: 'Sagar Kharat' }],
  openGraph: {
    title: 'Sagar Kharat | Android Developer & Backend Engineer',
    description: 'Building Real-World Solutions with Code',
    type: 'website',
  },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="scroll-smooth">
      <body>{children}</body>
    </html>
  )
}
