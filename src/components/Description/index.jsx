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
          I build software that helps sales teams <em>follow up.</em>
        </p>
        <div className={styles.details}>
          <p>I built the first production version of INSIGNAR. After a conversation, a prospect can tap an NFC card to open a personal page, ask questions and book a meeting.</p>
          <p>For LeadFlow, I built a system that checks imported contacts for errors and duplicates before Claude researches and scores each prospect.</p>
        </div>
        <div className={styles.links}>
          <Link href="/about">More about me <span aria-hidden="true">↗</span></Link>
          <a href="https://www.linkedin.com/in/aasirwahab/" target="_blank" rel="noopener noreferrer">LinkedIn <span aria-hidden="true">↗</span></a>
        </div>
      </div>
    </section>
  )
}
