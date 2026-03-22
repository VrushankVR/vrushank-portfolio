import styles from './About.module.css';

const education = [
  {
    university: 'University of Maryland, College Park',
    degree: 'M.S. Telecommunications Engineering',
    period: 'Aug 2024 – May 2026 (Expected)',
    coursework: 'Networks & Protocols, Cloud Computing, Network Automation, Cellular Communication Networks',
  },
  {
    university: 'Reva University',
    degree: 'B.Tech Electronics & Communication Engineering',
    period: 'Aug 2019 – Oct 2023',
    coursework: 'Data Structures (C++), Computer Networks, Embedded Systems, Digital Communication',
  },
];

export default function About() {
  return (
    <section id="about" className="section">
      <div className="reveal">
        <p className="section-label">Education</p>
        <h2 className="section-title">Academic Background</h2>
        <p className="section-subtitle">
          Strong foundation in telecommunications, networking, and embedded systems.
        </p>
      </div>

      <div className={styles.timeline}>
        {education.map((edu, i) => (
          <div key={i} className={`${styles.card} glass-card reveal stagger-${i + 1}`}>
            <div className={styles.dot} />
            <span className={styles.period}>{edu.period}</span>
            <h3 className={styles.degree}>{edu.degree}</h3>
            <p className={styles.university}>{edu.university}</p>
            <div className={styles.coursework}>
              <span className={styles.courseworkLabel}>Relevant Coursework:</span>
              <p>{edu.coursework}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
