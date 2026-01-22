import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import Layout from '@theme/Layout';
import Link from '@docusaurus/Link';
// import Heading from '@theme/Heading';
import styles from './index.module.css';

export default function Home() {
  const { siteConfig } = useDocusaurusContext();
  return (
    <Layout
      title={`${siteConfig.title}`}
      description="A React Native Turbo Module for the Bitcoin RGB Protocol"
    >
      <main className={styles.hero}>
        <div className={styles.heroContent}>
          <img
            src="./img/logo.png"
            alt="React-Native-RGB Logo"
            className={styles.heroLogo}
          />
          {/* <Heading as="h1" className={styles.heroTitle}>
            {siteConfig.title}
          </Heading> */}
          <p className={styles.heroSubtitle}>{siteConfig.tagline}</p>
          <div className={styles.heroButtons}>
            <Link className="button button--primary button--lg" to="/intro">
              Get Started
            </Link>
            <Link
              className="button button--secondary button--lg"
              to="/getting-started"
            >
              Quick Start
            </Link>
          </div>
        </div>
      </main>
    </Layout>
  );
}
