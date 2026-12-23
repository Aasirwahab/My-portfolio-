'use client'

import { useLayoutEffect, useRef } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import Contact from '../../components/Contact'
import { featured } from '../../components/Projects/projects'
import styles from './page.module.scss'

const decisions = [
  {
    project: 'The Runway',
    title: 'Two ways to shop a look',
    text: 'Some shoppers want the whole outfit. Others want to know where to find one jacket. I put interactive pins on the photo and kept a separate action for adding the full look to the bag.'
  },
  {
    project: 'Union Tower',
    title: 'A room tour on more devices',
    text: 'I used WebGL2 to let buyers look around a room in 360°. If their device can’t render the panorama, they can still see the room in a flat photo and compare floor plans.'
  },
  {
    project: 'LeadFlow',
    title: 'Catching duplicates before scoring',
    text: 'A repeated row in a CSV could send the same prospect through AI scoring twice. I built a background job to validate the import and check it against existing leads first.'
  }
]

export default function About() {
  const content = useRef(null)

  useLayoutEffect(() => {
    gsap.registerPlugin(ScrollTrigger)
    const media = gsap.matchMedia()
    media.add({
      regular: '(prefers-reduced-motion: no-preference)',
      reduced: '(prefers-reduced-motion: reduce)'
    }, ({ conditions }) => {
      const root = content.current
      const reduce = conditions.reduced
      const profile = root.querySelector('section')
      gsap.from(profile.querySelectorAll('figure, h1, p, nav'), {
        opacity: reduce ? 0.75 : 0.2, y: reduce ? 0 : 24,
        duration: 0.7, stagger: 0.07, ease: 'power3.out'
      })

      root.querySelectorAll('article').forEach(row => {
        const timeline = gsap.timeline({
          scrollTrigger: { trigger: row, start: 'top 98%', end: 'top 58%', scrub: 0.45 }
        })
        timeline.from(row.querySelector('hr'), {
          scaleX: reduce ? 1 : 0, opacity: 0.4, ease: 'power2.out'
        }).from(row.querySelector('div'), {
          y: reduce ? 0 : 22, opacity: 0.55, ease: 'power2.out'
        }, 0)
        if (!reduce) {
          timeline.from(row.querySelector('img'), { scale: 1.1, ease: 'power2.out' }, 0)
        }
      })
    })
    return () => media.revert()
  }, [])

  return (
    <main>
      <div className={styles.about} ref={content}>
        <section className={styles.profile} aria-labelledby="about-name">
          <figure>
            <Image src="/aasir-original.png" alt="Aasir Wahab" fill priority unoptimized />
          </figure>
          <div>
            <p className={styles.status}>Open to full-stack and AI roles</p>
            <h1 id="about-name">I’m Aasir <em>Wahab</em></h1>
            <p className={styles.lead}>I’m a full-stack software engineer in Dubai with 3+ years of experience building web applications and AI tools.</p>
            <p>I work directly with clients to understand how they work, design the interface and build the APIs. I stay involved through testing and deployment.</p>
            <p>I use React, Next.js and TypeScript for interfaces, and Node.js, Python, PostgreSQL and MongoDB for backend services. I studied software engineering at Solent University.</p>
            <nav aria-label="About me links">
              <Link href="/work">View projects ↗</Link>
              <a href="mailto:aasir@webvoxelstudio.uk">Email me ↗</a>
              <a href="https://www.linkedin.com/in/aasirwahab/" target="_blank" rel="noopener noreferrer">LinkedIn ↗</a>
            </nav>
          </div>
        </section>

        <section className={styles.work} aria-labelledby="decisions-title">
          <h2 id="decisions-title">How I make <em>decisions</em></h2>
          {decisions.map(({ project, title, text }, index) => {
            const work = featured.find(item => item.title === project)
            return (
              <article key={project}>
                <hr aria-hidden="true" />
                <span aria-hidden="true">0{index + 1}</span>
                <div>
                  <h3>{title}</h3>
                  <p>{text}</p>
                  <a href={work.link} target="_blank" rel="noopener noreferrer">Explore {project} ↗</a>
                </div>
                <figure>
                  <Image src={work.image} width={1152} height={864} sizes="(max-width: 720px) 88vw, 25vw" alt={project + ' interface'} />
                </figure>
              </article>
            )
          })}
        </section>
      </div>
      <Contact />
    </main>
  )
}
