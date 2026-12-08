import type {FormEvent, ReactNode} from 'react';
import styles from '../css/work.module.css';
import {EMAIL, LINKEDIN, GITHUB} from '../data/profile';

export default function Contact(): ReactNode {
  const submit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const body = [
      `About: ${f.get('topic')}`,
      `From: ${f.get('name')} (${f.get('email')})`,
      `Company: ${f.get('company') || 'Not given'}`,
      '',
      String(f.get('message') ?? ''),
    ].join('\n');
    window.location.href = `mailto:${EMAIL}?subject=${encodeURIComponent(String(f.get('topic')))}&body=${encodeURIComponent(body)}`;
  };
  return (
    <section id="contact" className={styles.contact} aria-labelledby="contact-h">
      <div>
        <h2 id="contact-h">Email me</h2>
        <p>Tell me about the role or the project. I reply within two working days.</p>
        <a className={styles.email} href={`mailto:${EMAIL}`}>{EMAIL}</a>
        <p style={{marginTop: '1.25rem', display: 'flex', gap: '.75rem', flexWrap: 'wrap'}}>
          <a className={styles.btn} href={LINKEDIN} target="_blank" rel="noopener noreferrer">LinkedIn</a>
          <a className={styles.btn} href={GITHUB} target="_blank" rel="noopener noreferrer">GitHub</a>
        </p>
      </div>
      <form className={styles.form} onSubmit={submit}>
        <div className={styles.formRow}>
          <label>Your name<input name="name" required autoComplete="name" /></label>
          <label>Email<input name="email" type="email" required autoComplete="email" /></label>
        </div>
        <div className={styles.formRow}>
          <label>Company<input name="company" autoComplete="organization" /></label>
          <label>What is it about?
            <select name="topic" defaultValue="A technical writing role">
              <option>A technical writing role</option>
              <option>A developer relations role</option>
              <option>Contract documentation work</option>
              <option>A video or podcast series</option>
              <option>Something else</option>
            </select>
          </label>
        </div>
        <label>Message<textarea name="message" /></label>
        <div><button className={`${styles.btn} ${styles.btnSolid}`} type="submit">Send message</button></div>
        <p className={styles.note}>This opens your email app with the details filled in.</p>
      </form>
    </section>
  );
}
