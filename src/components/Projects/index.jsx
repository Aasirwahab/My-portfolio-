'use client'

import { useLayoutEffect, useRef } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { featured, archive } from './projects'
import styles from './style.module.scss'

export default function Projects({ showArchive = false }) {
  const root = useRef(null)
  const Heading = showArchive ? 'h1' : 'h2'

  useLayoutEffect(() => {
    gsap.registerPlugin(ScrollTrigger)
    const media = gsap.matchMedia()
    media.add('(prefers-reduced-motion: no-preference)', () => {
      const section = root.current
      gsap.from(section.querySelector('header'), {
        y: 26, duration: 0.8, ease: 'power3.out',
        scrollTrigger: { trigger: section, start: 'top 92%', once: true }
      })

      section.querySelectorAll('article').forEach((card, index) => {
        const frame = card.querySelector('figure')
        const timeline = gsap.timeline({
          scrollTrigger: {
            trigger: card, start: 'top 98%', end: 'top 48%', scrub: 0.45
          }
        })
        const delay = index % 2 && window.innerWidth > 760 ? 0.09 : 0
        timeline.from(frame, {
          y: 38, scale: 0.965, duration: 1, ease: 'power2.out'
        }, delay).from(frame.querySelector('img'), {
          scale: 1.08, duration: 1.15, ease: 'power2.out'
        }, delay).from(card.querySelector('h3'), {
          y: 18, duration: 0.8, ease: 'power2.out'
        }, delay + 0.15)
      })
    })
    return () => media.revert()
  }, [])

  return (
    <section id="projects" ref={root} aria-labelledby="projects-heading"
      className={showArchive ? styles.full : styles.projects}>
      <header className={styles.heading}>
        <Heading id="projects-heading">Selected <em>projects</em></Heading>
        {!showArchive && <Link href="/work">All projects <span aria-hidden="true">↗</span></Link>}
      </header>
      <div className={styles.grid}>
        {featured.map(project => (
          <article key={project.title}>
            <a href={project.link} target="_blank" rel="noopener noreferrer"
              aria-label={`Visit ${project.title} in a new tab`}>
              <figure>
                <Image src={project.image} width={1152} height={864}
                  alt={`${project.title} website preview`}
                  sizes="(max-width: 760px) 88vw, 42vw" />
              </figure>
              <div className={styles.info}>
                <div className={styles.category}>{project.category}</div>
                <h3>{project.title}<span aria-hidden="true">↗</span></h3>
                <p>{project.description}</p>
                <ul>{project.technologies.map(tool => <li key={tool}>{tool}</li>)}</ul>
              </div>
            </a>
          </article>
        ))}
      </div>
      {showArchive && (
        <div className={styles.archive}>
          <h2>Earlier projects</h2>
          {archive.map(project => (
            <a key={project.title} href={project.link} target="_blank" rel="noopener noreferrer">
              <Image src={project.image} width={144} height={96} alt="" />
              <div><h3>{project.title}</h3><p>{project.description}</p></div>
              <span aria-hidden="true">↗</span>
            </a>
          ))}
        </div>
      )}
    </section>
  )
}
