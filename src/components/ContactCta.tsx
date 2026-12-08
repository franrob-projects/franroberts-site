import type {ReactNode} from 'react';
import Link from '@docusaurus/Link';
import styles from '../css/work.module.css';
import {LINKEDIN} from '../data/profile';

export default function ContactCta(): ReactNode {
  return (
    <section className={styles.cta} aria-labelledby="cta-h">
      <div>
        <h2 id="cta-h">Hiring for docs or developer relations?</h2>
        <p>I’m open to technical writing and DevRel roles. I reply within two working days.</p>
      </div>
      <div className={styles.actions} style={{marginTop: 0}}>
        <Link className={`${styles.btn} ${styles.btnSolid}`} to="/contact/">Get in touch</Link>
        <a className={styles.btn} href={LINKEDIN} target="_blank" rel="noopener noreferrer">LinkedIn</a>
      </div>
    </section>
  );
}
