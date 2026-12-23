'use client';
import styles from './page.module.scss'
import Landing from '../components/Landing';
import Projects from '../components/Projects';
import Description from '../components/Description';
import Skills from '../components/Skills';
import Contact from '../components/Contact';

export default function Home() {

  return (
    <main className={styles.main}>
      <Landing />
      <Description />
      <Projects />
      <Skills />
      <Contact />
    </main>
  )
}
