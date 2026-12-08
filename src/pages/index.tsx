import type {ReactNode} from 'react';
import Link from '@docusaurus/Link';
import Layout from '@theme/Layout';
import useBrokenLinks from '@docusaurus/useBrokenLinks';
import styles from '../css/work.module.css';
import home from '../css/home.module.css';
import land from '../css/landing.module.css';
import ContactCta from '../components/ContactCta';
import Reveal from '../components/Reveal';
import YouTube from '../components/YouTube';
import ProjectCard from '../components/ProjectCard';
import {EPISODES, SERIES} from '../data/videos';
import {ROLES} from '../data/profile';
import {CASE_STUDIES} from '../data/work';

const EMPLOYERS = ['Ably', 'Couchbase', 'CDW', 'Atlas Copco'];
const TICKS = ['Open to technical writing and DevRel roles', 'Málaga, Spain · remote', 'English, and Spanish in progress'];

const PILLARS = [
  {
    to: '/docs/intro/',
    h: 'Technical writing',
    p: 'API reference, SDK guides, tutorials and troubleshooting for developer platforms, structured with Diátaxis and shipped as docs-as-code.',
    m: 'The day job · 8+ years',
  },
  {
    to: '/video/',
    h: 'Developer relations',
    p: 'A video interview series I host and produce, docs pull requests to open-source projects, and a technical blog.',
    m: 'In my own time',
  },
  {
    to: '/work/',
    h: 'Web design',
    p: 'I design and build websites and small CRMs for fun, from Figma to a deployed site. It keeps my front-end skills current.',
    m: 'A hobby',
  },
];

const STATS = [
  ['8+ years', 'Writing developer documentation'],
  ['6 products', 'Documented and restructured at Ably'],
  [`${EPISODES.length} episodes`, 'Video interviews hosted and produced'],
  ['8 languages', 'SDK guides written and tested'],
];

const SAMPLES = [
  {to: '/docs/ably/sse-documentation/', h: 'Server-sent events', p: 'Protocol guide for realtime streaming over SSE, with connection, event handling and error recovery.', m: 'Ably · protocol docs'},
  {to: '/docs/ably/webhooks-security/', h: 'Webhooks security', p: 'HMAC authentication and signature verification for webhooks, with worked examples.', m: 'Ably · how-to'},
  {to: '/docs/ably/troubleshooting-guides/', h: 'Troubleshooting guides', p: 'Error code reference and network diagnostics built from recurring support questions.', m: 'Ably · troubleshooting'},
  {to: '/docs/couchbase/cross-platform-apis/', h: 'Cross-platform API docs', p: 'REST API reference and SDK guides across Couchbase Cloud, Mobile and Server.', m: 'Couchbase · API reference'},
  {to: '/docs/couchbase/repository-consolidation/', h: 'Repository consolidation', p: 'Fifteen docs repositories merged into one docs-as-code monorepo with shared contribution rules.', m: 'Couchbase · docs platform'},
  {to: '/docs/ably/content-restructuring/', h: 'Information architecture', p: 'A navigation and content restructure organised around what developers are trying to do.', m: 'Ably · information architecture'},
];

const HOBBY = ['solaz', 'parallel-parts', 'classic-triumph-malaga'].map(s => CASE_STUDIES.find(c => c.slug === s)!);

