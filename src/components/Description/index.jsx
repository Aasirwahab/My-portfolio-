import Link from 'next/link'
import styles from './style.module.scss'

export default function Description() {
  return (
    <section className={styles.about} aria-labelledby="about-title">
      <div className={styles.label}>
        <h2 id="about-title">About me</h2>
        <svg viewBox="0 0 64 64" fill="none" aria-hidden="true">
          <path d="M5 5l53 53M12 58h46V12" stroke="currentColor" strokeWidth="5" />
        </svg>
      </div>
      <div className={styles.content}>
        <p className={styles.lead}>
          I turn Figma designs into responsive <em>React interfaces.</em>
        </p>
        <div className={styles.details}>
          <p>For Aethereal, I built a gallery to showcase architecture. For Signature Aroma, I designed a storefront where shoppers can browse fragrances.</p>
          <p>I’m looking for a frontend role where I can work with designers and engineers to build reusable components and refine how they feel to use.</p>
        </div>
        <div className={styles.links}>
          <Link href="/about">More about me <span aria-hidden="true">↗</span></Link>
          <a href="https://www.linkedin.com/in/aasir-wahab-2b19ba2a1/" target="_blank" rel="noopener noreferrer">LinkedIn <span aria-hidden="true">↗</span></a>
        </div>
      </div>
    </section>
  )
}
