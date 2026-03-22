'use client';

import styles from './Skills.module.css';
import { useTilt3D } from '@/hooks/useTilt3D';

const skillCategories = [
  {
    title: 'Networking',
    icon: '🌐',
    skills: ['TCP/IP', 'IPv4/IPv6', 'OSPF', 'BGP', 'NETCONF', 'YANG', 'SDN', 'Network Automation'],
  },
  {
    title: 'Tools & Platforms',
    icon: '🛠️',
    skills: ['Juniper PyEZ', 'Wireshark', 'Graphviz', 'Linux', 'IBM DOORS', 'Cantata'],
  },
  {
    title: 'Cloud & Databases',
    icon: '☁️',
    skills: ['AWS', 'DynamoDB', 'MongoDB Atlas', 'Amazon Keyspaces'],
  },
  {
    title: 'Languages',
    icon: '💻',
    skills: ['Python', 'C', 'Embedded C', 'C++', 'Java'],
  },
];

export default function Skills() {
  const { handleMouseMove, handleMouseLeave } = useTilt3D(8);

  return (
    <section id="skills" className="section">
      <div className="reveal">
        <p className="section-label">Skills</p>
        <h2 className="section-title">Technical Expertise</h2>
        <p className="section-subtitle">
          A diverse toolkit spanning networking protocols, cloud infrastructure, and systems programming.
        </p>
      </div>

      <div className={styles.grid}>
        {skillCategories.map((cat, i) => (
          <div
            key={cat.title}
            className={`${styles.card} glass-card reveal stagger-${i + 1}`}
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
          >
            <div className={styles.glowSpot} />
            <span className={styles.icon}>{cat.icon}</span>
            <h3 className={styles.title}>{cat.title}</h3>
            <div className={styles.tags}>
              {cat.skills.map((skill) => (
                <span key={skill} className={styles.tag}>{skill}</span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
