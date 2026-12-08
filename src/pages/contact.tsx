import {Fragment, type ReactNode} from 'react';
import Layout from '@theme/Layout';
import Link from '@docusaurus/Link';
import styles from '../css/work.module.css';
import Contact from '../components/Contact';

const FACTS: [string, string][] = [
  ['Looking for', 'Technical writing, documentation engineering and developer relations roles'],
  ['Based in', 'Málaga, Spain (Europe/Madrid time).'],
  ['Replies', 'Within two working days'],
  ['Languages', 'English, and Spanish in progress'],
  ['GitHub', 'github.com/franrob-projects'],
];

export default function ContactPage(): ReactNode {
  return (
    <Layout title="Contact" description="Contact Francis Roberts about technical writing and developer relations roles. Email, LinkedIn or a short message.">
      <main className={styles.wrap}>
        <header className={styles.hero}>
          <div className={styles.eyebrow}>Contact</div>
          <h1>Let’s talk.</h1>
          <p className="lead">I’m open to technical writing and developer relations roles. Send a short message, or find me on LinkedIn.</p>
        </header>

        <Contact />

        <div className={styles.sectionHead}><h2>Good to know</h2></div>
        <dl style={{display: 'grid', gridTemplateColumns: 'minmax(120px,200px) 1fr', gap: '.75rem 1.5rem', maxWidth: 760, margin: 0}}>
          {FACTS.map(([k, v]) => (<Fragment key={k}><dt style={{color: 'var(--meta)'}}>{k}</dt><dd style={{margin: 0}}>{v}</dd></Fragment>))}
        </dl>
        <p style={{marginTop: '2rem'}}>See the <Link to="/docs/intro/">writing portfolio</Link> and the <Link to="/video/">videos</Link>, or check the <Link to="/privacy/">privacy note</Link>.</p>
      </main>
    </Layout>
  );
}
