import styles from "./page.module.css";

export default function Home() {
  return (
    <div className={styles.page}>
      <div className={styles.glow} />
      <main className={styles.main}>
        <p className={styles.eyebrow}>CRITS Newsletter</p>
        <section className={styles.hero}>
          <h1>Turn a blank repository into a shipping newsletter system.</h1>
          <p className={styles.summary}>
            This baseline favors fast delivery: a public site, a runtime health
            check, and a documented path to subscriber capture, editorial
            workflow, and scheduled sends.
          </p>
        </section>
        <section className={styles.grid}>
          <article className={styles.card}>
            <h2>Now</h2>
            <p>Landing page, deployment path, and health verification.</p>
          </article>
          <article className={styles.card}>
            <h2>Next</h2>
            <p>Subscriber capture, issue drafting, and release flow.</p>
          </article>
          <article className={styles.card}>
            <h2>Constraint</h2>
            <p>Keep the first slice single-service and easy to verify.</p>
          </article>
        </section>
        <section className={styles.links}>
          <a className={styles.primary} href="/api/health">
            Check health endpoint
          </a>
          <a
            className={styles.secondary}
            href="https://github.com/chrisheo/CRITS_Newsletter"
            target="_blank"
            rel="noreferrer"
          >
            View repository
          </a>
        </section>
      </main>
    </div>
  );
}
