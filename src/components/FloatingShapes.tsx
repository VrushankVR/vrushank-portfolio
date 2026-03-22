'use client';

import styles from './FloatingShapes.module.css';

export default function FloatingShapes() {
  return (
    <div className={styles.container} aria-hidden="true">
      {/* Wireframe cube */}
      <div className={`${styles.shape} ${styles.cube}`}>
        <div className={styles.cubeInner}>
          <div className={`${styles.face} ${styles.front}`} />
          <div className={`${styles.face} ${styles.back}`} />
          <div className={`${styles.face} ${styles.left}`} />
          <div className={`${styles.face} ${styles.right}`} />
          <div className={`${styles.face} ${styles.top}`} />
          <div className={`${styles.face} ${styles.bottom}`} />
        </div>
      </div>

      {/* Wireframe octahedron (diamond) */}
      <div className={`${styles.shape} ${styles.diamond}`}>
        <div className={styles.diamondInner}>
          <div className={`${styles.tri} ${styles.tri1}`} />
          <div className={`${styles.tri} ${styles.tri2}`} />
          <div className={`${styles.tri} ${styles.tri3}`} />
          <div className={`${styles.tri} ${styles.tri4}`} />
        </div>
      </div>

      {/* Rotating ring */}
      <div className={`${styles.shape} ${styles.ring}`}>
        <div className={styles.ringInner} />
      </div>

      {/* Small floating dots */}
      <div className={`${styles.dot} ${styles.dot1}`} />
      <div className={`${styles.dot} ${styles.dot2}`} />
      <div className={`${styles.dot} ${styles.dot3}`} />
      <div className={`${styles.dot} ${styles.dot4}`} />
      <div className={`${styles.dot} ${styles.dot5}`} />
    </div>
  );
}
