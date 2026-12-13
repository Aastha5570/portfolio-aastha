import React from 'react';

const projects = [
  {
    number: '01',
    name: 'Fieldnotes',
    category: 'Digital product · 2025',
    description: 'A calmer way for curious people to collect and connect ideas.',
    tone: 'mint',
    mark: 'F.',
  },
  {
    number: '02',
    name: 'Common Ground',
    category: 'Brand & website · 2024',
    description: 'A neighborhood market making good food feel closer.',
    tone: 'coral',
    mark: 'CG',
  },
  {
    number: '03',
    name: 'Openhouse',
    category: 'Web experience · 2024',
    description: 'A more human digital front door for independent spaces.',
    tone: 'blue',
    mark: 'oh',
  },
];

function App() {
  return (
    <main>
      <header className="site-header">
        <a className="wordmark" href="#top" aria-label="Your Name, home">YN<span>.</span></a>
        <nav aria-label="Main navigation">
          <a href="#work">Work</a>
          <a href="#about">About</a>
          <a className="nav-contact" href="#contact">Let&apos;s talk <span aria-hidden="true">↗</span></a>
        </nav>
      </header>

      <section className="hero" id="top">
        <div className="hero-copy">
          <p className="eyebrow"><span className="status-dot" /> Independent designer & developer</p>
          <h1>Making the<br />internet feel a<br /><span>little more</span><br /><span>human.</span></h1>
          <div className="hero-bottom">
            <p>I&apos;m Your Name, a creative partner for ideas that make everyday life better.</p>
            <a className="text-link" href="#work">Explore selected work <span aria-hidden="true">↓</span></a>
          </div>
        </div>
        <div className="hero-image-wrap">
          <img
            className="hero-image"
            src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=1200&q=85"
            alt="Portrait placeholder for Your Name"
          />
          <div className="image-note"><span>Currently in</span><strong>Brooklyn, NY</strong></div>
          <div className="image-index" aria-hidden="true">PORTFOLIO<br />2025—26</div>
          <span className="orbit orbit-one" aria-hidden="true">✳</span>
        </div>
        <span className="hero-asterisk" aria-hidden="true">✳</span>
      </section>

      <section className="work-section" id="work">
        <div className="section-heading">
          <div>
            <p className="eyebrow">A few good things</p>
            <h2>Selected work<span>.</span></h2>
          </div>
          <p className="section-aside">A small selection of collaborations,<br />from first sketch to final detail.</p>
        </div>
        <div className="project-grid">
          {projects.map((project) => (
            <article className="project" key={project.number}>
              <div className={`project-art ${project.tone}`} aria-label={`${project.name} project artwork`}>
                <span className="project-number">{project.number} / 03</span>
                <span className="project-mark">{project.mark}</span>
                <span className="project-art-caption">A more thoughtful<br />kind of everyday.</span>
                <span className="project-art-ring" aria-hidden="true" />
              </div>
              <div className="project-info">
                <div>
                  <p className="project-category">{project.category}</p>
                  <h3>{project.name}</h3>
                </div>
                <p className="project-description">{project.description}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="about-section" id="about">
        <p className="eyebrow">A little about me</p>
        <div className="about-content">
          <h2>Good work starts<br />with <span>good questions.</span></h2>
          <div className="about-copy">
            <p>I partner with people who care about what they put into the world. Together, we turn the messy middle of an idea into something clear, useful, and full of character.</p>
            <a className="text-link" href="mailto:hello@example.com">A bit more about my approach <span aria-hidden="true">↗</span></a>
          </div>
        </div>
        <div className="about-stamp" aria-hidden="true">GOOD<br />THINGS<br />TAKE CARE <span>✳</span></div>
      </section>

      <footer className="contact-section" id="contact">
        <p className="eyebrow">Have a good one in mind?</p>
        <div className="contact-row">
          <h2>Let&apos;s make<br /><span>it matter.</span></h2>
          <a className="contact-email" href="mailto:hello@example.com">hello@example.com <span aria-hidden="true">↗</span></a>
        </div>
        <div className="footer-bottom">
          <a className="wordmark" href="#top">YN<span>.</span></a>
          <p>Independent by nature. Collaborative by design.</p>
          <div className="social-links">
            <a href="https://www.linkedin.com/" target="_blank" rel="noreferrer">LinkedIn <span aria-hidden="true">↗</span></a>
            <a href="https://www.instagram.com/" target="_blank" rel="noreferrer">Instagram <span aria-hidden="true">↗</span></a>
          </div>
          <span className="copyright">© 2026 Your Name</span>
        </div>
      </footer>
    </main>
  );
}

export default App;