export default function Home(): ReactNode {
  const links = useBrokenLinks();
  links.collectAnchor('about');
  links.collectAnchor('experience');
  const [latest, ...rest] = EPISODES;
  return (
    <Layout
      title="Technical writer and developer advocate"
      description="Francis Roberts: technical writer with 8+ years of developer documentation at Ably, Couchbase, CDW and Atlas Copco. Developer relations work, including a video interview series, in his own time.">
      <main className={`${styles.wrap} ${home.ind}`}>
        <header className={`${styles.heroSplit} ${home.hero}`}>
          <div>
            <div className={styles.eyebrow}>Technical writing · Developer relations · Málaga</div>
            <h1>Technical writer. <br />Developer advocate.</h1>
            <p className="lead">
              I’m Francis Roberts. I’ve spent eight years writing documentation for API and SDK platforms
              at Ably, Couchbase, CDW and Atlas Copco. In my own time I host a video interview series,
              contribute to open-source docs and build websites as a hobby.
            </p>
            <div className={styles.actions}>
              <Link className={`${land.btn} ${land.solid}`} to="/docs/intro/">Read the writing</Link>
              <Link className={land.btn} to="/video/">Watch the videos</Link>
              <Link className={land.btn} to="/contact/">Get in touch</Link>
            </div>
            <ul className={land.ticks}>{TICKS.map(t => <li key={t}>{t}</li>)}</ul>
          </div>
          <div>
            <YouTube id={latest.videoId} title={`${SERIES.title} Ep. ${latest.number}: ${latest.title}`} />
            <p className={styles.note} style={{marginTop: '.75rem'}}>
              Latest video: {SERIES.title} Ep. {latest.number}, “{latest.title}”, with {latest.guest}.
            </p>
          </div>
        </header>

        <div className={home.strip}>
          <span>Docs for</span>
          <ul>{EMPLOYERS.map((x) => <li key={x}>{x}</li>)}</ul>
        </div>

        <section className={land.section} aria-labelledby="what-h" style={{marginTop: '3.5rem'}}>
          <h2 id="what-h">What I do</h2>
          <p className={land.lead}>Technical writing is my profession. Developer relations and web design are what I do around it.</p>
          <div className={land.proof}>
            {PILLARS.map(x => (
              <Link key={x.to} to={x.to} className={`${land.panel} ${land.proofCard}`}>
                <h3>{x.h}</h3><p>{x.p}</p><span>{x.m}</span>
              </Link>
            ))}
          </div>
          <div className={land.stats}>
            {STATS.map(([n, l]) => <div key={n} className={land.panel}><b>{n}</b><span>{l}</span></div>)}
          </div>
        </section>

        <Reveal>
          <div className={styles.sectionHead}>
            <div>
              <h2>Writing samples</h2>
              <p className={styles.sectionLead}>Documentation I wrote or restructured, with links to the live pages.</p>
            </div>
            <Link to="/docs/intro/" className={styles.textLink}>Full writing portfolio →</Link>
          </div>
          <div className={land.proof} style={{margin: 0}}>
            {SAMPLES.map(x => (
              <Link key={x.to} to={x.to} className={`${land.panel} ${land.proofCard}`}>
                <h3>{x.h}</h3><p>{x.p}</p><span>{x.m}</span>
              </Link>
            ))}
          </div>
        </Reveal>

        <Reveal>
          <div className={styles.sectionHead}>
            <div>
              <h2>Video</h2>
              <p className={styles.sectionLead}>{SERIES.title}: {EPISODES.length} interviews on AI and HPC infrastructure, hosted and produced by me in my own time.</p>
            </div>
            <Link to="/video/" className={styles.textLink}>All {EPISODES.length} episodes →</Link>
          </div>
          <div className={styles.grid3}>
            {rest.slice(0, 3).map(e => (
              <div key={e.number}>
                <YouTube id={e.videoId} title={`${SERIES.title} Ep. ${e.number}: ${e.title}`} />
                <h3 style={{margin: '1rem 0 .25rem', fontSize: '1.05rem'}}>Ep. {e.number}: {e.title}</h3>
                <p style={{margin: 0}}>{e.guest}, {e.role}</p>
              </div>
            ))}
          </div>
        </Reveal>

        <Reveal>
          <section id="experience" className={land.section} aria-labelledby="exp-h">
            <h2 id="exp-h">Experience</h2>
            <p className={land.lead}>Four companies, from industrial machinery to realtime APIs.</p>
            <ol className={land.steps}>
              {ROLES.map(r => (
                <li key={r.company} className={land.panel}>
                  <span>{r.period}</span>
                  <h3>{r.company}</h3>
                  <p><strong>{r.title}.</strong> {r.summary}</p>
                  {r.to && <p style={{marginTop: '.75rem'}}><Link to={r.to} className={styles.textLink}>Samples →</Link></p>}
                </li>
              ))}
            </ol>
          </section>
        </Reveal>

        <Reveal>
          <div className={styles.sectionHead}>
            <div>
              <h2>Open source and blog</h2>
              <p className={styles.sectionLead}>Docs pull requests to projects I use, small tools for docs teams, and technical posts.</p>
            </div>
          </div>
          <div className={land.proof} style={{margin: 0}}>
            <Link to="/projects/#prs" className={`${land.panel} ${land.proofCard}`}>
              <h3>Docs contributions</h3><p>Pull requests to ethereum.org, The Graph, OpenTelemetry, Redpanda and the OWASP Cheat Sheet Series.</p><span>Open source</span>
            </Link>
            <Link to="/projects/#built" className={`${land.panel} ${land.proofCard}`}>
              <h3>Tools I’ve built</h3><p>Doc Link Monitor, a serverless AWS app that checks documentation links every hour, and other projects.</p><span>GitHub</span>
            </Link>
            <Link to="/blog/" className={`${land.panel} ${land.proofCard}`}>
              <h3>Blog</h3><p>Technical explainers and tutorials, mostly on Ethereum and developer tooling, plus notes on writing docs.</p><span>Writing in public</span>
            </Link>
          </div>
        </Reveal>

        <Reveal>
          <div className={styles.sectionHead}>
            <div>
              <h2>Web design, as a hobby</h2>
              <p className={styles.sectionLead}>Sites and CRMs I design and build for fun. Concept brands, not client work.</p>
            </div>
            <Link to="/work/" className={styles.textLink}>All design projects →</Link>
          </div>
          <div className={styles.grid3}>
            {HOBBY.map(c => (
              <ProjectCard key={c.slug} to={`/work/${c.slug}/`} title={c.title} kicker={c.kicker} summary={c.summary} image={c.image} />
            ))}
          </div>
        </Reveal>

        <Reveal>
          <section id="about" className={`${land.panel} ${land.about}`} aria-labelledby="about-h" style={{marginTop: '4.5rem'}}>
            <img src="/img/fran-roberts.jpg" alt="Francis Roberts" width={180} height={180} loading="lazy" />
            <div>
              <h2 id="about-h">About me</h2>
              <p>
                I’m a technical writer based in Málaga. I started in industrial documentation at Atlas Copco, moved
                to cloud and database docs at CDW and Couchbase, and then spent two and a half years on Ably’s
                realtime platform. I use Diátaxis to structure content and test code samples before they ship.
                Outside work I do developer relations: I host EAR: In Conversation, send docs pull requests to
                open-source projects and write a blog. I also have a graphic design degree, and I design and build
                websites as a hobby.
              </p>
              <span className={land.tags}>Ex-Ably · Ex-Couchbase · Atlas Copco · Málaga, Spain</span>
            </div>
          </section>
        </Reveal>

        <ContactCta />
      </main>
    </Layout>
  );
}
