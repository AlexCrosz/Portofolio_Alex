import Navbar from './components/Navbar';
import Profile from './components/Profile';
import About from './components/About';
import Skills from './components/Skills';
import Projects from './components/Project';
import Contact from './components/Contact';

export default function App() {
  return (
    <>
      <Navbar />
      <main>
        <Profile />
        <About />
        <Skills />
        <Projects />
        <Contact />
      </main>
      <footer className="site-footer">
        <p>© {new Date().getFullYear()} Alexander Augustanata Palisungan. Built with React & TypeScript.</p>
        <a href="#profile">Back to top ↑</a>
      </footer>
    </>
  );
}
