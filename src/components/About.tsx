import { FiBookOpen, FiMapPin, FiTarget } from 'react-icons/fi';

export default function About() {
  return (
    <section id="about" className="content-section section-shell">
      <div className="section-heading">
        <p className="section-index">01 / ABOUT</p>
        <h2>A little <span>about me.</span></h2>
      </div>
      <div className="about-layout">
        <div className="about-copy">
          <p className="lead-copy">
            I’m a final-year Informatics student at Institut Teknologi Nasional (ITENAS), Bandung,
            interested in the intersection of software, data, and technology.
          </p>
          <p>
            Through academic and personal projects, I have explored web and mobile application
            development, computer vision, machine learning, IoT, and microcontroller-based systems.
            I enjoy understanding how systems work, solving problems, and documenting the process
            from an initial idea to a working prototype.
          </p>
          <p>
            I’m currently developing a guitar chord recognition system using MediaPipe and Support
            Vector Machine (SVM) as my final-year research project.
          </p>
        </div>
        <div className="about-facts">
          <article className="fact-card"><FiBookOpen /><div><span>EDUCATION</span><strong>Bachelor of Informatics</strong><small>ITENAS Bandung · 2022–2027 (Expected)</small></div></article>
          <article className="fact-card"><FiTarget /><div><span>ACADEMIC GPA</span><strong>3.55 / 4.00</strong><small>Current cumulative GPA</small></div></article>
          <article className="fact-card"><FiMapPin /><div><span>BASED IN</span><strong>West Java, Indonesia</strong><small>Open to learning and collaboration</small></div></article>
        </div>
      </div>
    </section>
  );
}
