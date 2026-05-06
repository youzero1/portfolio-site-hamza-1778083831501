import { Calendar, MapPin, Award } from 'lucide-react';
import styles from './About.module.css';
import type { Experience } from '@/types';

export default function About() {
  const experiences: Experience[] = [
    {
      id: '1',
      title: 'Senior Full Stack Developer',
      company: 'Tech Solutions Inc.',
      period: '2021 - Present',
      description: 'Leading development of enterprise web applications',
      responsibilities: [
        'Architecting scalable microservices',
        'Mentoring junior developers',
        'Implementing CI/CD pipelines'
      ]
    },
    {
      id: '2',
      title: 'Full Stack Developer',
      company: 'Digital Agency',
      period: '2019 - 2021',
      description: 'Building custom web solutions for clients',
      responsibilities: [
        'Developing React applications',
        'Building RESTful APIs',
        'Database design and optimization'
      ]
    },
    {
      id: '3',
      title: 'Junior Developer',
      company: 'StartUp Hub',
      period: '2018 - 2019',
      description: 'Contributing to various web projects',
      responsibilities: [
        'Frontend development with React',
        'Bug fixing and testing',
        'Collaborating with design team'
      ]
    }
  ];

  return (
    <div className={styles.container}>
      <section className={styles.intro}>
        <h1 className={styles.title}>About Me</h1>
        <p className={styles.lead}>
          I'm a passionate full stack developer with over 5 years of experience
          building web applications that solve real-world problems.
        </p>
      </section>

      <section className={styles.bio}>
        <div className={styles.bioContent}>
          <h2 className={styles.sectionTitle}>My Journey</h2>
          <p className={styles.paragraph}>
            My journey into web development began with a curiosity about how websites work.
            What started as a hobby quickly turned into a passion, and eventually, a career.
            I've had the privilege of working with amazing teams, building products that
            impact thousands of users daily.
          </p>
          <p className={styles.paragraph}>
            I specialize in React, Node.js, and cloud technologies, but I'm always eager
            to learn new tools and technologies. When I'm not coding, you can find me
            contributing to open source projects or writing technical blog posts.
          </p>
          <div className={styles.stats}>
            <div className={styles.stat}>
              <span className={styles.statNumber}>5+</span>
              <span className={styles.statLabel}>Years Experience</span>
            </div>
            <div className={styles.stat}>
              <span className={styles.statNumber}>50+</span>
              <span className={styles.statLabel}>Projects Completed</span>
            </div>
            <div className={styles.stat}>
              <span className={styles.statNumber}>20+</span>
              <span className={styles.statLabel}>Happy Clients</span>
            </div>
          </div>
        </div>
      </section>

      <section className={styles.experience}>
        <h2 className={styles.sectionTitle}>Experience</h2>
        <div className={styles.timeline}>
          {experiences.map((exp) => (
            <div key={exp.id} className={styles.timelineItem}>
              <div className={styles.timelineMarker}></div>
              <div className={styles.timelineContent}>
                <h3 className={styles.jobTitle}>{exp.title}</h3>
                <div className={styles.jobMeta}>
                  <span className={styles.company}>{exp.company}</span>
                  <span className={styles.period}>
                    <Calendar size={16} /> {exp.period}
                  </span>
                </div>
                <p className={styles.jobDescription}>{exp.description}</p>
                <ul className={styles.responsibilities}>
                  {exp.responsibilities.map((resp, index) => (
                    <li key={index}>{resp}</li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className={styles.education}>
        <h2 className={styles.sectionTitle}>Education & Certifications</h2>
        <div className={styles.educationGrid}>
          <div className={styles.educationCard}>
            <Award className={styles.educationIcon} />
            <h3 className={styles.educationTitle}>B.S. Computer Science</h3>
            <p className={styles.educationInstitution}>University of Technology</p>
            <p className={styles.educationYear}>2014 - 2018</p>
          </div>
          <div className={styles.educationCard}>
            <Award className={styles.educationIcon} />
            <h3 className={styles.educationTitle}>AWS Certified Developer</h3>
            <p className={styles.educationInstitution}>Amazon Web Services</p>
            <p className={styles.educationYear}>2020</p>
          </div>
        </div>
      </section>
    </div>
  );
}