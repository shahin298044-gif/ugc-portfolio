'use client';

import { portfolioData } from '@/data/portfolio';

export default function Home() {
  const data = portfolioData;

  const whatsappLink = `https://wa.me/${data.whatsapp}?text=${encodeURIComponent(
    "Hi! I'm interested in your UGC video services."
  )}`;
  const emailLink = `mailto:${data.email}?subject=${encodeURIComponent(
    'UGC Video Service Inquiry'
  )}`;

  return (
    <>
      {/* ============ NAVBAR ============ */}
      <nav className="navbar">
        <div className="container navbar-inner">
          <a href="#home" className="logo">
            {data.name}
          </a>
          <ul className="nav-links">
            <li><a href="#home">Home</a></li>
            <li><a href="#services">Services</a></li>
            <li><a href="#works">My Work</a></li>
            <li><a href="#reviews">Reviews</a></li>
            <li>
              <a href="#contact" className="nav-cta">Hire Me 🚀</a>
            </li>
          </ul>
        </div>
      </nav>

      {/* ============ HERO ============ */}
      <section id="home" className="hero">
        <div className="container">
          <div className="hero-grid">
            <div>
              <span className="hero-badge">✨ Available for New Projects</span>
              <h1>
                Hi, I'm <span className="gradient-text">{data.name}</span>
                <br />
                {data.title}
              </h1>
              <p className="hero-tagline">{data.tagline}</p>
              <p className="hero-desc">{data.description}</p>
              <div className="hero-buttons">
                <a href="#works" className="btn-primary">
                  🎬 See My Work
                </a>
                <a href="#contact" className="btn-secondary">
                  💬 Let's Talk
                </a>
              </div>
              <div className="hero-stats">
                {data.stats.map((stat, i) => (
                  <div key={i} className="stat-item">
                    <div className="stat-number">{stat.number}</div>
                    <div className="stat-label">{stat.label}</div>
                  </div>
                ))}
              </div>
            </div>
            <div className="hero-image-wrap">
              <img
                src={data.profileImage}
                alt={data.name}
                className="hero-image"
                onError={(e) => {
                  e.target.style.display = 'none';
                }}
              />
            </div>
          </div>
        </div>
      </section>

      {/* ============ SERVICES ============ */}
      <section id="services" className="section section-alt">
        <div className="container">
          <h2 className="section-title">
            What I <span className="highlight">Do</span> 🎯
          </h2>
          <p className="section-subtitle">
            I create real, engaging content for brands that actually drives sales
          </p>
          <div className="services-grid">
            {data.services.map((service, i) => (
              <div key={i} className="service-card">
                <div className="service-icon">{service.icon}</div>
                <h3>{service.title}</h3>
                <p>{service.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ============ WORKS ============ */}
      <section id="works" className="section">
        <div className="container">
          <h2 className="section-title">
            My <span className="highlight">Work</span> 🎬
          </h2>
          <p className="section-subtitle">
            A selection of UGC videos and ad content I've created — take a look!
          </p>

          <div className="works-grid">
            {data.works.map((work) => (
              <div key={work.id} className="work-card">
                <div className="work-media">
                  {work.type === 'video' ? (
                    <video
                      src={work.src}
                      poster={work.poster}
                      controls
                      preload="metadata"
                      playsInline
                    />
                  ) : (
                    <img src={work.src} alt={work.title} loading="lazy" />
                  )}
                </div>
                <div className="work-info">
                  <h3>{work.title}</h3>
                  <p>{work.description}</p>
                </div>
              </div>
            ))}
          </div>

          {data.works.length === 0 && (
            <p style={{ textAlign: 'center', color: '#6b7280', padding: '40px' }}>
              No work yet.
            </p>
          )}
        </div>
      </section>

      {/* ============ TESTIMONIALS ============ */}
      <section id="reviews" className="section section-alt">
        <div className="container">
          <h2 className="section-title">
            Client <span className="highlight">Reviews</span> ⭐
          </h2>
          <p className="section-subtitle">
            What my clients say about working with me
          </p>
          <div className="testimonials-grid">
            {data.testimonials.map((t, i) => (
              <div key={i} className="testimonial-card">
                <div className="testimonial-stars">★★★★★</div>
                <p className="testimonial-text">"{t.text}"</p>
                <div className="testimonial-author">{t.name}</div>
                <div className="testimonial-role">{t.role}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ============ CONTACT ============ */}
      <section id="contact" className="section">
        <div className="container">
          <div className="contact-box">
            <h2>Let's Work Together! 🚀</h2>
            <p>
              Want great UGC videos for your brand? Get in touch today —
              I usually reply within 24 hours.
            </p>
            <div className="contact-buttons">
              <a
                href={whatsappLink}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-whatsapp"
              >
                💬 WhatsApp: {data.whatsappDisplay}
              </a>
              <a href={emailLink} className="btn-email">
                ✉️ Email: {data.email}
              </a>
            </div>
            <p style={{ marginTop: '28px', fontSize: '0.9rem', color: '#9ca3af' }}>
              📍 {data.location}
            </p>
          </div>
        </div>
      </section>

      {/* ============ FOOTER ============ */}
      <footer className="footer">
        <div className="container">
          <p>
            © {new Date().getFullYear()} {data.name} — {data.title}. Made with ❤️ in Bangladesh
          </p>
        </div>
      </footer>
    </>
  );
}
