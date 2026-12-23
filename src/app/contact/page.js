'use client'

import { useLayoutEffect, useRef, useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { hiringEmail, hiringLink, workEmail } from '../../contact'
import styles from './page.module.scss'

const contacts = [
  ['Hiring', hiringEmail, 'mailto:' + hiringEmail],
  ['Client work', workEmail, 'mailto:' + workEmail],
  ['Phone', '+971 52 950 8473', 'tel:+971529508473'],
  ['LinkedIn', 'Aasir Wahab', 'https://www.linkedin.com/in/aasirwahab/']
]

export default function Contact() {
  const root = useRef(null)
  const timer = useRef(null)
  const [feedback, setFeedback] = useState('')

  useLayoutEffect(() => {
    gsap.registerPlugin(ScrollTrigger)
    const media = gsap.matchMedia()
    media.add({
      reduced: '(prefers-reduced-motion: reduce)',
      regular: '(prefers-reduced-motion: no-preference)'
    }, ({ conditions }) => {
      const page = root.current
      const reduced = conditions.reduced
      gsap.from(page.querySelectorAll('p, h1, figure, button, section a'), {
        opacity: reduced ? 0.75 : 0.25, y: reduced ? 0 : 24,
        duration: 0.75, stagger: 0.065, ease: 'power3.out'
      })
      if (!reduced) {
        gsap.to(page.querySelector('svg'), {
          rotation: 55, ease: 'none',
          scrollTrigger: { trigger: page, start: 'top top', end: 'bottom bottom', scrub: 0.6 }
        })
      }
      page.querySelectorAll('address a, footer').forEach(row => {
        const timeline = gsap.timeline({
          scrollTrigger: { trigger: row, start: 'top 100%', end: 'clamp(top 72%)', scrub: 0.4 }
        })
        timeline.from(row.querySelector('i'), {
          scaleX: reduced ? 1 : 0, opacity: 0.4, ease: 'power2.out'
        }).from(row.querySelectorAll('span'), {
          y: reduced ? 0 : 16, opacity: 0.65, stagger: 0.05
        }, 0)
      })
    })
    return () => {
      media.revert()
      clearTimeout(timer.current)
    }
  }, [])

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(hiringEmail)
      setFeedback('Email copied')
    } catch {
      setFeedback('Select and copy ' + hiringEmail)
    }
    clearTimeout(timer.current)
    timer.current = setTimeout(() => setFeedback(''), 4000)
  }

  return (
    <main className={styles.contact} ref={root}>
      <section className={styles.intro} aria-labelledby="contact-title">
        <div>
          <p className={styles.status}>Open to Full-Stack AI roles</p>
          <h1 id="contact-title">Let’s talk about<br /><em>your team.</em></h1>
          <p className={styles.summary}>I’m a Full-Stack AI Engineer based in Dubai and open to opportunities across the UAE. Send me the job description or tell me what your team is building.</p>
          <div className={styles.actions}>
            <a href={hiringLink}>Email me ↗</a>
            <button type="button" onClick={copyEmail}>Copy hiring email</button>
            <span role="status">{feedback}</span>
          </div>
        </div>
        <figure>
          <svg viewBox="0 0 240 240" fill="none" stroke="currentColor" aria-hidden="true">
            {Array.from({ length: 18 }, (_, i) => (
              <ellipse key={i} cx="120" cy="120" rx="119" ry="92" transform={`rotate(${i * 10} 120 120)`} />
            ))}
          </svg>
          <Image src="/aasir-original.png" width={420} height={420} alt="Aasir Wahab" priority unoptimized />
        </figure>
      </section>

      <address aria-label="Contact details">
        {contacts.map(([label, value, href]) => (
          <a key={label} href={href}>
            <i aria-hidden="true" />
            <span>{label}</span>
            <span>{value}</span>
            <span aria-hidden="true">↗</span>
          </a>
        ))}
      </address>

      <footer>
        <i aria-hidden="true" />
        <span>© {new Date().getFullYear()} Aasir Wahab</span>
        <span><Link href="/work">Projects</Link><Link href="/about">About me</Link></span>
      </footer>
    </main>
  )
}
