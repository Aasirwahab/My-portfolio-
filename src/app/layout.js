import './globals.css'
import { Inter } from 'next/font/google'
import Header from '../components/Header';
import SmoothScroll from '../components/SmoothScroll';

const inter = Inter({ subsets: ['latin'] })

export const metadata = {
  title: 'Aasir Wahab | Frontend Developer',
  description: 'Explore Aasir Wahab’s frontend projects, from React and Next.js interfaces to interactive animation with GSAP and Framer Motion.',
}

export default function RootLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={inter.className}>
        <SmoothScroll>
          <Header />
          {children}
        </SmoothScroll>
      </body>
    </html>
  )
}

