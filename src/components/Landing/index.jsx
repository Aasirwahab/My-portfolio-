'use client'

import { useLayoutEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import Image from 'next/image'
import Link from 'next/link'
import { hiringLink } from '../../contact'
import styles from './style.module.scss'

const skills = [
  ['React', 'react'], ['Next.js', 'nextdotjs'], ['JavaScript', 'javascript'],
  ['GSAP', 'greensock'], ['Framer Motion', 'framer'], ['Sass', 'sass'],
  ['Figma', 'figma'], ['WebGL', 'webgl']
]

function SkillsMarquee() {
  return (
    <div className={styles.marquee}>
      <div className={styles.track}>
        {[0, 1].map(copy => (
          <div key={copy} className={styles.sequence} aria-hidden={copy === 1}>
            {skills.map(([skill, icon]) => (
              <span key={skill}>
                <Image src={'/skills/' + icon + '.svg'} alt="" width={32} height={32} />
                {skill}
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  )
}

export default function Landing() {
  const root = useRef(null)

  useLayoutEffect(() => {
    gsap.registerPlugin(ScrollTrigger)
    const motion = gsap.matchMedia()
    motion.add('(prefers-reduced-motion: no-preference)', () => {
      const section = root.current
      const intro = section.querySelector('.' + styles.intro)
      const portrait = section.querySelector('.' + styles.portrait)
      const contours = section.querySelector('svg')
      gsap.timeline({ defaults: { ease: 'power3.out' } })
        .from(portrait, { y: 45, opacity: 0, duration: 1 })
        .from(intro.children, { y: 26, opacity: 0, stagger: 0.085, duration: 0.75 }, 0)
        .from(contours.children, {
          strokeDashoffset: 1, duration: 1.3, stagger: 0.055, ease: 'power2.inOut'
        }, 0.1)

      gsap.to(contours, {
        yPercent: 12, ease: 'none',
        scrollTrigger: { trigger: section, start: 'top top', end: 'bottom top', scrub: 0.5 }
      })
    })
    motion.add('(prefers-reduced-motion: reduce)', () => {
      const section = root.current
      gsap.from(section.querySelectorAll('h1, h2, svg'), {
        opacity: 0.65, duration: 0.45, stagger: 0.06, ease: 'power1.out'
      })
    })
    return () => motion.revert()
  }, [])

  return (
    <section ref={root} className={styles.landing}>
      <div className={styles.layout}>
        <div className={styles.visual}>
          <svg viewBox="0 0 400 520" fill="none" aria-hidden="true">
            {Array.from({ length: 5 }, (_, i) => (
              <ellipse key={i} cx="200" cy="276" rx={215 + i * 10} ry={268 + i * 10}
                transform="rotate(28 200 276)" pathLength="1" strokeDasharray="1" />
            ))}
            </svg>
          <div className={styles.portrait}>
            <Image
              src="/aasir-original.png"
              unoptimized
              alt="Aasir Wahab"
              fill
              priority
            />
        </div>
        </div>
        <div className={styles.intro}>
          <p className={styles.status}>Open to work</p>
          <h1>Aasir Wahab</h1>
          <h2>Full-Stack <em>AI Engineer</em></h2>
          <p className={styles.summary}>I build web apps and AI tools with Next.js, TypeScript, Python and large language models. Based in Dubai with 3+ years in software engineering.</p>
          <div className={styles.actions}>
            <Link href="/work">View projects <span aria-hidden="true">↗</span></Link>
            <a href={hiringLink}>Email me <span aria-hidden="true">↗</span></a>
          </div>
        </div>
      </div>
      <SkillsMarquee />
    </section>
  )
}
