
import React from "react";
import "./App.css";

const skills = [
  "SolidWorks",
  "CAD Fundamentals",
  "Presentation Skills",
  "Teamwork",
  "Problem Solving",
  "Time Management",
  "Manufacturing Processes",
];

const strengths = [
  "Quick Learning",
  "Adaptability",
  "Communication",
  "Teamwork",
  "Confidence",
  "Analytical Thinking",
];

const certifications = [
  {
    title: "Industry-Ready CAD with SolidWorks",
    org: "Kamaraj College of Engineering and Technology",
    date: "July 2026",
  },
  {
    title: "Introduction to Internet of Things",
    org: "NPTEL – IIT Kharagpur",
    date: "80% · Elite + Silver",
  },
  {
    title: "Indian Book of Records",
    org: "Participation",
    date: "July 2026",
  },
  {
    title: "Gas Leak Detector with Automatic Indicator",
    org: "GILBERTRONIX'2K25 – National Level Technical Symposium",
    date: "October 2025",
  },
  {
    title: "Technical Paper Presentation",
    org: "Gyan Mitra '26 – Mepco Schlenk Engineering College",
    date: "February 2026",
  },
  {
    title: "Project UDAAN",
    org: "Adani Aerospace & Defence, Hyderabad",
    date: "August 2026",
  },
];

function Navbar() {
  return (
    <nav className="navbar">
      <a href="#home" className="logo">AF<span>.</span></a>

      <div className="nav-links">
        <a href="#home">Home</a>
        <a href="#about">About</a>
        <a href="#skills">Skills</a>
        <a href="#experience">Experience</a>
        <a href="#projects">Projects</a>
        <a href="#contact">Contact</a>
      </div>

      <a href="#contact" className="nav-button">Let's Talk ↗</a>
    </nav>
  );
}

function Hero() {
  return (
    <section className="hero" id="home">
      <div className="hero-glow"></div>

      <div className="hero-content">
        <div className="availability">
          <span className="status-dot"></span>
          Mechatronics Engineering Student
        </div>

        <p className="hero-small">HELLO, I'M</p>

        <h1>Antony<br /><span>Flora A.</span></h1>

        <h2>Mechatronics Engineer <span>in Progress</span></h2>

        <p className="hero-description">
          Passionate about technology, manufacturing, product
          management and innovation. I enjoy transforming engineering
          ideas into practical solutions.
        </p>


<div className="hero-actions">
  <a href="#projects" className="primary-btn">
    Explore My Work ↗
  </a>

  <a href="#contact" className="primary-btn">
    Contact Me ↗
  </a>

<a
  href={`${import.meta.env.BASE_URL}resume.pdf`}
  download="Antony_Flora_Resume.pdf"
  className="primary-btn"
>
  ↓ Download Resume
</a>
</div>


        <div className="hero-socials">
          <span>CONNECT WITH ME</span>
          <a href="https://github.com/Antonyflora" target="_blank" rel="noreferrer">
            GitHub ↗
          </a>
          <a href="https://www.linkedin.com/in/antony-flora-6871a833b" target="_blank" rel="noreferrer">
            LinkedIn ↗
          </a>
        </div>
      </div>

      <div className="hero-visual">
        <div className="orbit orbit-one"></div>
        <div className="orbit orbit-two"></div>

        <div className="profile-card">
          <div className="profile-symbol">AF</div>
          <p>ENGINEERING MIND</p>
          <h3>Design.<br />Innovate.<br />Create.</h3>
          <span>MECHATRONICS · TECHNOLOGY</span>
        </div>

        <div className="floating-tag tag-one">✦ SolidWorks</div>
        <div className="floating-tag tag-two">✧ Innovation</div>
      </div>

      <div className="scroll-indicator">SCROLL TO EXPLORE ↓</div>
    </section>
  );
}

