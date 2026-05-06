import { ExternalLink, Github } from 'lucide-react';
import ProjectCard from '@/components/ProjectCard';
import styles from './Projects.module.css';
import type { Project } from '@/types';

export default function Projects() {
  const projects: Project[] = [
    {
      id: '1',
      title: 'E-Commerce Platform',
      description: 'A full-featured e-commerce platform with cart, checkout, and payment processing',
      technologies: ['React', 'Node.js', 'PostgreSQL', 'Stripe'],
      imageUrl: '/api/placeholder/600/400',
      liveUrl: 'https://example.com',
      githubUrl: 'https://github.com'
    },
    {
      id: '2',
      title: 'Task Management App',
      description: 'Collaborative task management tool with real-time updates and team features',
      technologies: ['React', 'TypeScript', 'Socket.io', 'MongoDB'],
      imageUrl: '/api/placeholder/600/400',
      liveUrl: 'https://example.com',
      githubUrl: 'https://github.com'
    },
    {
      id: '3',
      title: 'Analytics Dashboard',
      description: 'Real-time analytics dashboard with interactive charts and data visualization',
      technologies: ['Vue.js', 'D3.js', 'Python', 'Redis'],
      imageUrl: '/api/placeholder/600/400',
      liveUrl: 'https://example.com',
      githubUrl: 'https://github.com'
    },
    {
      id: '4',
      title: 'Social Media Platform',
      description: 'Social networking platform with posts, comments, and real-time messaging',
      technologies: ['React', 'GraphQL', 'AWS', 'Docker'],
      imageUrl: '/api/placeholder/600/400',
      githubUrl: 'https://github.com'
    },
    {
      id: '5',
      title: 'Weather Application',
      description: 'Weather forecast app with location-based updates and detailed metrics',
      technologies: ['React Native', 'API Integration', 'Charts'],
      imageUrl: '/api/placeholder/600/400',
      liveUrl: 'https://example.com'
    },
    {
      id: '6',
      title: 'Blog Platform',
      description: 'Modern blogging platform with markdown support and SEO optimization',
      technologies: ['Next.js', 'MDX', 'Tailwind CSS', 'Vercel'],
      imageUrl: '/api/placeholder/600/400',
      liveUrl: 'https://example.com',
      githubUrl: 'https://github.com'
    }
  ];

  const categories = ['All', 'React', 'Node.js', 'Python', 'AWS'];

  return (
    <div className={styles.container}>
      <section className={styles.header}>
        <h1 className={styles.title}>Projects</h1>
        <p className={styles.description}>
          Here are some of the projects I've worked on. Each one represents a unique
          challenge and learning experience.
        </p>
      </section>

      <div className={styles.filters}>
        {categories.map((category) => (
          <button
            key={category}
            className={styles.filterButton}
            onClick={() => console.log(`Filter by ${category}`)}
          >
            {category}
          </button>
        ))}
      </div>

      <div className={styles.projectsGrid}>
        {projects.map((project) => (
          <ProjectCard key={project.id} project={project} />
        ))}
      </div>
    </div>
  );
}