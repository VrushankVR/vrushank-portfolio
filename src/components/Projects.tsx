'use client';

import styles from './Projects.module.css';
import { useTilt3D } from '@/hooks/useTilt3D';

const projects = [
  {
    name: 'LLDP-Based Network Topology Visualization',
    tech: ['Python', 'NETCONF', 'Juniper PyEZ'],
    descriptions: [
      'Built a network automation tool using NETCONF to collect LLDP neighbor data across multiple Juniper devices and construct real-time topology maps.',
      'Parsed XML RPC responses and generated network graphs using Graphviz to visualize device interconnections and link relationships.',
      'Enabled automated topology discovery and cut manual network mapping time by 30%.',
      'Designed the system to assist in troubleshooting by identifying device relationships and network structure without manual CLI inspection.',
    ],
  },
  {
    name: 'Cloud NoSQL Database Benchmarking',
    tech: ['AWS', 'DynamoDB', 'MongoDB Atlas', 'Keyspaces'],
    descriptions: [
      'Implemented a benchmarking framework to compare performance of DynamoDB, MongoDB Atlas, and Amazon Keyspaces under varying workloads.',
      'Developed Python-based CRUD operations on EC2 to evaluate latency and scalability across distributed database systems.',
      'Found DynamoDB performed best for high-throughput key-value workloads, while MongoDB provided flexibility for document-based queries.',
    ],
  },
  {
    name: 'Wireless Cellular System Simulation',
    tech: ['Python'],
    descriptions: [
      'Simulated multi-cell wireless networks incorporating path loss, shadowing, and Rayleigh fading for realistic channel modeling.',
      'Modeled user traffic and evaluated Grade of Service (GoS), call blocking, and call dropping probabilities under varying load conditions.',
      'Determined that doubling transmission power decreased call dropping probability by 40% at cell edge.',
      'Observed call blocking probability exceeding 2% under high traffic conditions, indicating system capacity limitations.',
    ],
  },
];

export default function Projects() {
  const { handleMouseMove, handleMouseLeave } = useTilt3D(10);

  return (
    <section id="projects" className="section">
      <div className="reveal">
        <p className="section-label">Projects</p>
        <h2 className="section-title">Featured Work</h2>
        <p className="section-subtitle">
          Hands-on projects spanning network automation, cloud benchmarking, and wireless systems.
        </p>
      </div>

      <div className={styles.grid}>
        {projects.map((proj, i) => (
          <div
            key={i}
            className={`${styles.card} glass-card reveal-scale stagger-${i + 1}`}
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
          >
            <div className={styles.glowSpot} />
            <div className={styles.cardTop}>
              <div className={styles.folderIcon}>
                <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z" />
                </svg>
              </div>
            </div>
            <h3 className={styles.name}>{proj.name}</h3>
            <ul className={styles.descList}>
              {proj.descriptions.map((d, j) => (
                <li key={j} className={styles.descItem}>{d}</li>
              ))}
            </ul>
            <div className={styles.tags}>
              {proj.tech.map((t) => (
                <span key={t} className={styles.tag}>{t}</span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
