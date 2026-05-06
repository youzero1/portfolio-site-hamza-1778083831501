import { ArrowRight, Download } from 'lucide-react';
import { Link } from 'react-router-dom';
import styles from './Home.module.css';

export default function Home() {
  return (
    <div className={styles.container}>
      <section className={styles.hero}>
        <div className={styles.heroContent}>
          <span className={styles.greeting}>Hello, I'm</span>
          <h1 className={styles.title}>John Doe</h1>
          <h2 className={styles.subtitle}>Full Stack Developer</h2>
          <p className={styles.description}>
            I build exceptional digital experiences with modern web technologies.
            Passionate about creating clean, efficient, and user-friendly applications.
          </p>
          <div className={styles.actions}>
            <Link to="/projects" className={styles.primaryButton}>
              View My Work <ArrowRight size={20} />
            </Link>
            <a href="/resume.pdf" className={styles.secondaryButton} download>
              Download CV <Download size={20} />
            </a>
          </div>
        </div>
        <div className={styles.heroImage}>
          <div className={styles.imagePlaceholder}>
            <div className={styles.gradient}></div>
          </div>
        </div>
      </section>

      <section className={styles.skills}>
        <h3 className={styles.sectionTitle}>Tech Stack</h3>
        <div className={styles.skillsGrid}>
          {[
            'React', 'TypeScript', 'Node.js', 'Python',
            'PostgreSQL', 'MongoDB', 'Docker', 'AWS'
          ].map((skill) => (
            <div key={skill} className={styles.skillCard}>
              <span className={styles.skillName}>{skill}</span>
            </div>
          ))}
        </div>
      </section>

      <section className={styles.cta}>
        <h3 className={styles.ctaTitle}>Let's Work Together</h3>
        <p className={styles.ctaDescription}>
          I'm always interested in new opportunities and exciting projects.
        </p>
        <Link to="/contact" className={styles.ctaButton}>
          Get In Touch
        </Link>
      </section>
    </div>
  );
}