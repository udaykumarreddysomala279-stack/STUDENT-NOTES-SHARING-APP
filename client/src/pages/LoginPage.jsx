import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FiMail, FiLock, FiEye, FiEyeOff } from 'react-icons/fi';
import { useAuth } from '../context/AuthContext';
import toast from 'react-hot-toast';
import './AuthPages.css';

const LoginPage = () => {
  const { login } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({ email: '', password: '' });
  const [showPass, setShowPass] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      await login(form.email, form.password);
      toast.success('Welcome back! 🎉');
      navigate('/notes');
    } catch (err) {
      toast.error(err.response?.data?.message || 'Login failed');
    }
    setLoading(false);
  };

  return (
    <div className="auth-page">
      {/* Left illustration panel */}
      <div className="auth-panel-left">
        <div className="auth-panel-illustration">📖</div>
        <h2>Welcome Back, Scholar</h2>
        <p>Sign in to access thousands of quality study notes shared by your peers.</p>
        <div className="auth-features">
          {[
            { icon: '📚', text: '10,000+ notes across 50+ subjects' },
            { icon: '❤️', text: 'Like and save notes for later' },
            { icon: '💬', text: 'Discuss and collaborate with peers' },
            { icon: '📊', text: 'Track your uploads and engagement' },
          ].map((f, i) => (
            <div key={i} className="auth-feature-item">
              <span className="feat-icon">{f.icon}</span>
              <span>{f.text}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Right form panel */}
      <div className="auth-panel-right">
        <motion.div
          className="auth-form-box"
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5 }}
        >
          <Link to="/" className="auth-logo">
            <span>📖</span>
            <span className="logo-text" style={{ fontFamily: 'Playfair Display, serif', fontSize: '1.1rem', color: 'var(--ink)' }}>
              Scholar<span style={{ color: 'var(--amber)' }}>Hub</span>
            </span>
          </Link>

          <div className="auth-form-header">
            <h1>Sign In</h1>
            <p>Access your notes, saved collections, and dashboard.</p>
          </div>

          <form onSubmit={handleSubmit}>
            <div className="form-group">
              <label className="form-label">Email Address</label>
              <div className="input-field-wrap">
                <FiMail className="input-icon" />
                <input
                  type="email"
                  className="form-input input-with-icon"
                  placeholder="your@email.com"
                  value={form.email}
                  onChange={e => setForm({ ...form, email: e.target.value })}
                  required
                  id="login-email"
                />
              </div>
            </div>
            <div className="form-group">
              <label className="form-label">Password</label>
              <div className="input-field-wrap">
                <FiLock className="input-icon" />
                <input
                  type={showPass ? 'text' : 'password'}
                  className="form-input input-with-icon input-with-toggle"
                  placeholder="Enter your password"
                  value={form.password}
                  onChange={e => setForm({ ...form, password: e.target.value })}
                  required
                  id="login-password"
                />
                <button type="button" className="pass-toggle" onClick={() => setShowPass(!showPass)}>
                  {showPass ? <FiEyeOff /> : <FiEye />}
                </button>
              </div>
            </div>

            <button
              type="submit"
              className="btn btn-primary"
              style={{ width: '100%', padding: '0.8rem', marginTop: '0.5rem', fontSize: '0.95rem' }}
              disabled={loading}
              id="login-submit"
            >
              {loading
                ? <span className="spinner" style={{ width: '20px', height: '20px', borderWidth: '2px' }} />
                : 'Sign In'
              }
            </button>
          </form>

          <div className="auth-divider"><span>Quick Access</span></div>

          <div className="demo-creds">
            <div className="demo-item" onClick={() => setForm({ email: 'alice@student.com', password: 'student123' })}>
              <span>👩‍🎓</span>
              <div>
                <strong>Student Demo</strong>
                <p>alice@student.com</p>
              </div>
            </div>
            <div className="demo-item" onClick={() => setForm({ email: 'admin@notesapp.com', password: 'admin123' })}>
              <span>🛡️</span>
              <div>
                <strong>Admin Demo</strong>
                <p>admin@notesapp.com</p>
              </div>
            </div>
          </div>

          <p className="auth-switch">
            Don't have an account? <Link to="/register">Create one free</Link>
          </p>
        </motion.div>
      </div>
    </div>
  );
};

export default LoginPage;
