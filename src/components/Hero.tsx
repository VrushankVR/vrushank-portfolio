import styles from './Hero.module.css';
import FloatingShapes from './FloatingShapes';

export default function Hero() {
  return (
    <section id="hero" className={styles.hero}>
      {/* Background grid */}
      <div className={styles.bgGrid} aria-hidden="true" />
      <div className={styles.bgGlow} aria-hidden="true" />

      {/* 3D floating shapes */}
      <FloatingShapes />

      <div className={styles.content}>
        <p className={styles.greeting}>Hi, I&apos;m</p>
        <h1 className={styles.name}>Vrushank Raja</h1>
        <p className={styles.tagline}>
          Network &amp; Software Engineer
        </p>
        <p className={styles.sub}>
          MS Telecommunications @ University of Maryland · Building resilient
          systems at the intersection of network automation, cloud infrastructure, and protocol engineering.
        </p>
        <div className={styles.ctas}>
          <a href="#contact" className={styles.btnPrimary}>Get in Touch</a>
          <a href="#projects" className={styles.btnSecondary}>View Projects</a>
        </div>
      </div>

      <div className={styles.scrollHint} aria-hidden="true">
        <div className={styles.scrollMouse}>
          <div className={styles.scrollDot} />
        </div>
      </div>
    </section>
  );
}
