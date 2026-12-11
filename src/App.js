
import React from 'react';
import './App.css';

function App() {
  return (
    <div className="portfolio">

      {/* Navigation */}
      <nav className="navbar navbar-expand-lg navbar-dark">
        <div className="container">
          <a className="navbar-brand fw-bold" href="#home">
            MyPortfolio<span>.</span>
          </a>

          <button
            className="navbar-toggler"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#navbarNav"
            aria-controls="navbarNav"
            aria-expanded="false"
            aria-label="Toggle navigation"
          >
            <span className="navbar-toggler-icon"></span>
          </button>

          <div className="collapse navbar-collapse" id="navbarNav">
            <ul className="navbar-nav ms-auto">
              <li className="nav-item">
                <a className="nav-link" href="#home">Home</a>
              </li>
              <li className="nav-item">
                <a className="nav-link" href="#about">About</a>
              </li>
              <li className="nav-item">
                <a className="nav-link" href="#skills">Skills</a>
              </li>
              <li className="nav-item">
                <a className="nav-link" href="#projects">Projects</a>
              </li>
              <li className="nav-item">
                <a className="nav-link" href="#contact">Contact</a>
              </li>
            </ul>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section id="home" className="hero-section">
        <div className="container">
          <div className="row align-items-center min-vh-100">
            <div className="col-lg-8">
              <p className="hero-greeting">
                HELLO, WELCOME TO MY PORTFOLIO
              </p>

              <h1>
                Hi, I'm <span>Dilip Damodaran</span>
              </h1>

              <h2>Full Stack Developer</h2>

              <p className="hero-description">
                IT professional transitioning into full-stack development,
                experienced in building responsive web applications, REST APIs,
                database-driven systems and deploying applications to cloud platforms.
              </p>

              <p className="hero-technologies">
                React.js | Node.js | Express.js | MongoDB | Python | Django
              </p>

              <div className="mt-4">
                <a href="#projects" className="btn btn-primary me-3">
                  View My Projects
                </a>

                <a href="#contact" className="btn btn-outline-light me-3">
                  Contact Me
                </a>

                <a
                  href="/Dilip_Damodaran_Full_Stack_Resume.pdf"
                  download="Dilip_Damodaran_Resume.pdf"
                  className="btn btn mt-3 mt-md-0"
                >
                  <i className="bi bi-download me-2"></i>
                  Download Resume
                </a>
              </div><div className="mt-4">
  <a href="#projects" className="btn btn-primary me-3">
    View My Projects
  </a>

  <a href="#contact" className="btn btn-outline-light me-3">
    Contact Me
  </a>

  <a
    href="/Dilip_Damodaran_Full_Stack_Resume.pdf"
    download="Dilip_Damodaran_Resume.pdf"
    className="resume-download-btn mt-3 mt-md-0"
  >
    <i className="bi bi-download me-2"></i>
    Download Resume
  </a>
</div>
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="about-section py-5">
        <div className="container">
          <h2 className="section-title text-center">About Me</h2>

          <div className="row justify-content-center mt-4">
            <div className="col-lg-9">
              <p className="about-text text-center">
                I am an IT professional with experience in IT support,
                campus network management, SOHO routers and firewall
                administration for mid-sized organizations.
              </p>

              <p className="about-text text-center">
                Alongside my IT infrastructure experience, I have developed
                skills in full-stack web development using React.js, Node.js,
                Express.js, MongoDB, Python and Django.
              </p>

              <p className="about-text text-center">
                I enjoy building practical applications, developing REST APIs,
                working with databases and deploying web applications.
                I am passionate about continuously learning new technologies
                and solving real-world problems.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section id="skills" className="skills-section py-5">
        <div className="container">
          <h2 className="section-title text-center">Technical Skills</h2>

          <div className="row g-4 mt-3">

            {/* Frontend */}
            <div className="col-md-6 col-lg-3">
              <div className="skill-card">
                <h5>Frontend</h5>
                <p>HTML5</p>
                <p>CSS3</p>
                <p>JavaScript</p>
                <p>React.js</p>
                <p>Redux</p>
                <p>Bootstrap</p>
              </div>
            </div>

            {/* Backend */}
            <div className="col-md-6 col-lg-3">
              <div className="skill-card">
                <h5>Backend</h5>
                <p>Node.js</p>
                <p>Express.js</p>
                <p>Python</p>
                <p>Django</p>
                <p>REST APIs</p>
                <p>JWT Authentication</p>
              </div>
            </div>

            {/* Database */}
            <div className="col-md-6 col-lg-3">
              <div className="skill-card">
                <h5>Database</h5>
                <p>MongoDB</p>
                <p>MySQL</p>
                <p>Mongoose</p>
                <p>Database Design</p>
              </div>
            </div>

            {/* Tools and Deployment */}
            <div className="col-md-6 col-lg-3">
              <div className="skill-card">
                <h5>Tools & Deployment</h5>
                <p>Git</p>
                <p>GitHub</p>
                <p>VS Code</p>
                <p>Postman</p>
                <p>Render</p>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="projects-section">
        <div className="container">
          <h2 className="section-title">My Projects</h2>

          <p className="section-subtitle">
            Some of the applications I have developed using modern web technologies.
          </p>

          <div className="row g-4">

            {/* Social Media Application */}
            <div className="col-md-6 col-lg-6">
              <div className="project-card">
                <h4>Social Media Application</h4>

                <p>
                  A full-stack social media platform with user authentication,
                  profile management, posts, search, follow/unfollow functionality
                  and chat.
                </p>

                <div className="project-tech">
                  React.js | Node.js | Express.js | MongoDB
                </div>

                <div className="project-links">
                  <a
                    href="https://socialmediaapplication-1.onrender.com"
                    target="_blank"
                    rel="noreferrer"
                    className="project-link"
                  >
                    Live Demo
                  </a>

                  <a
                    href="https://github.com/Dilipdam-git/SocialMediaApplication"
                    target="_blank"
                    rel="noreferrer"
                    className="project-link"
                  >
                    View GitHub
                  </a>
                </div>

                <span className="project-status">
                  Deployed on Render
                </span>
              </div>
            </div>

            {/* Bookstore Application */}
            <div className="col-md-6 col-lg-6">
              <div className="project-card">
                <h4>Bookstore Management</h4>

                <p>
                  A bookstore application that supports book management,
                  adding, editing, deleting and searching books by title or author.
                </p>

                <div className="project-tech">
                  React.js | Node.js | Express.js | MongoDB
                </div>

                <div className="project-links">
                  <a
                    href="https://bookstore-frontend-m6tj.onrender.com/"
                    target="_blank"
                    rel="noreferrer"
                    className="project-link"
                  >
                    Live Demo
                  </a>

                  <a
                    href="https://github.com/Dilipdam-git/bookstore-mern"
                    target="_blank"
                    rel="noreferrer"
                    className="project-link"
                  >
                    View GitHub
                  </a>
                </div>

                <span className="project-status">
                  Deployed on Render
                </span>
              </div>
            </div>

            {/* Ecommerce Application */}
            <div className="col-md-6 col-lg-6">
              <div className="project-card">
                <h4>Ecommerce Application</h4>

                <p>
                  An ecommerce platform with product management, shopping cart,
                  order processing, user authentication and admin features.
                </p>

                <div className="project-tech">
                  React.js | Redux | Django | Python
                </div>

                <a
                  href="https://github.com/Dilipdam-git/Dilipdam-Ecommerce-guvi"
                  target="_blank"
                  rel="noreferrer"
                  className="project-link"
                >
                  View GitHub
                </a>
              </div>
            </div>

            {/* Electricity Board Portal */}

{/* Electricity Board Portal */}
<div className="col-md-6 col-lg-6">
  <div className="project-card">
    <h4>Electricity Board Consumer Portal</h4>

    <p>
      A full-stack electricity board consumer portal migrated
      from Django, Python and MySQL to the MERN stack.
      Includes JWT authentication, consumer connection
      management, applicant records and dashboard statistics.
    </p>

    <div className="project-tech">
      React.js | Node.js | Express.js | MongoDB Atlas | JWT
    </div>

    <div className="project-links">
      <a
        href="https://electricity-board-frontend-30st.onrender.com"
        target="_blank"
        rel="noreferrer"
        className="project-link"
      >
        Live Demo
      </a>

      <a
        href="https://github.com/Dilipdam-git/Electricity-board-portal-Guvi"
        target="_blank"
        rel="noreferrer"
        className="project-link"
      >
        View GitHub
      </a>
    </div>

    <span className="project-status">
      Deployed on Render
    </span>
  </div>
</div>

          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="contact-section py-5">
        <div className="container text-center">
          <h2 className="section-title">Contact Me</h2>

          <div className="contact-links">
            <a
              href="mailto:dilipdam@gmail.com"
              className="contact-btn"
            >
              <i className="bi bi-envelope"></i> Email Me
            </a>

            <a
              href="https://github.com/Dilipdam-git"
              target="_blank"
              rel="noreferrer"
              className="contact-btn"
            >
              <i className="bi bi-github"></i> GitHub
            </a>

            <a
              href="https://www.linkedin.com/in/dilip-damodaran-m-93434a10"
              target="_blank"
              rel="noreferrer"
              className="contact-btn"
            >
              <i className="bi bi-linkedin"></i> LinkedIn
            </a>
          </div>
        </div>
      </section>

    </div>
  );
}

export default App;
