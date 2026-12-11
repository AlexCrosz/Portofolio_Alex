import { useState } from 'react';
import { FiGithub, FiMenu, FiX } from 'react-icons/fi';

const links = [
  ['About', '#about'],
  ['Skills', '#skills'],
  ['Projects', '#projects'],
  ['Contact', '#contact'],
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  return (
    <header className="site-header">
      <nav className="nav-container" aria-label="Main navigation">
        <a className="brand" href="#profile" onClick={() => setOpen(false)}>
          <span className="brand-mark">A</span>
          <span>ALEX<span className="brand-muted">.DEV</span></span>
        </a>
        <button className="menu-toggle" aria-label={open ? 'Close menu' : 'Open menu'} onClick={() => setOpen(!open)}>
          {open ? <FiX /> : <FiMenu />}
        </button>
        <div className={`nav-links ${open ? 'is-open' : ''}`}>
          {links.map(([label, href]) => (
            <a key={href} href={href} onClick={() => setOpen(false)}>{label}</a>
          ))}
          <a className="nav-github" href="https://github.com/AlexCrosz" target="_blank" rel="noreferrer" aria-label="GitHub">
            <FiGithub /> GitHub
          </a>
        </div>
      </nav>
    </header>
  );
}
