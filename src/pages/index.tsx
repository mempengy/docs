import type {ReactNode} from 'react';
import Link from '@docusaurus/Link';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import Layout from '@theme/Layout';
import Heading from '@theme/Heading';

import styles from './index.module.css';

type DocCardItem = {
  title: string;
  description: string;
  to: string;
  eyebrow: string;
};

const DOC_CARDS: DocCardItem[] = [
  {
    eyebrow: 'Start here',
    title: 'Getting Started',
    description:
      'Set up your local Mempengy Work workspace, connect your model keys, and run your first task.',
    to: '/guides/intro',
  },
  {
    eyebrow: 'Workflows',
    title: 'Work & Code Modes',
    description:
      'Learn how to collaborate on documents, decks, and spreadsheets or work directly inside software projects.',
    to: '/guides/intro',
  },
  {
    eyebrow: 'Reference',
    title: 'Configuration & Deployment',
    description:
      'Customize themes, permissions, sandboxing, and deploy updates automatically to GitHub Pages.',
    to: '/guides/intro',
  },
];

function PengyMark() {
  return (
    <svg
      className={styles.heroMark}
      width="56"
      height="56"
      viewBox="0 0 32 32"
      fill="none"
      aria-hidden="true">
      <path
        d="M9.5 26.2C6.5 23.2 6.8 16.2 9.8 11.6C11.8 8.4 14.2 5.6 17.8 5.6C21 5.6 22.8 7.6 22.8 10.2C22.8 12 22 13 23.2 15.2C25.2 18.8 25.2 23.2 22.4 26.2"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M13.5 14.5C11.2 17.2 11.6 21.2 14.8 23"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="round"
      />
      <path
        d="M8.8 26.2H23.2"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="round"
      />
      <path d="M22.5 8.8L27.4 10.2L22.5 11.7Z" fill="var(--mw-primary)" />
      <circle cx="19.2" cy="9.3" r="1.25" fill="currentColor" />
    </svg>
  );
}

function HomepageHeader() {
  const {siteConfig} = useDocusaurusContext();
  return (
    <header className={styles.hero}>
      <div className="container">
        <div className={styles.heroInner}>
          <PengyMark />
          <Heading as="h1" className={styles.heroTitle}>
            {siteConfig.title}
          </Heading>
          <p className={styles.heroSubtitle}>{siteConfig.tagline}</p>
          <div className={styles.actions}>
            <Link className="button button--primary button--lg" to="/guides/intro">
              Read the docs
            </Link>
            <Link
              className="button button--secondary button--lg"
              href="https://work.mempengy.com">
              Open Mempengy Work
            </Link>
          </div>
        </div>
      </div>
    </header>
  );
}

export default function Home(): ReactNode {
  const {siteConfig} = useDocusaurusContext();
  return (
    <Layout
      title={siteConfig.title}
      description="Official documentation for Mempengy Work.">
      <HomepageHeader />
      <main className={styles.main}>
        <section className="container">
          <div className={styles.cardGrid}>
            {DOC_CARDS.map((card) => (
              <Link key={card.title} to={card.to} className={styles.docCard}>
                <span className={styles.cardEyebrow}>{card.eyebrow}</span>
                <h2 className={styles.cardTitle}>{card.title}</h2>
                <p className={styles.cardDescription}>{card.description}</p>
              </Link>
            ))}
          </div>
        </section>
      </main>
    </Layout>
  );
}
