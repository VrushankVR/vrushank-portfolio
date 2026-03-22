import styles from './Experience.module.css';

const experiences = [
  {
    company: 'Bosch Global Software Technologies',
    title: 'Associate Software Engineer',
    location: 'Bangalore, India',
    period: 'Jul 2023 – Aug 2024',
    responsibilities: [
      'Developed embedded software in C/Embedded C for automotive ECU systems, contributing to reliable operation of safety-critical system components.',
      'Designed and implemented system-level modules across multiple components, ensuring correct state handling and error recovery behavior.',
      'Resolved 15+ recurring defects during debugging, validation, and integration testing, improving system stability across repeated test cycles.',
    ],
  },
  {
    company: 'Bosch Global Software Technologies',
    title: 'Project Trainee',
    location: 'Bangalore, India',
    period: 'Sept 2022 – May 2023',
    responsibilities: [
      'Managed system requirements in IBM Rational DOORS, improving traceability across system components.',
      'Automated requirement tracking workflows using VBA, reducing manual documentation effort by 25%.',
    ],
  },
];

export default function Experience() {
  return (
    <section id="experience" className="section">
      <div className="reveal">
        <p className="section-label">Experience</p>
        <h2 className="section-title">Professional Journey</h2>
        <p className="section-subtitle">
          Engineering reliable software for safety-critical automotive systems.
        </p>
      </div>

      <div className={styles.timeline}>
        {experiences.map((exp, i) => (
          <div
            key={i}
            className={`${styles.card} glass-card ${i % 2 === 0 ? 'reveal-left' : 'reveal-right'} stagger-${i + 1}`}
          >
            <div className={styles.header}>
              <div>
                <h3 className={styles.title}>{exp.title}</h3>
                <p className={styles.company}>
                  {exp.company} · {exp.location}
                </p>
              </div>
              <span className={styles.period}>{exp.period}</span>
            </div>
            <ul className={styles.list}>
              {exp.responsibilities.map((r, j) => (
                <li key={j} className={styles.item}>{r}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}
