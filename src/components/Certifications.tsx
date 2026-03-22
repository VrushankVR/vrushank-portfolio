import styles from './Certifications.module.css';

const certifications = [
  {
    name: 'Juniper Networks Certified Associate – Junos (JNCIA-Junos)',
    issuer: 'Juniper Networks',
    icon: '🏅',
  },
  {
    name: 'Juniper Networks Certified Associate – DevOps (JNCIA-DevOps)',
    issuer: 'Juniper Networks',
    icon: '🏅',
  },
];

export default function Certifications() {
  return (
    <section id="certifications" className="section">
      <div className="reveal">
        <p className="section-label">Certifications</p>
        <h2 className="section-title">Credentials</h2>
        <p className="section-subtitle">
          Industry-recognized certifications validating networking and DevOps expertise.
        </p>
      </div>

      <div className={styles.grid}>
        {certifications.map((cert, i) => (
          <div key={i} className={`${styles.card} glass-card reveal stagger-${i + 1}`}>
            <span className={styles.icon}>{cert.icon}</span>
            <div>
              <h3 className={styles.name}>{cert.name}</h3>
              <p className={styles.issuer}>{cert.issuer}</p>
            </div>
            <div className={styles.shimmer} />
          </div>
        ))}
      </div>
    </section>
  );
}
