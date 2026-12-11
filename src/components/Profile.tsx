import { motion } from 'framer-motion';
import { FiArrowDownRight, FiGithub, FiLinkedin, FiMail } from 'react-icons/fi';
import profileImg from '../assets/profil.jpg';

export default function Profile() {
  return (
    <section id="profile" className="hero section-shell">
      <div className="hero-copy">
        <motion.div className="eyebrow" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
          <span className="status-dot" /> OPEN TO OPPORTUNITIES
        </motion.div>
        <motion.p className="hero-kicker" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.1 }}>
          HELLO, I'M
        </motion.p>
        <motion.h1 initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.15, duration: 0.6 }}>
          Alexander<br /><span>Augustanata</span><br />Palisungan.
        </motion.h1>
        <p className="hero-role">Informatics Student <span>·</span> Software & Technology Enthusiast</p>
        <p className="hero-description">
          I enjoy building digital solutions, exploring machine learning, and working with
          software-hardware integration. I turn ideas into practical projects through continuous learning.
        </p>
        <div className="hero-actions">
          <a className="button button-primary" href="#projects">Explore Projects <FiArrowDownRight /></a>
          <a className="button button-outline" href="mailto:alex26gurren@gmail.com"><FiMail /> Get in Touch</a>
        </div>
        <div className="hero-socials">
          <a href="https://github.com/AlexCrosz" target="_blank" rel="noreferrer"><FiGithub /> GitHub</a>
          <a href="https://www.linkedin.com/in/alex-palisungan-3098a8314/" target="_blank" rel="noreferrer"><FiLinkedin /> LinkedIn</a>
        </div>
      </div>
      <motion.div className="hero-visual" initial={{ opacity: 0, scale: 0.94 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.7 }}>
        <div className="hero-image-frame">
          <img src={profileImg} alt="Portrait of Alexander Augustanata Palisungan" />
        </div>
        <div className="floating-note note-top"><span>01</span> BUILD · LEARN · CREATE</div>
        <div className="floating-note note-bottom"><strong>ITENAS</strong><span>Informatics · 2022—2027</span></div>
        <div className="visual-orbit" />
      </motion.div>
      <a className="scroll-cue" href="#about">SCROLL TO EXPLORE <span>↓</span></a>
    </section>
  );
}
