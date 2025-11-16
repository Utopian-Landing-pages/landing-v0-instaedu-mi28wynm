import type { Metadata } from 'next'
import { Inter, Fredoka } from 'next/font/google'
import './globals.css'

const inter = Inter({ 
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
})

const fredoka = Fredoka({ 
  subsets: ['latin'],
  variable: '--font-fredoka',
  weight: ['400', '500', '600', '700'],
  display: 'swap',
})

export const metadata: Metadata = {
  title: 'InstaEdu - Safe Social Learning for Kids',
  description: 'An Instagram-style social learning platform for children, offering a safe and engaging space for educational content discovery and interaction through short videos, images, and moderated comments.',
  openGraph: {
    title: 'InstaEdu - Safe Social Learning for Kids',
    description: 'An Instagram-style social learning platform for children, offering a safe and engaging space for educational content discovery and interaction through short videos, images, and moderated comments.',
    url: 'https://utopia-ai-prod-1.web.app/projects/wdGXSFyiZMQ4rGJGUejm',
    images: [{
      url: 'https://source.unsplash.com/1200x630/?education,kids,learning,social',
      width: 1200,
      height: 630
    }]
  }
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className={`${inter.variable} ${fredoka.variable}`}>
      <body className="font-sans antialiased">{children}</body>
    </html>
  )
}
