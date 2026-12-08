import type {ReactNode} from 'react';
import Layout from '@theme/Layout';
import Link from '@docusaurus/Link';
import styles from '../css/work.module.css';
import YouTube from '../components/YouTube';
import ContactCta from '../components/ContactCta';
import {ExternalIcon} from '../components/ProjectCard';
import {EPISODES, SERIES, watchUrl} from '../data/videos';

const fmt = (d: string) => new Date(d).toLocaleDateString('en-GB', {day: 'numeric', month: 'long', year: 'numeric'});
const GUESTS = [...new Set(EPISODES.map(e => e.guest))];

export default function Video(): ReactNode {
  const [latest, ...rest] = EPISODES;
  return (
    <Layout title="Video" description={`${SERIES.title}: ${EPISODES.length} video interviews on AI and HPC infrastructure, hosted and produced by Francis Roberts.`}>
      <main className={styles.wrap}>
        <header className={styles.hero}>
          <div className={styles.eyebrow}>Video · Developer relations</div>
          <h1>Technical interviews, on camera.</h1>
          <p className="lead">I host and produce {SERIES.title}, a video series on energy and power in AI and HPC data centres. {EPISODES.length} episodes so far.</p>
        </header>

        <dl className={styles.facts}>
          <div><dt>Series</dt><dd>{SERIES.title}</dd></div>
          <div><dt>Episodes</dt><dd>{EPISODES.length}, since {fmt(EPISODES[EPISODES.length - 1].published)}</dd></div>
          <div><dt>My role</dt><dd>Host and producer: research, questions, interview</dd></div>
          <div><dt>Guests</dt><dd>{GUESTS.join(', ')}</dd></div>
        </dl>

        <div style={{maxWidth: 720, marginTop: '2rem'}}>
          <p>{SERIES.about}</p>
          <p>I make the series in my own time, alongside my work as a technical writer.</p>
        </div>

        <div className={styles.sectionHead}><h2>Latest episode</h2></div>
        <div className={styles.epGrid}>
          <YouTube id={latest.videoId} title={`${SERIES.title} Ep. ${latest.number}: ${latest.title}`} />
          <div>
            <div className={styles.epHead}><span>Episode {latest.number}</span><span>·</span><span>{fmt(latest.published)}</span></div>
            <h2 style={{margin: '0 0 .5rem'}}>{latest.title}</h2>
            <p style={{margin: '0 0 .5rem'}}><strong>{latest.guest}</strong>, {latest.role}</p>
            <p>{latest.summary}</p>
            <ul className={styles.topics}>{latest.topics.map(t => <li key={t}>{t}</li>)}</ul>
            <p style={{marginTop: '1.25rem'}}>
              <a className={`${styles.btn} ${styles.btnSolid}`} href={watchUrl(latest.videoId)} target="_blank" rel="noopener noreferrer">Watch on YouTube <ExternalIcon /></a>
            </p>
          </div>
        </div>

        <div className={styles.sectionHead}>
          <h2>All episodes</h2>
          <a className={styles.textLink} href={SERIES.channel} target="_blank" rel="noopener noreferrer">EAR on YouTube →</a>
        </div>
        <div className={styles.grid2}>
          {rest.map(e => (
            <article key={e.number}>
              <YouTube id={e.videoId} title={`${SERIES.title} Ep. ${e.number}: ${e.title}`} />
              <div className={styles.epHead} style={{marginTop: '1rem'}}><span>Episode {e.number}</span><span>·</span><span>{fmt(e.published)}</span></div>
              <h3 style={{margin: '.25rem 0'}}>{e.title}</h3>
              <p style={{margin: '0 0 .5rem'}}><strong>{e.guest}</strong>, {e.role}</p>
              <p style={{margin: 0}}>{e.summary}</p>
            </article>
          ))}
        </div>

        <div className={styles.sectionHead}><h2>Docs Engineering series</h2></div>
        <div className={styles.epGrid}>
          <img src="/img/podcast/docs-engineering-podcast.jpg" alt="Docs Engineering podcast episode" style={{width: '100%', borderRadius: 16, border: '1px solid var(--line)', display: 'block'}} />
          <div>
            <p style={{marginTop: 0}}>A conversation series on what docs engineering looks like day to day: migrating legacy platforms onto React and MDX, building the pipelines that test code samples, and the judgment calls behind what to document and what to cut. Recorded with practitioners working on developer docs, including the team at <a href="https://koinju.io/" target="_blank" rel="noopener noreferrer">Koinju</a>, an institutional crypto data platform.</p>
            <p><a className={styles.btn} href="https://www.linkedin.com/feed/update/urn:li:activity:7404514545265852416/" target="_blank" rel="noopener noreferrer">Watch on LinkedIn <ExternalIcon /></a></p>
          </div>
        </div>

        <div className={styles.sectionHead}><h2>About {SERIES.title}</h2></div>
        <p style={{maxWidth: 720}}>The series is made for <a href={SERIES.site} target="_blank" rel="noopener noreferrer">Energy Aware Runtime</a>. I handle the research, the script and the interview, and work with the EAR team on what goes out. See also my <Link to="/docs/intro/">writing portfolio</Link> and <Link to="/projects/">open-source work</Link>.</p>

        <ContactCta />
      </main>
    </Layout>
  );
}
