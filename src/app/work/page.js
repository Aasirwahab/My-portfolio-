'use client'

import { useLayoutEffect, useRef, useState } from 'react'
import Image from 'next/image'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import Contact from '../../components/Contact'
import { featured, archive } from '../../components/Projects/projects'
import styles from './page.module.scss'

const additional = [
  {
    title: 'Yousuf Traders',
    category: 'Watch store',
    description: 'The storefront lets shoppers explore watch brands, compare prices in Sri Lankan rupees and check stock on new arrivals.',
    technologies: ['Product catalog', 'Inventory', 'E-commerce'],
    link: 'https://yousuftraders.store/',
    image: '/projects/yousuf-store.jpeg'
  },
  {
    title: 'Synthesis.AI',
    category: 'Conversational AI',
    description: 'An interactive chat preview shows how an assistant can answer an order inquiry and display a delivery update inside the conversation.',
    technologies: ['Chat interface', 'Motion design', 'SaaS'],
    link: 'https://ai-chat-saas-mu.vercel.app/',
    image: '/projects/synthesis.jpg'
  },
  {
    title: 'Networx London',
    category: 'Professional events',
    description: 'A London events site where founders, operators and investors can explore small gatherings and learn how the network works.',
    technologies: ['Event discovery', 'Responsive design'],
    link: 'https://networking-event-website.vercel.app/',
    image: '/projects/networx.jpg'
  }
]

const gallery = [...featured, ...additional]
const projects = [...gallery, ...archive]
const focus = {
  'Yousuf Traders': 'Watch discovery and availability',
  'Synthesis.AI': 'Product demo and chat preview',
  'Networx London': 'Event discovery',
  'Union Tower': 'Interactive 3D development',
  Loomi: 'Frontend & booking integration',
  LeadFlow: 'AI lead scoring & data validation',
  'The Runway': 'Shopping interactions',
  INSIGNAR: 'Full-stack development & AI follow-ups'
}

function Project({ project, index, compact }) {
  const { title, image, link, description, category, technologies } = project
  return (
    <article className={compact ? styles.row : styles.feature}>
      <hr aria-hidden="true" />
      <a href={link} target="_blank" rel="noopener noreferrer"
        aria-label={`Visit ${title} in a new tab`}>
        <figure>
          <Image src={image} alt={title + ' website preview'} width={1152} height={864}
            priority={index === 0}
            sizes={compact ? '140px' : '(max-width: 760px) 88vw, 45vw'} />
        </figure>
        <div className={styles.copy}>
          <div className={styles.meta}>
            <span>{String(index + 1).padStart(2, '0')}</span> {category}
          </div>
          <h3>{title}</h3>
          {!compact && <h4>{focus[title]}</h4>}
          <p>{description}</p>
          <ul>{technologies.map(tool => <li key={tool}>{tool}</li>)}</ul>
          {!compact && <span className={styles.visit}>View live site ↗</span>}
        </div>
        {compact && <span className={styles.arrow} aria-hidden="true">↗</span>}
      </a>
    </article>
  )
}

export default function Work() {
  const root = useRef(null)
  const [list, setList] = useState(false)

  useLayoutEffect(() => {
    gsap.registerPlugin(ScrollTrigger)
    const media = gsap.matchMedia()
    media.add({
      full: '(prefers-reduced-motion: no-preference)',
      reduced: '(prefers-reduced-motion: reduce)'
    }, ({ conditions }) => {
      const reduced = conditions.reduced
      root.current.querySelectorAll('article').forEach(card => {
        const reveal = gsap.timeline({
          scrollTrigger: {
            trigger: card,
            start: 'top 98%',
            end: 'top 58%',
            scrub: reduced ? true : 0.45
          }
        })
        reveal.from(card.querySelector('hr'), {
          scaleX: reduced ? 1 : 0, opacity: 0.45, ease: 'power2.out'
        }, 0)
        reveal.from(card.querySelector('.' + styles.copy), {
          y: reduced ? 0 : 28, opacity: 0.65, ease: 'power2.out'
        }, 0)
        if (!reduced && !list) {
          reveal.from(card.querySelector('img'), {
            scale: 1.08, ease: 'power2.out', duration: 0.75
          }, 0)
        }
      })
    })
    // The footer moves when the compact view changes the document height.
    const frame = requestAnimationFrame(() => ScrollTrigger.refresh())
    return () => {
      cancelAnimationFrame(frame)
      media.revert()
    }
  }, [list])

  return (
    <main>
      <div className={styles.work} ref={root}>
        <div className={styles.heading}>
          <div>
            <h1>All <em>projects</em></h1>
            <p>My work as a Full-Stack AI Engineer spans AI sales tools, online stores and interactive property tours.</p>
          </div>
          <div role="group" aria-label="Project layout" className={styles.switcher}>
            <button type="button" aria-pressed={!list} onClick={() => setList(false)}>
              <svg viewBox="0 0 16 16" aria-hidden="true"><path d="M1 1h6v6H1zM9 1h6v6H9zM1 9h6v6H1zM9 9h6v6H9z" /></svg>
              Gallery
            </button>
            <button type="button" aria-pressed={list} onClick={() => setList(true)}>
              <svg viewBox="0 0 16 16" aria-hidden="true"><path d="M1 2h14v2H1zM1 7h14v2H1zM1 12h14v2H1z" /></svg>
              List
            </button>
          </div>
        </div>
        <section aria-label={list ? 'All projects' : 'Featured projects'}>
          {(list ? projects : gallery).map((project, index) => (
            <Project key={project.title} project={project} index={index} compact={list} />
          ))}
        </section>
        {!list && (
          <section>
            <h2>Earlier <em>work</em></h2>
            {archive.map((project, index) => (
              <Project key={project.title} project={project} index={gallery.length + index} compact />
            ))}
          </section>
        )}
      </div>
      <Contact />
    </main>
  )
}
