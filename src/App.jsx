import {
  SiReact,
  SiJavascript,
  SiGit,
  SiGithub
} from 'react-icons/si';

import { FaJava } from 'react-icons/fa';
import './App.css';
import Navbar from './components/Navbar';
import ScrollReveal from './components/ScrollReveal';
import ProjectStack from './components/ProjectStack';
import HorizontalTimeline from './components/HorizontalTimeline';

function App() {
  return (
    <>
      <Navbar />

      <main>
        <ScrollReveal />


        {/* HOME SECTION */}

        <section id="home" className="hero">

          <div className="hero__content">

            <p className="hero__eyebrow reveal">
              COMPUTER ENGINEERING STUDENT @ TCET
            </p>

            <h1 className="hero__title reveal">
              Hi, I'm Shreya.
            </h1>

            <h2 className="hero__subtitle reveal">
              Curious by nature. Building through code.
            </h2>

            <p className="hero__description reveal">
              Exploring technology, developing practical solutions,
              and turning ideas into projects. Always learning,
              experimenting, and finding new ways to grow.
            </p>

            <div className="hero__actions reveal">

              <a href="#projects" className="btn btn-primary">
                View My Work ↗
              </a>

              <a href="#contact" className="btn btn-secondary">
                Connect With Me
              </a>

            </div>

          </div>

          <div className="hero__visual reveal">
            <div className="hero__glow"></div>

            <div className="hero__orb">
              <span>&lt;/&gt;</span>
            </div>

            <FaJava className="tech-icon tech-icon--java" />
            <SiReact className="tech-icon tech-icon--react" />
            <SiJavascript className="tech-icon tech-icon--js" />
            <SiGit className="tech-icon tech-icon--git" />
            <SiGithub className="tech-icon tech-icon--github" />
          </div>

        </section>




        {/* ABOUT SECTION */}

        <section id="about" className="about-section">

          <div className="about-content">

            <p className="section-tag reveal">GET TO KNOW ME</p>

            <h2 className="reveal">About Me</h2>

            <p className="about-text reveal">
              I'm Shreya, a Computer Engineering student at
              Thakur College of Engineering and Technology,
              Mumbai.

              I enjoy exploring technology, solving problems,
              and bringing ideas to life through projects.
              My experience spans web development, programming,
              databases, and collaborative technical projects.

              Beyond academics, I'm actively involved in college
              committees, publication activities, and event
              coordination. These experiences have helped me
              develop my communication, teamwork, documentation,
              and organisational skills.

              I'm continuously learning, experimenting with
              new technologies, and looking forward to building
              things that make a difference.
            </p>

          </div>

          <div className="about-visual reveal">

            <div className="editor-window">

              <div className="editor-header">
                <div className="editor-dots">
                  <span></span>
                  <span></span>
                  <span></span>
                </div>

                <span className="editor-filename">about.js</span>
              </div>

              <div className="editor-body">
                <div><span className="line-number">01</span> <span className="code-purple">const</span> <span className="code-blue">developer</span> = {'{'}</div>
                <div><span className="line-number">02</span> &nbsp; curiosity: <span className="code-green">'always'</span>,</div>
                <div><span className="line-number">03</span> &nbsp; learning: <span className="code-green">'everyday'</span>,</div>
                <div><span className="line-number">04</span> &nbsp; mindset: <span className="code-green">'build & explore'</span></div>
                <div><span className="line-number">05</span> {'}'}</div>
                <div className="editor-comment"><span className="line-number">06</span> // more to create...</div>
              </div>

            </div>

            <div className="editor-floating">
              <span className="floating-symbol">&lt;/&gt;</span>
              <span>IDEAS INTO CODE</span>
            </div>


            <div className="about-particle about-particle--one"></div>
            <div className="about-particle about-particle--two"></div>
            <div className="about-ring"></div>

          </div>

        </section>


        {/* SKILLS SECTION */}

        <section id="skills" className="skills-section">

          <div className="skills-content">

            <p className="section-tag reveal">WHAT I WORK WITH</p>

            <h2 className="reveal">My Skills</h2>

            <p className="skills-description reveal">
              Technologies, programming languages, and tools
              I've explored through coursework, projects,
              and hands-on experience.
            </p>

            <div className="skills-grid">

              <div className="skill-card reveal">

                <h3>Programming Languages</h3>

                <div className="skill-list">
                  <span>Java</span>
                  <span>C</span>
                  <span>JavaScript</span>
                  <span>SQL</span>
                </div>

              </div>


              <div className="skill-card reveal">

                <h3>Web Development</h3>

                <div className="skill-list">
                  <span>HTML</span>
                  <span>CSS</span>
                  <span>React</span>
                  <span>Node.js</span>
                  <span>Express.js</span>
                </div>

              </div>


              <div className="skill-card reveal">

                <h3>Tools & Technologies</h3>

                <div className="skill-list">
                  <span>Git</span>
                  <span>GitHub</span>
                  <span>MySQL</span>
                  <span>VS Code</span>
                  <span>Canva</span>
                  <span>Overleaf</span>
                </div>

              </div>

            </div>
            <div className="skills-orb skills-orb--one"></div>
            <div className="skills-orb skills-orb--two"></div>
            <div className="skills-ring"></div>

          </div>

        </section>


        <section id="projects" className="projects-section">

          <div className="projects-content">

            <p className="section-tag reveal">WHAT I'VE BUILT</p>

            <h2 className="reveal">My Projects</h2>

            <ProjectStack />

            <div className="projects-orb projects-orb--one"></div>
            <div className="projects-orb projects-orb--two"></div>
            <div className="projects-ring"></div>

          </div>

        </section>


        {/* EXPERIENCE SECTION */}

        <HorizontalTimeline />


        {/* CONTACT SECTION */}

        <section id="contact" className="contact-section">

          <div className="contact-content">

            <p className="section-tag reveal">LET'S CONNECT</p>

            <h2 className="reveal">Have something in mind?</h2>

            <p className="reveal">
              Always open to connecting with people,
              exchanging ideas, exploring opportunities,
              and learning something new along the way.
            </p>

            <div className="contact-links">

              <a
                href="https://github.com/codesbyshreya"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary reveal"
              >
                GitHub ↗
              </a>

              <a
                href="https://www.linkedin.com/in/shreyadyadav/"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-secondary reveal"
              >
                LinkedIn ↗
              </a>

            </div>
            <div className="contact-particle contact-particle--one"></div>
            <div className="contact-particle contact-particle--two"></div>
            <div className="contact-ring"></div>
          </div>

        </section>

      </main >


      {/* FOOTER */}

      < footer className="footer" >

        <p>Designed & Built by Shreya.</p>

        <p>© 2026 All rights reserved.</p>

      </footer >

    </>
  );
}

export default App;
