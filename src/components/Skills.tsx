import { FiCode, FiCpu, FiDatabase, FiLayers, FiPenTool } from 'react-icons/fi';

const groups = [
  { icon: <FiCode />, title: 'Programming & Development', items: ['Python', 'JavaScript', 'TypeScript', 'PHP', 'Java', 'Dart', 'C#', 'React', 'Laravel', 'Flutter'] },
  { icon: <FiDatabase />, title: 'Data & Intelligent Systems', items: ['Data Processing', 'SQL', 'Scikit-learn', 'OpenCV', 'Machine Learning', 'Computer Vision'] },
  { icon: <FiCpu />, title: 'IoT & Hardware', items: ['IoT Integration', 'Microcontrollers', 'Sensor Integration', 'System Monitoring', 'Basic Troubleshooting'] },
  { icon: <FiLayers />, title: 'Tools & Workflow', items: ['Git', 'GitHub', 'Unity', 'Linux', 'Microsoft Word', 'Microsoft Excel', 'PowerPoint'] },
  { icon: <FiPenTool />, title: 'Visual Communication', items: ['Canva – Intermediate', 'Presentation Design', 'Visual Documentation'] },
];

export default function Skills() {
  return (
    <section id="skills" className="content-section section-shell skills-section">
      <div className="section-heading">
        <p className="section-index">02 / CAPABILITIES</p>
        <h2>Tools of my <span>trade.</span></h2>
        <p className="section-intro">A practical mix of software development, data, hardware, and visual communication skills.</p>
      </div>
      <div className="skills-grid">
        {groups.map((group) => (
          <article className="skill-card" key={group.title}>
            <div className="skill-card-icon">{group.icon}</div>
            <h3>{group.title}</h3>
            <div className="skill-tags">{group.items.map((item) => <span key={item}>{item}</span>)}</div>
          </article>
        ))}
      </div>
    </section>
  );
}
