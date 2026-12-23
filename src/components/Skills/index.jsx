'use client'

import { useLayoutEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { featured } from '../Projects/projects'
import styles from './style.module.scss'

const skills = [
  {
    title: 'Frontend development',
    tools: ['React', 'Next.js', 'TypeScript', 'Tailwind CSS'],
    example: 'I built a shoppable lookbook where customers can select individual pieces in a photo or add the full outfit to their bag.',
    project: 'The Runway'
  },
  {
    title: 'Motion & 3D',
    tools: ['GSAP', 'Framer Motion', 'Three.js', 'WebGL2'],
    example: 'I built 360° room tours with WebGL2 and added a flat view for devices without WebGL support.',
    project: 'Union Tower'
  },
  {
    title: 'Backend & data',
    tools: ['Node.js', 'PostgreSQL', 'Supabase', 'Trigger.dev'],
    example: 'I connected table reservations to email notifications so restaurant staff know when a guest books a table.',
    project: 'Loomi'
  },
  {
    title: 'AI integration',
    tools: ['Claude', 'TypeScript', 'Trigger.dev'],
    example: 'I connected Claude to LeadFlow so sales teams can review each prospect’s research and score before deciding who to contact.',
    project: 'LeadFlow'
  }
]

export default function Skills() {
  const root = useRef(null)

  useLayoutEffect(() => {
    gsap.registerPlugin(ScrollTrigger)
    const media = gsap.matchMedia()
    media.add('(prefers-reduced-motion: no-preference)', () => {
      const section = root.current
      gsap.to(section.querySelector('svg'), {
        rotation: 95,
        ease: 'none',
        scrollTrigger: { trigger: section, start: 'top bottom', end: 'bottom top', scrub: 0.65 }
      })

      section.querySelectorAll('article').forEach(row => {
        const reveal = gsap.timeline({
          scrollTrigger: { trigger: row, start: 'top 96%', end: 'top 62%', scrub: 0.35 }
        })
        reveal
          .from(row.querySelector('hr'), { scaleX: 0, ease: 'power2.out' })
          .from(row.querySelector('h3'), { y: 22, opacity: 0.55, ease: 'power2.out' }, 0)
          .from(row.querySelectorAll('li'), {
            y: 10, opacity: 0.45, stagger: 0.05, ease: 'power2.out'
          }, 0.08)
      })
    })
    media.add('(min-width: 851px) and (min-height: 550px) and (prefers-reduced-motion: no-preference)', () => {
      const intro = root.current.querySelector('.' + styles.intro)
      const list = root.current.querySelector('.' + styles.list)
      const travel = () => Math.max(0, list.offsetHeight - intro.offsetHeight)
      gsap.to(intro, {
        y: travel,
        ease: 'none',
        scrollTrigger: {
          trigger: list,
          start: 'top 110px',
          end: () => '+=' + travel(),
          invalidateOnRefresh: true,
          scrub: true
        }
      })
    })
    return () => media.revert()
  }, [])

  return (
    <section ref={root} className={styles.skills} id="skills" aria-labelledby="skills-title">
      <div className={styles.intro}>
        <h2 id="skills-title">Skills <em>in practice</em></h2>
        <svg viewBox="-110 -110 220 220" fill="none" stroke="currentColor" aria-hidden="true">
          {Array.from({ length: 32 }, (_, index) => (
            <ellipse key={index} cx="0" cy="-28" rx="76" ry="49"
              transform={`rotate(${index * 11.25})`} />
          ))}
        </svg>
      </div>
      <div className={styles.list}>
        {skills.map(({ title, tools, example, project }, index) => {
          const work = featured.find(item => item.title === project)
          return (
            <article key={title}>
              <hr aria-hidden="true" />
              <span className={styles.number} aria-hidden="true">0{index + 1}</span>
              <div>
                <h3>{title}</h3>
                <ul>{tools.map(tool => <li key={tool}>{tool}</li>)}</ul>
                <p>{example}</p>
                {work && (
                  <a href={work.link} target="_blank" rel="noopener noreferrer">
                    View {project} <span aria-hidden="true">↗</span>
                  </a>
                )}
              </div>
            </article>
          )
        })}
      </div>
    </section>
  )
}
