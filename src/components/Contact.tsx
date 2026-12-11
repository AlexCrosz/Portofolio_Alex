import { FiArrowUpRight, FiGithub, FiLinkedin, FiMail, FiMessageCircle } from 'react-icons/fi';

export default function Contact() {
  return (
    <section id="contact" className="contact-section section-shell">
      <p className="section-index">04 / GET IN TOUCH</p>
      <div className="contact-panel">
        <div>
          <p className="contact-eyebrow">HAVE A PROJECT OR OPPORTUNITY?</p>
          <h2>Let’s make<br /><span>something useful.</span></h2>
          <p className="contact-description">I’m open to opportunities, collaborations, and conversations about technology and software projects.</p>
          <a className="button button-light" href="mailto:alex26gurren@gmail.com">Say Hello <FiArrowUpRight /></a>
        </div>
        <div className="contact-links">
          <a href="mailto:alex26gurren@gmail.com"><FiMail /><span><small>EMAIL</small>alex26gurren@gmail.com</span><FiArrowUpRight /></a>
          <a href="https://github.com/AlexCrosz" target="_blank" rel="noreferrer"><FiGithub /><span><small>GITHUB</small>github.com/AlexCrosz</span><FiArrowUpRight /></a>
          <a href="https://www.linkedin.com/in/alex-palisungan-3098a8314/" target="_blank" rel="noreferrer"><FiLinkedin /><span><small>LINKEDIN</small>Alex Palisungan</span><FiArrowUpRight /></a>
          <a href="https://wa.me/6287881019258" target="_blank" rel="noreferrer"><FiMessageCircle /><span><small>WHATSAPP</small>+62 878-8101-9258</span><FiArrowUpRight /></a>
        </div>
      </div>
    </section>
  );
}
