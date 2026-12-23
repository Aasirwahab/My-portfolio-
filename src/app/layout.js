import './globals.css'
import { Inter } from 'next/font/google'
import Header from '../components/Header';
import SmoothScroll from '../components/SmoothScroll';

const inter = Inter({ subsets: ['latin'] })

export const metadata = {
  title: 'Aasir Wahab | Full-Stack Software Engineer in Dubai',
  description: 'Aasir Wahab is a full-stack software engineer in Dubai with 3+ years of experience building AI sales tools, web applications and e-commerce sites.',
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

