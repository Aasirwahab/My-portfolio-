'use client'

import Image from 'next/image'
import { useLayoutEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import styles from './style.module.scss'

const email = 'aasir@webvoxelstudio.uk'

export default function Contact() {
  const footer = useRef(null)

  useLayoutEffect(() => {
    gsap.registerPlugin(ScrollTrigger)
    const media = gsap.matchMedia()
    media.add({
      reduced: '(prefers-reduced-motion: reduce)',
      regular: '(prefers-reduced-motion: no-preference)'
    }, ({ conditions }) => {
      const root = footer.current
      const reduced = conditions.reduced
      const timeline = gsap.timeline({
        scrollTrigger: {
          trigger: root,
          start: 'top 98%',
          end: 'clamp(top 20%)',
          scrub: reduced ? true : 0.45
        }
      })
      timeline
        .from(root.querySelector('h2'), {
          y: reduced ? 0 : 38, opacity: 0.65, duration: 0.8, ease: 'power2.out'
        })
        .from(root.querySelector('hr'), {
          scaleX: reduced ? 1 : 0, opacity: 0.4, duration: 0.9, ease: 'power2.out'
        }, 0.1)
        .from(root.querySelectorAll('address a'), {
          y: reduced ? 0 : 18, opacity: 0.7, stagger: 0.1, duration: 0.6
        }, 0.25)
    })
    return () => media.revert()
  }, [])

  function backToTop() {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    window.scrollTo({ top: 0, behavior: reduced ? 'instant' : 'smooth' })
    document.querySelector('header a')?.focus({ preventScroll: true })
  }

  return (
    <footer className={styles.footer} id="contact" ref={footer} aria-labelledby="contact-heading">
      <div className={styles.profile}>
        <Image src="/aasir-original.png" width={60} height={60} alt="" />
        <div>
          <strong>Aasir Wahab</strong>
          <p>Open to Full-Stack AI roles</p>
        </div>
      </div>

      <div className={styles.invite}>
        <h2 id="contact-heading">Hiring a Full-Stack<br /><em>AI Engineer?</em></h2>
        <a className={styles.cta} href={'mailto:' + email + '?subject=Full-Stack%20AI%20Engineer%20opportunity'}>
          Email me <span aria-hidden="true">↗</span>
        </a>
      </div>

      <hr />
      <address>
        <a href={'mailto:' + email}>
          <small>Email</small>{email} <span aria-hidden="true">↗</span>
        </a>
        <a href="tel:+971529508473">
          <small>Phone</small>+971 52 950 8473 <span aria-hidden="true">↗</span>
        </a>
        <a href="https://www.linkedin.com/in/aasirwahab/" target="_blank" rel="noopener noreferrer">
          <small>LinkedIn</small>Aasir Wahab <span aria-hidden="true">↗</span>
        </a>
      </address>

      <div className={styles.base}>
        <span>© {new Date().getFullYear()} Aasir Wahab</span>
        <button type="button" onClick={backToTop}>Back to top <span aria-hidden="true">↑</span></button>
      </div>
    </footer>
  )
}