function About() {
  return (
    <section className="content-section" id="about">
      <p className="section-label">GET TO KNOW ME</p>
      <h2>About <span>Me.</span></h2>

      <div className="about-layout">
        <div className="about-text">
          <h3>Curious Mind. <span>Creative Engineer.</span></h3>
          <p>
            I am Antony Flora A, a third-year Mechatronics Engineering
            student with a strong interest in mechanical systems,
            electronics, manufacturing processes and industrial
            automation.
          </p>
          <p>
            I am passionate about learning how engineering concepts
            work in real industrial environments. Through academic
            projects and industrial training, I aim to develop practical
            problem-solving skills and innovative solutions.
          </p>
          <p>
            My career interests include Product Management, Technical
            Sales, Marketing and Public Relations.
          </p>
        </div>

        <div className="about-stats">
          <div className="stat-card">
            <strong>III</strong>
            <span>Year Engineering</span>
          </div>
          <div className="stat-card">
            <strong>2</strong>
            <span>Industrial Trainings</span>
          </div>
          <div className="stat-card">
            <strong>8.47</strong>
            <span>CGPA – Resume value</span>
          </div>
          <div className="stat-card">
            <strong>∞</strong>
            <span>Curiosity to Learn</span>
          </div>
        </div>
      </div>
    </section>
  );
}

function Skills() {
  return (
    <section className="content-section" id="skills">
      <p className="section-label">MY EXPERTISE</p>
      <h2>Skills & <span>Abilities.</span></h2>
      <p className="section-intro">
        A combination of technical knowledge and professional skills
        developed through academics and practical experience.
      </p>

      <div className="skills-grid">
        {skills.map((skill, index) => (
          <div className="skill-card" key={skill}>
            <span className="skill-number">0{index + 1}</span>
            <h3>{skill}</h3>
          </div>
        ))}
      </div>

      <h3 className="sub-heading">Areas of Interest</h3>
      <div className="tag-list">
        {["Product Management", "Technical Sales", "Marketing", "Public Relations"].map(item => (
          <span key={item}>{item}</span>
        ))}
      </div>
    </section>
  );
}

function Experience() {
  return (
    <section className="content-section" id="experience">
      <p className="section-label">LEARNING THROUGH INDUSTRY</p>
      <h2>Industrial <span>Experience.</span></h2>

      <div className="timeline">
        <article className="timeline-card">
          <span className="timeline-date">03 – 19 December 2025</span>
          <h3>VENUS HOME APPLIANCE PVT LTD</h3>
          <h4>Industrial Training · Water Heater Manufacturing</h4>
          <p>
            Completed industrial training focused on water heater
            manufacturing and mechatronics automation. Gained exposure
            to PLC-driven molding optimization, pneumatic assembly,
            Hi-Pot testing and Hydrostatic Pressure testing.
          </p>
          <span className="experience-location">Tuticorin</span>
        </article>

        <article className="timeline-card">
          <span className="timeline-date">01 – 17 June 2026</span>
          <h3>SEGA PLASCAN EXPORTS PVT LTD</h3>
          <h4>Industrial Training · Plastic Manufacturing</h4>
          <p>
            Learned about automated blow and injection molding
            operations, PLC systems, HMI setups, sensor integration
            and parison profile control. Also explored cycle-time
            optimization and 5S / FIFO lean manufacturing practices.
          </p>
          <span className="experience-location">Virudhunagar</span>
        </article>
      </div>
    </section>
  );
}

