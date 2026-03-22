import styles from './Certifications.module.css';

const JuniperLogo = () => (
  <div className={styles.logoWordmark}>
    <span className={styles.logoText}>Juniper</span>
    <span className={styles.logoTextBold}>Networks</span>
  </div>
);

const certifications = [
  {
    name: 'Juniper Networks Certified Associate – Junos (JNCIA-Junos)',
    issuer: 'Juniper Networks',
    logo: <JuniperLogo />,
  },
  {
    name: 'Juniper Networks Certified Associate – DevOps (JNCIA-DevOps)',
    issuer: 'Juniper Networks',
    logo: <JuniperLogo />,
  },
];

export default function Certifications() {
  return (
    <section id="certifications" className="section">
      <div className="reveal">
        <p className="section-label">Certifications</p>
        <h2 className="section-title">Credentials</h2>
      </div>

      <div className={styles.grid}>
        {certifications.map((cert, i) => (
          <div key={i} className={`${styles.card} glass-card reveal stagger-${i + 1}`}>
            <div className={styles.icon}>{cert.logo}</div>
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
