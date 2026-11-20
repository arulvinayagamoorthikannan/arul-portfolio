
import { useEffect, useRef, useState } from "react";
import {
  ArrowDown,
  ArrowLeft,
  ArrowRight,
  BriefcaseBusiness,
  CalendarDays,
  Camera,
  CodeXml,
  MapPin,
  Mail,
  Menu,
  X,
} from "lucide-react";
import "./index.css";

const ubaEvents = [
  {
    name: "Children's Day Celebration",
    date: "14 November 2026",
    location:
      "The Megha Foundation (Saranalaya Children Home), 3/99, Behind St Joseph's College, Kelma Nagar, Kovur, Thandalam, Chennai, Tamil Nadu – 600128.",
    description:
      "Captured memorable moments during the Children's Day celebration and activities with children.",
    photos: [
      "/uba-gallery/IMG20261114112327.jpg",
      "/uba-gallery/IMG_20261114_110844382.jpg",
      "/uba-gallery/IMG_20261114_104818624.jpg",
      "/uba-gallery/IMG_20261114_103922734.jpg",
      "/uba-gallery/IMG_20261114_103906672.jpg",
    ],
  },
];

function UbaEventCard({ event, onSelect }) {
  const coverPhoto = event.coverPhoto ?? event.photos[0];

  return (
    <button
      className="uba-event-card"
      type="button"
      onClick={() => onSelect(event)}
      aria-label={`View ${event.name}`}
    >
      {coverPhoto ? (
        <img className="uba-event-cover" src={coverPhoto} alt="" />
      ) : (
        <span className="uba-event-cover uba-event-cover-empty" aria-hidden="true">
          <Camera />
        </span>
      )}
      <span className="uba-event-card-content">
        <span className="uba-event-name">{event.name}</span>
        <span className="uba-event-meta"><CalendarDays />{event.date}</span>
        <span className="uba-event-meta"><MapPin />{event.location}</span>
        <span className="uba-event-open">View event <ArrowRight /></span>
      </span>
    </button>
  );
}