function Projects() {
  return (
    <section className="content-section" id="projects">
      <p className="section-label">WHAT I'VE BEEN BUILDING</p>
      <h2>Featured <span>Projects.</span></h2>

      <div className="projects-grid">
        <article className="project-card">
          <div className="project-icon">⚙️</div>
          <span className="project-type">ONGOING · ACADEMIC PROJECT</span>
          <h3>Automated Scrap Regeneration and Re-feeding System</h3>
          <p>
            Developing an automated closed-loop scrap handling and
            re-feeding system based on an industrial problem identified
            during blow and injection molding training.
          </p>
          <p>
            The project focuses on material recovery, reducing manual
            intervention and supporting zero-waste manufacturing.
          </p>
          <div className="tag-list">
            <span>Automation</span>
            <span>Manufacturing</span>
            <span>Material Recovery</span>
          </div>
        </article>

        <article className="project-card">
          <div className="project-icon">🎬</div>
          <span className="project-type">COMPLETED · WEB DEVELOPMENT</span>
          <h3>Movie Explorer</h3>
          <p>
            A front-end development project designed to help users
            explore movie information through a simple and engaging
            interface.
          </p>
          <div className="tag-list">
            <span>Frontend</span>
            <span>JavaScript</span>
            <span>UI Design</span>
          </div>
          <a
            className="project-link"
            href="https://github.com/Antonyflora"
            target="_blank"
            rel="noreferrer"
          >
            Explore GitHub ↗
          </a>
        </article>
      </div>
    </section>
  );
}

function Education() {
  return (
    <section className="content-section" id="education">
      <p className="section-label">MY ACADEMIC JOURNEY</p>
      <h2>Education & <span>Learning.</span></h2>

      <div className="education-card">
        <span className="education-year">CURRENT · III YEAR</span>
        <h3>Kamaraj College of Engineering and Technology</h3>
        <p>B.E. Mechatronics Engineering</p>
        <strong>CGPA: 8.47</strong>
        <p>Last Semester GPA: 8.87</p>
      </div>

      <div className="education-card">
        <span className="education-year">SCHOOL EDUCATION</span>
        <h3>S.F.S. Matric. Hr. Sec. School</h3>
        <p>Higher Secondary · Class XII: 69.67%</p>
        <p>SSLC · Class X: 84.60%</p>
      </div>
    </section>
  );
}

function Certifications() {
  return (
    <section className="content-section" id="certifications">
      <p className="section-label">MILESTONES & RECOGNITION</p>
      <h2>Certifications & <span>Achievements.</span></h2>

      <div className="cert-grid">
        {certifications.map((item, index) => (
          <article className="cert-card" key={item.title}>
            <span className="cert-number">0{index + 1}</span>
            <h3>{item.title}</h3>
            <p>{item.org}</p>
            <span className="cert-date">{item.date}</span>
          </article>
        ))}
      </div>
    </section>
  );
}

function Strengths() {
  return (
    <section className="content-section" id="strengths">
      <p className="section-label">BEYOND TECHNICAL KNOWLEDGE</p>
      <h2>Professional <span>Strengths.</span></h2>

      <div className="tag-list strengths-list">
        {strengths.map(item => <span key={item}>{item}</span>)}
      </div>

      <h3 className="sub-heading">Languages</h3>
      <div className="tag-list">
        <span>Tamil · Read, Speak, Write</span>
        <span>English · Read, Speak, Write</span>
      </div>
    </section>
  );
}

function Contact() {
  return (
    <section className="content-section contact-section" id="contact">
      <p className="section-label">HAVE AN OPPORTUNITY?</p>
      <h2>Let's Create Something <span>Meaningful.</span></h2>
      <p>
        I'm interested in learning, collaborating and exploring
        opportunities in engineering, technology and product-related roles.
      </p>

      <div className="contact-actions">
        <a className="primary-btn" href="mailto:antonyfloraa@gmail.com">
          Send Me an Email ↗
        </a>
        <a
          className="secondary-btn"
          href="https://www.linkedin.com/in/antony-flora-6871a833b"
          target="_blank"
          rel="noreferrer"
        >
          LinkedIn ↗
        </a>
        <a
          className="secondary-btn"
          href="https://github.com/Antonyflora"
          target="_blank"
          rel="noreferrer"
        >
          GitHub ↗
        </a>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="footer">
      <a href="#home" className="logo">AF<span>.</span></a>
      <p>© 2026 Antony Flora A. All Rights Reserved.</p>
      <a href="#home">Back to top ↑</a>
    </footer>
  );
}

function App() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <About />
        <Skills />
        <Experience />
        <Projects />
        <Education />
        <Certifications />
        <Strengths />
        <Contact />
      </main>
      <Footer />
    </>
  );
}

export default App;
