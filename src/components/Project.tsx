import { useState } from 'react';
import { FiArrowUpRight, FiCode, FiCpu, FiDatabase, FiMonitor, FiSmartphone } from 'react-icons/fi';

type Category = 'All' | 'Software' | 'AI & Data' | 'IoT & Hardware' | 'Game Development';
const projects = [
  { title: 'Guitar Chord Recognition System', category: 'AI & Data' as Category, year: '2026 — In progress', description: 'An academic research project to recognize six open guitar chord classes from hand landmarks using MediaPipe and a Support Vector Machine (SVM).', stack: ['Python', 'MediaPipe', 'OpenCV', 'SVM'], icon: <FiDatabase />, status: 'IN PROGRESS' },
  { title: 'RC Tank Controller', category: 'IoT & Hardware' as Category, year: 'Academic project', description: 'An IoT-based RC tank controlled through a Flutter mobile application, using MQTT communication for remote commands.', stack: ['Flutter', 'Dart', 'MQTT', 'IoT'], icon: <FiCpu /> },
  { title: 'IoT Fire-Extinguishing Robot', category: 'IoT & Hardware' as Category, year: 'Academic project', description: 'A prototype robot integrating a flame sensor and hardware actuation to demonstrate an automated fire-response concept.', stack: ['IoT', 'Microcontroller', 'Flame Sensor'], icon: <FiCpu /> },
  { title: 'Facial Emotion Recognition', category: 'AI & Data' as Category, year: 'Academic project', description: 'A computer vision pipeline using Histogram of Oriented Gradients (HOG) and K-Nearest Neighbors (KNN) for facial emotion classification.', stack: ['Python', 'OpenCV', 'HOG', 'KNN'], icon: <FiDatabase /> },
  { title: 'Smart Parking System', category: 'Software' as Category, year: 'Academic project', description: 'A web-based parking management concept with database design, parking-slot tracking, and user management features.', stack: ['Laravel', 'PHP', 'MySQL'], icon: <FiMonitor /> },
  { title: 'Riqommerce Music Store', category: 'Software' as Category, year: 'Academic project', description: 'A music-store e-commerce application concept focused on product catalog and transaction management.', stack: ['Flutter', 'Firebase', 'API'], icon: <FiSmartphone /> },
  { title: 'Campus of Legends', category: 'Game Development' as Category, year: 'Academic project', description: 'A medieval campus real-time strategy game featuring fantasy units and strategic gameplay mechanics.', stack: ['Unity', 'C#'], icon: <FiCode /> },
  { title: 'Campus Apocalypse', category: 'Game Development' as Category, year: 'Academic project', description: 'A 2D survival run-and-gun game prototype developed as a Unity project.', stack: ['Unity', 'C#'], icon: <FiCode /> },
  { title: 'sijamon.id Landing Page', category: 'Software' as Category, year: 'Web project', description: 'A responsive landing page designed to present a business brand and its products online.', stack: ['Web Design', 'HTML', 'CSS'], icon: <FiMonitor /> },
];
const filters: Category[] = ['All', 'Software', 'AI & Data', 'IoT & Hardware', 'Game Development'];

export default function Projects() {
  const [filter, setFilter] = useState<Category>('All');
  const visible = projects.filter((project) => filter === 'All' || project.category === filter);
  return (
    <section id="projects" className="content-section section-shell projects-section">
      <div className="section-heading">
        <p className="section-index">03 / SELECTED WORK</p>
        <h2>Things I’ve <span>worked on.</span></h2>
        <p className="section-intro">A selection of academic and personal projects across software, intelligent systems, and hardware.</p>
      </div>
      <div className="project-filters" role="group" aria-label="Filter projects">
        {filters.map((item) => <button key={item} className={filter === item ? 'active' : ''} onClick={() => setFilter(item)}>{item}</button>)}
      </div>
      <div className="projects-grid">
        {visible.map((project, index) => (
          <article className="project-card" key={project.title}>
            <div className={`project-art art-${index % 4}`}>
              <div className="project-art-icon">{project.icon}</div>
              <span>{String(index + 1).padStart(2, '0')}</span>
              {project.status && <label>{project.status}</label>}
            </div>
            <div className="project-body">
              <div className="project-meta"><span>{project.category}</span><span>{project.year}</span></div>
              <h3>{project.title}</h3>
              <p>{project.description}</p>
              <div className="project-stack">{project.stack.map((tech) => <span key={tech}>{tech}</span>)}</div>
              <a className="project-link" href="https://github.com/AlexCrosz" target="_blank" rel="noreferrer">Explore on GitHub <FiArrowUpRight /></a>
            </div>
          </article>
        ))}
      </div>
      <div className="github-callout">
        <div><span>MORE CODE & EXPERIMENTS</span><h3>Explore my GitHub profile.</h3></div>
        <a className="button button-primary" href="https://github.com/AlexCrosz" target="_blank" rel="noreferrer">Visit GitHub <FiArrowUpRight /></a>
      </div>
      <p className="project-note">Project descriptions summarize the work and prototypes. Open the GitHub profile for available source code; repository-specific links can be added as each project repository is confirmed.</p>
    </section>
  );
}