function UbaEventDetails({ event, onBack, onPhotoSelect }) {
  return (
    <div className="uba-view-transition" key={event.name}>
      <button className="uba-back-button" type="button" onClick={onBack}>
        <ArrowLeft /> Back to UBA events
      </button>

      <div className="uba-event-details">
        <p className="uba-event-meta"><CalendarDays />{event.date}</p>
        <p className="uba-event-meta"><MapPin />{event.location}</p>
        <p className="uba-event-description">{event.description}</p>
      </div>

      <div className="uba-detail-photo-grid">
        {event.photos.map((photo, index) => (
          <button
            className="uba-photo-button"
            type="button"
            key={photo}
            onClick={() => onPhotoSelect(photo, `${event.name} photo ${index + 1}`)}
            aria-label={`View ${event.name} photo ${index + 1}`}
          >
            <img src={photo} alt={`${event.name} - photo ${index + 1}`} />
          </button>
        ))}
      </div>
    </div>
  );
}

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [ubaGalleryOpen, setUbaGalleryOpen] = useState(false);
  const [selectedUbaEvent, setSelectedUbaEvent] = useState(null);
  const [lightboxPhoto, setLightboxPhoto] = useState(null);
  const ubaTriggerRef = useRef(null);
  const ubaCloseButtonRef = useRef(null);

  const links = ["Home", "About", "Skills", "Projects", "Achievements", "Contact"];

  const closeUbaGallery = () => {
    setUbaGalleryOpen(false);
    setSelectedUbaEvent(null);
    setLightboxPhoto(null);
    ubaTriggerRef.current?.focus();
  };

  useEffect(() => {
    if (!ubaGalleryOpen) return undefined;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    ubaCloseButtonRef.current?.focus();

    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [ubaGalleryOpen]);

  useEffect(() => {
    if (!ubaGalleryOpen) return undefined;

    const handleKeyDown = (event) => {
      if (event.key !== "Escape") return;
      if (lightboxPhoto) {
        setLightboxPhoto(null);
      } else {
        closeUbaGallery();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [ubaGalleryOpen, lightboxPhoto]);

  return (
    <div className="portfolio">
      <nav className="navbar">
        <a href="#home" className="logo">AVM<span>.</span></a>

        <button
          className="menu-toggle"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle navigation"
        >
          {menuOpen ? <X /> : <Menu />}
        </button>

        <div className={`nav-links ${menuOpen ? "show" : ""}`}>
          {links.map((link) => (
            <a
              key={link}
              href={`#${link.toLowerCase()}`}
              onClick={() => setMenuOpen(false)}
            >
              {link}
            </a>
          ))}
        </div>
      </nav>

      <main>
        <section className="hero" id="home">
          <div className="hero-content">
            <p className="greeting">HELLO, WORLD! I'M</p>

            <h1>
              Arulvinayagamoorthi
              <span>.K</span>
            </h1>

            <h2>
              Computer Science & Engineering Student
            </h2>

            <p className="hero-description">
              A passionate second-year CSE student exploring technology,
              developing creative projects and building skills for the future.
            </p>

            <div className="hero-buttons">
              <a href="#projects" className="primary-btn">
                Explore My Work
              </a>

              <a href="#contact" className="secondary-btn">
                Contact Me
              </a>
            </div>

            <div className="social-links">
              <a
                href="https://www.linkedin.com/in/arulvinayagamoorthi-kannan-810a9a384?utm_source=share_via&utm_content=profile&utm_medium=member_android"
                target="_blank"
                rel="noreferrer"
                aria-label="LinkedIn"
              >
                <BriefcaseBusiness />
              </a>
              <a href="#contact" aria-label="GitHub">
                <CodeXml />
              </a>
              <a href="#contact" aria-label="Email">
                <Mail />
              </a>
            </div>
          </div>

          <div className="hero-visual">
            <div className="glow-circle">
              <span>AVM</span>
              <p>Creative Developer</p>
            </div>
          </div>

          <a href="#about" className="scroll-down">
            <ArrowDown /> Scroll to explore
          </a>
        </section>

        <section className="section" id="about">
          <p className="section-label">GET TO KNOW ME</p>
          <h2>About Me</h2>
          <p>
            I'm Arulvinayagamoorthi K, a second-year Computer Science and Engineering student at Rajalakshmi Institute of Technology, passionate about technology, software development, and problem-solving.
            I enjoy exploring new technologies, developing creative ideas, and transforming them into practical projects. My interests include web development, programming, and building solutions that solve real-world problems.
            Through projects like InternPath and C-Friendly, along with hackathon experiences such as SmartStay Hackathon 2.0 (Runner-up) and Freshathon 2.0, I continue to strengthen my technical knowledge and teamwork skills.
            I'm always eager to learn, take on new challenges, and gain practical experience. My goal is to become a skilled software developer and create meaningful solutions through technology.
            Learn. Build. Innovate. Grow.
          </p>
        </section>

        <section className="section" id="skills">
          <p className="section-label">WHAT I WORK WITH</p>
          <h2>My Skills</h2>
          <div className="skill-list">
            {["C Programming", "Python ", "HTML","CSS", "React (Learning)",
              "Communication", "Team Collaboration"].map((skill) => (
              <span className="skill" key={skill}>{skill}</span>
            ))}
          </div>
        </section>

        <section className="section" id="projects">
          <p className="section-label">MY RECENT WORK</p>
          <h2>Projects</h2>
          <div className="project-grid">
            <article className="project-card">
              <h3>InternPath</h3>
              <p>A platform concept to help college students discover
                internships and prepare for career opportunities.</p>
            </article>
            <article className="project-card">
              <h3>C-Friendly</h3>
              <p>A team mini project concept for construction management
                supervision and resource tracking.</p>
            </article>
            <article className="project-card">
              <h3>Activity Planner</h3>
              <p>
                A Freshathon 2.0 project for organizing academic events and
                milestones.
              </p>
            </article>
          </div>
        </section>

        <section className="section" id="achievements">
          <p className="section-label">MY PROGRESS &amp; RECOGNITION</p>
          <h2>Achievements</h2>
          <div className="achievement-grid">
            <article className="achievement-card">
              <span className="achievement-icon" aria-hidden="true">🏆</span>
              <h3>SmartStay Hackathon 2.0</h3>
              <span className="achievement-tag">Runner-up</span>
              <p>
                Secured runner-up position through teamwork, creativity and
                problem-solving.
              </p>
            </article>

            <article className="achievement-card">
              <span className="achievement-icon" aria-hidden="true">💡</span>
              <h3>Freshathon 2.0</h3>
              <span className="achievement-tag">Hackathon Participant</span>
              <p>
                Participated with the project Activity Planner for Academic
                Events and Milestones.
              </p>
            </article>

            <article className="achievement-card uba-achievement-card">
              <button
                className="uba-achievement-trigger"
                type="button"
                onClick={() => {
                  setSelectedUbaEvent(null);
                  setUbaGalleryOpen(true);
                }}
                ref={ubaTriggerRef}
                aria-haspopup="dialog"
                aria-label="Open UBA Club events gallery"
              >
                <span className="achievement-icon" aria-hidden="true"><Camera /></span>
                <span className="uba-achievement-title">UBA Club</span>
                <span className="achievement-tag">Appointed Photographer</span>
                <span className="uba-achievement-description">
                  Capturing memorable moments from UBA Club events and community activities.
                </span>
                <span className="uba-open-hint">Explore events <ArrowRight /></span>
              </button>
            </article>
          </div>
        </section>

        <section className="section" id="contact">
          <p className="section-label">LET'S CONNECT</p>
          <h2>Contact Me</h2>
          <p>Interested in connecting, learning and collaborating?</p>
          <div className="contact-details">
            <a href="tel:8344148636">Phone: 8344148636</a>
            <a href="mailto:arulvinayagamoorthikannan@gmail.com">
              Email: arulvinayagamoorthikannan@gmail.com
            </a>
          </div>
          <a
            className="primary-btn"
            href="https://www.linkedin.com/in/arulvinayagamoorthi-kannan-810a9a384?utm_source=share_via&utm_content=profile&utm_medium=member_android"
            target="_blank"
            rel="noreferrer"
          >
            Connect on LinkedIn
          </a>
        </section>
      </main>

      <footer>
        © 2026 Arulvinayagamoorthi.K Built with React.
      </footer>

      {ubaGalleryOpen && (
        <div
          className="uba-modal-backdrop"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) closeUbaGallery();
          }}
        >
          <section
            className="uba-modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="uba-gallery-title"
          >
            <header className="uba-modal-header">
              <div>
                <p className="uba-modal-eyebrow">UBA CLUB · EVENT PHOTOGRAPHY</p>
                <h2 id="uba-gallery-title">
                  {selectedUbaEvent ? selectedUbaEvent.name : "UBA Events Gallery"}
                </h2>
              </div>
              <button
                className="uba-modal-close"
                type="button"
                onClick={closeUbaGallery}
                aria-label="Close UBA events gallery"
                ref={ubaCloseButtonRef}
              >
                <X />
              </button>
            </header>

            <div className="uba-modal-content">
              {selectedUbaEvent ? (
                <UbaEventDetails
                  event={selectedUbaEvent}
                  onBack={() => setSelectedUbaEvent(null)}
                  onPhotoSelect={(src, alt) => setLightboxPhoto({ src, alt })}
                />
              ) : (
                <div className="uba-view-transition" key="uba-event-list">
                  <p className="uba-gallery-intro">
                    Moments and memories from UBA Club community events.
                  </p>
                  {ubaEvents.length > 0 ? (
                    <div className="uba-event-grid">
                      {ubaEvents.map((event) => (
                        <UbaEventCard
                          key={event.name}
                          event={event}
                          onSelect={setSelectedUbaEvent}
                        />
                      ))}
                    </div>
                  ) : (
                    <p className="uba-gallery-empty">UBA events will appear here soon.</p>
                  )}
                </div>
              )}
            </div>
          </section>

          {lightboxPhoto && (
            <div
              className="uba-lightbox-backdrop"
              role="dialog"
              aria-modal="true"
              aria-label="Photo viewer"
              onMouseDown={(event) => {
                if (event.target === event.currentTarget) setLightboxPhoto(null);
              }}
            >
              <button
                className="uba-lightbox-close"
                type="button"
                onClick={() => setLightboxPhoto(null)}
                aria-label="Close photo viewer"
              >
                <X />
              </button>
              <img src={lightboxPhoto.src} alt={lightboxPhoto.alt} />
            </div>
          )}
        </div>
      )}
    </div>
  );
}

export default App;
