import styles from './Footer.module.css';

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <hr className="gradient-divider" />
      <div className={styles.inner}>
        <p className={styles.copy}>
          &copy; {new Date().getFullYear()} Vrushank Raja. Built with Next.js
        </p>
        <div className={styles.links}>
          <a href="mailto:vrushank@umd.edu" className={styles.link}>Email</a>
          <a
            href="https://linkedin.com/in/vrushankr"
            target="_blank"
            rel="noopener noreferrer"
            className={styles.link}
          >
            LinkedIn
          </a>
        </div>
      </div>
    </footer>
  );
}
