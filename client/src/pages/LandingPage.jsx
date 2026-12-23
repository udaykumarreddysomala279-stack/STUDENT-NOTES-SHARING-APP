import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FiUpload, FiSearch, FiArrowRight, FiStar } from 'react-icons/fi';
import { useAuth } from '../context/AuthContext';
import './LandingPage.css';

const features = [
  { icon: '📤', title: 'Upload & Share', desc: 'Share your notes in PDF or text format, organised by subject and topic for easy discovery.' },
  { icon: '🔍', title: 'Search & Discover', desc: 'Instantly find notes with powerful search and filter by subject, topic, or keyword.' },
  { icon: '❤️', title: 'Like & Save', desc: 'Bookmark notes you love and build your personal study collection for later review.' },
  { icon: '💬', title: 'Discuss & Comment', desc: 'Ask questions, share insights, and collaborate with fellow students on every note.' },
  { icon: '📊', title: 'Track Progress', desc: 'Monitor your uploads, saved notes, and engagement metrics from your dashboard.' },
  { icon: '🛡️', title: 'Quality Moderated', desc: 'Admin review ensures every note meets quality standards before going live.' },
];

const stats = [
  { value: '10,000+', label: 'Notes Shared' },
  { value: '5,000+', label: 'Active Students' },
  { value: '50+', label: 'Subjects' },
  { value: '98%', label: 'Satisfaction' },
];

const LandingPage = () => {
  const { isAuthenticated } = useAuth();

  return (
    <div className="landing">
      {/* ── Hero ── */}
      <section className="hero">
        <div className="container hero-inner">
          {/* Left */}
          <motion.div
            className="hero-left"
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7 }}
          >
            <div className="hero-eyebrow">
              <FiStar size={12} />
              The #1 Student Notes Platform
            </div>

            <h1 className="hero-title">
              Share Knowledge,<br />
              <span className="highlight">Ace Your Exams</span>
            </h1>

            <p className="hero-subtitle">
              A centralised platform where students upload, discover, and discuss quality study notes.
              Stop searching WhatsApp groups — find everything here in seconds.
            </p>

            <div className="hero-cta">
              {isAuthenticated ? (
                <>
                  <Link to="/notes" className="btn btn-primary btn-lg">
                    <FiSearch /> Browse Notes
                  </Link>
                  <Link to="/upload" className="btn btn-secondary btn-lg">
                    <FiUpload /> Upload Notes
                  </Link>
                </>
              ) : (
                <>
                  <Link to="/register" className="btn btn-primary btn-lg">
                    Get Started Free <FiArrowRight />
                  </Link>
                  <Link to="/notes" className="btn btn-secondary btn-lg">
                    <FiSearch /> Browse Notes
                  </Link>
                </>
              )}
            </div>
          </motion.div>

          {/* Right — stacked cards */}
          <div className="hero-right">
            <div className="hero-cards-stack">
              <motion.div
                className="preview-card pc-1"
                initial={{ opacity: 0, y: 30, rotate: -4 }}
                animate={{ opacity: 1, y: 0, rotate: -4 }}
                transition={{ duration: 0.6, delay: 0.3 }}
              >
                <div className="pc-strip" style={{ background: '#1d4ed8' }} />
                <p className="pc-subject" style={{ color: '#1d4ed8' }}>Computer Science</p>
                <p className="pc-title">Data Structures & Algorithms</p>
                <div className="pc-footer"><span>❤️ 45 likes</span><span>💬 12</span></div>
              </motion.div>

              <motion.div
                className="preview-card pc-2"
                initial={{ opacity: 0, y: 30, rotate: 2 }}
                animate={{ opacity: 1, y: 0, rotate: 2 }}
                transition={{ duration: 0.6, delay: 0.45 }}
              >
                <div className="pc-strip" style={{ background: '#d97706' }} />
                <p className="pc-subject" style={{ color: '#d97706' }}>Mathematics</p>
                <p className="pc-title">Calculus Integration Guide</p>
                <div className="pc-footer"><span>❤️ 62 likes</span><span>💬 18</span></div>
              </motion.div>

              <motion.div
                className="preview-card pc-3"
                initial={{ opacity: 0, y: 30, rotate: -1 }}
                animate={{ opacity: 1, y: 0, rotate: -1 }}
                transition={{ duration: 0.6, delay: 0.6 }}
              >
                <div className="pc-strip" style={{ background: '#15803d' }} />
                <p className="pc-subject" style={{ color: '#15803d' }}>Data Science</p>
                <p className="pc-title">Machine Learning Fundamentals</p>
                <div className="pc-footer"><span>❤️ 89 likes</span><span>💬 31</span></div>
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* ── Stats Strip ── */}
      <section className="stats-strip">
        <div className="container stats-inner">
          {stats.map((s, i) => (
            <motion.div
              key={s.label}
              className="stat-item"
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
            >
              <div className="stat-value">{s.value}</div>
              <div className="stat-label">{s.label}</div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* ── Features ── */}
      <section className="features-section">
        <div className="container">
          <motion.div
            className="section-header"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2>Everything You Need to Study Better</h2>
            <p>Powerful features designed by students, for students</p>
          </motion.div>
          <div className="features-grid">
            {features.map((f, i) => (
              <motion.div
                key={f.title}
                className="feature-card"
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08 }}
              >
                <div className="feature-icon-wrap">{f.icon}</div>
                <h3>{f.title}</h3>
                <p>{f.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── How It Works ── */}
      <section className="how-section">
        <div className="container">
          <motion.div
            className="section-header"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2>How It Works</h2>
            <p>Three simple steps to start learning smarter</p>
          </motion.div>
          <div className="steps-timeline">
            {[
              { num: '01', icon: '👤', title: 'Create Account', desc: 'Sign up for free in seconds — no credit card required.' },
              { num: '02', icon: '📚', title: 'Browse or Upload', desc: 'Search for notes by subject, or share your own study materials.' },
              { num: '03', icon: '🚀', title: 'Learn & Interact', desc: 'Like, save, and comment on notes to collaborate with peers.' },
            ].map((step, i) => (
              <motion.div
                key={step.num}
                className="step-item"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.15 }}
              >
                <div className="step-num">{step.num}</div>
                <div className="step-icon">{step.icon}</div>
                <h3>{step.title}</h3>
                <p>{step.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA ── */}
      <section className="cta-section">
        <div className="container">
          <motion.div
            className="cta-banner"
            initial={{ opacity: 0, scale: 0.97 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
          >
            <div>
              <h2>Ready to Transform Your Study Game?</h2>
              <p>Join thousands of students already sharing and discovering quality notes.</p>
              <div style={{ marginTop: '1.5rem' }}>
                {!isAuthenticated ? (
                  <Link to="/register" className="btn btn-primary btn-lg">
                    Start for Free <FiArrowRight />
                  </Link>
                ) : (
                  <Link to="/notes" className="btn btn-primary btn-lg">
                    <FiSearch /> Explore Notes
                  </Link>
                )}
              </div>
            </div>
            <div className="cta-decoration">🎓</div>
          </motion.div>
        </div>
      </section>

      {/* ── Footer ── */}
      <footer className="footer">
        <div className="container footer-inner">
          <div className="footer-logo">
            <span>📖</span>
            <span className="logo-text">Scholar<span className="logo-accent">Hub</span></span>
          </div>
          <p className="footer-copy">© 2024 ScholarHub. Built for students, by students.</p>
        </div>
      </footer>
    </div>
  );
};

export default LandingPage;
