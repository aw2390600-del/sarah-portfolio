import "./App.css";
import { useEffect, useState } from "react";

import profile from "./assets/profile.jpeg";
import p1 from "./assets/project1.jpeg";
import p2 from "./assets/project2.jpeg";
import p3 from "./assets/project3.jpeg";
import p4 from "./assets/project4.jpeg";
import p5 from "./assets/project5.jpeg";
import p6 from "./assets/project6.jpeg";
import p7 from "./assets/project7.jpeg";
import p8 from "./assets/project8.jpeg";
import p9 from "./assets/project9.jpeg";
import p10 from "./assets/project10.jpeg";
import p11 from "./assets/project11.jpeg";
import p12 from "./assets/project12.jpeg";
const projects = [
  { title: "Centella Skincare", description: "Cosmetics branding design.", image: p1, button: "View" },
  { title: "Hair Care Before/After", description: "Transformation design.", image: p2, button: "View" },
  { title: "Axis-Y Cream", description: "Skincare promotion.", image: p3, button: "View" },
  { title: "Cleansing Oil", description: "Minimal product ad.", image: p4, button: "View" },
  { title: "Hair Water Ad", description: "Bold product design.", image: p5, button: "View" },
  { title: "Body Oil Design", description: "Elegant branding.", image: p6, button: "View" },
  { title: "Vitamin Serum", description: "Creative skincare ad.", image: p7, button: "View" },
  { title: "PanOxyl Wash", description: "Medical product design.", image: p8, button: "View" },
  { title: "Voice Poster", description: "Arabic poster design.", image: p9, button: "View" },
  { title: "Dress Design 1", description: "Fashion branding.", image: p10, button: "View" },
  { title: "Business Design2", description: "Fashion contact card.", image: p11, button: "View" },
  { title: "Business Design", description: "Corporate identity.", image: p12, button: "View" },
];
function App() {
  const [selectedImage, setSelectedImage] = useState(null);
  const [cardStyle, setCardStyle] = useState({});

  useEffect(() => {
    const cursor = document.querySelector(".custom-cursor");

    if (!cursor) return;

    const moveCursor = (e) => {
      cursor.style.left = `${e.clientX}px`;
      cursor.style.top = `${e.clientY}px`;
    };

    const handleMouseDown = () => {
      cursor.classList.add("cursor-click");
    };

    const handleMouseUp = () => {
      cursor.classList.remove("cursor-click");
    };

    const interactiveElements = document.querySelectorAll(
      "a, button, .project-card, .hero-shape"
    );

    const addHover = () => cursor.classList.add("cursor-hover");
    const removeHover = () => cursor.classList.remove("cursor-hover");

    document.addEventListener("mousemove", moveCursor);
    document.addEventListener("mousedown", handleMouseDown);
    document.addEventListener("mouseup", handleMouseUp);

    interactiveElements.forEach((el) => {
      el.addEventListener("mouseenter", addHover);
      el.addEventListener("mouseleave", removeHover);
    });

    return () => {
      document.removeEventListener("mousemove", moveCursor);
      document.removeEventListener("mousedown", handleMouseDown);
      document.removeEventListener("mouseup", handleMouseUp);

      interactiveElements.forEach((el) => {
        el.removeEventListener("mouseenter", addHover);
        el.removeEventListener("mouseleave", removeHover);
      });
    };
  }, []);

  useEffect(() => {
    const revealElements = document.querySelectorAll(".reveal");

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("active");
          }
        });
      },
      {
        threshold: 0.18,
      }
    );

    revealElements.forEach((el) => observer.observe(el));

    return () => {
      revealElements.forEach((el) => observer.unobserve(el));
    };
  }, []);

  const handleMouseMove = (e) => {
    const card = e.currentTarget;
    const rect = card.getBoundingClientRect();

    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    const centerX = rect.width / 2;
    const centerY = rect.height / 2;

    const rotateY = ((x - centerX) / centerX) * 10;
    const rotateX = ((centerY - y) / centerY) * 10;

    setCardStyle({
      transform: `perspective(1200px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.03, 1.03, 1.03)`,
    });
  };

  const handleMouseLeave = () => {
    setCardStyle({
      transform:
        "perspective(1200px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)",
    });
  };

  const closeModal = () => setSelectedImage(null);

  return (
    <div className="page-bg">
      <div className="custom-cursor"></div>

      <div className="site-card">
        <nav className="navbar reveal">
          <div className="logo">Sarah Ammar</div>

          <div className="nav-links">
            <a href="#about">About</a>
            <a href="#projects">Projects</a>
            <a href="#contact">Contact</a>
          </div>

          <div className="menu-icon">☰</div>
        </nav>

        <section className="hero reveal" id="about">
          <div className="hero-text">
            <p className="hero-tag">
              Graphic Designer | Branding Designer | Creative Visual Artist
            </p>

            <h1>Crafting Elegant Visuals | Feminine Creative Identity</h1>

            <h2 className="hero-name">Sarah Ammar</h2>

            <p className="hero-description">
              I am a Graphic Designer passionate about creating modern visuals,
              branding concepts, and stylish digital designs. I enjoy combining
              elegance, creativity, and clarity to build memorable visual
              experiences.
            </p>

            <div className="hero-stats">
              <div className="stat-card">
                <h3>3+</h3>
                <p>Core Skills</p>
              </div>

              <div className="stat-card">
                <h3>15+</h3>
                <p>Creative Works</p>
              </div>

              <div className="stat-card">
                <h3>100%</h3>
                <p>Passion</p>
              </div>
            </div>

            <div className="hero-buttons">
              <a href="#projects" className="btn btn-primary">
                View Projects
              </a>

              <a href="#contact" className="btn btn-secondary">
                Contact Me
              </a>
            </div>

            <div className="social-buttons">
              <a
                href="https://www.instagram.com/graphicdesigner_sarahammar/?utm_source=ig_web_button_share_sheet"
                target="_blank"
                rel="noreferrer"
                className="btn btn-secondary"
              >
                Instagram
              </a>

              <a
                href="https://www.behance.net/sarahammar8"
                target="_blank"
                rel="noreferrer"
                className="btn btn-secondary"
              >
                Behance
              </a>

              <a
                href="https://www.linkedin.com/in/sarah-ammar-24939a341?utm_source=share_via&utm_content=profile&utm_medium=member_android"
                target="_blank"
                rel="noreferrer"
                className="btn btn-secondary"
              >
                LinkedIn
              </a>

              <a
                href="https://wa.me/201004524194"
                target="_blank"
                rel="noreferrer"
                className="btn btn-secondary"
              >
                WhatsApp
              </a>
            </div>
          </div>

          <div className="hero-image-wrapper reveal">
            <div
              className="hero-shape hero-tilt"
              style={cardStyle}
              onMouseMove={handleMouseMove}
              onMouseLeave={handleMouseLeave}
            >
              <img src={profile} alt="Sarah Ammar" />
            </div>
          </div>
        </section>

        <section className="projects-section reveal" id="projects">
          <h2 className="section-title">Featured Projects</h2>

          <div className="projects-grid">
            {projects.map((project) => (
              <div className="project-card reveal" key={project.title}>
                <img
                  src={project.image}
                  alt={project.title}
                  className="project-image"
                />

                <div className="project-content">
                  <h3>{project.title}</h3>
                  <p>{project.description}</p>

                  <button onClick={() => setSelectedImage(project.image)}>
                    {project.button}
                  </button>
                </div>
              </div>
            ))}
          </div>
        </section>

        <footer className="footer reveal" id="contact">
          <div className="footer-box">
            <h4>Sarah Ammar</h4>
            <p>Graphic Designer</p>
            <p>Branding Designer · Creative Visual Artist</p>
          </div>

          <div className="footer-box">
            <h4>Contact</h4>
            <p>
              <a href="tel:+201004524194">+20 10 04524194</a>
            </p>
            <p>
              <a href="mailto:sarahaliammar22@gmail.com">
                sarahaliammar22@gmail.com
              </a>
            </p>
          </div>

          <div className="footer-box">
            <h4>Let’s Connect</h4>
            <p>Instagram · Behance</p>
            <p>LinkedIn · WhatsApp</p>
          </div>
        </footer>
      </div>

      {selectedImage && (
        <div className="modal-overlay" onClick={closeModal}>
          <div className="modal-card" onClick={(e) => e.stopPropagation()}>
            <img src={selectedImage} alt="Selected project preview" />
          </div>
        </div>
      )}
    </div>
  );
}

export default App;