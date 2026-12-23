import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FiUser, FiMail, FiLock, FiEye, FiEyeOff } from 'react-icons/fi';
import { useAuth } from '../context/AuthContext';
import toast from 'react-hot-toast';
import './AuthPages.css';

const RegisterPage = () => {
  const { register } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({ name: '', email: '', password: '', confirm: '' });
  const [showPass, setShowPass] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (form.password !== form.confirm) return toast.error('Passwords do not match');
    if (form.password.length < 6) return toast.error('Password must be at least 6 characters');
    setLoading(true);
    try {
      await register(form.name, form.email, form.password);
      toast.success('Account created! Welcome 🎉');
      navigate('/notes');
    } catch (err) {
      toast.error(err.response?.data?.message || 'Registration failed');
    }
    setLoading(false);
  };

  return (
    <div className="auth-page">
      {/* Left illustration panel */}
      <div className="auth-panel-left">
        <div className="auth-panel-illustration">🎓</div>
        <h2>Join ScholarHub Today</h2>
        <p>Create your free account and become part of a thriving student knowledge community.</p>
        <div className="auth-features">
          {[
            { icon: '🆓', text: 'Completely free — always' },
            { icon: '📤', text: 'Upload and share your notes' },
            { icon: '🔍', text: 'Discover notes by any subject' },
            { icon: '🛡️', text: 'Quality-moderated content only' },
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
            <h1>Create Account</h1>
            <p>Join thousands of students sharing knowledge every day.</p>
          </div>

          <form onSubmit={handleSubmit}>
            <div className="form-group">
              <label className="form-label">Full Name</label>
              <div className="input-field-wrap">
                <FiUser className="input-icon" />
                <input
                  type="text"
                  className="form-input input-with-icon"
                  placeholder="Your full name"
                  value={form.name}
                  onChange={e => setForm({ ...form, name: e.target.value })}
                  required
                  id="register-name"
                />
              </div>
            </div>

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
                  id="register-email"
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
                  placeholder="Min. 6 characters"
                  value={form.password}
                  onChange={e => setForm({ ...form, password: e.target.value })}
                  required
                  id="register-password"
                />
                <button type="button" className="pass-toggle" onClick={() => setShowPass(!showPass)}>
                  {showPass ? <FiEyeOff /> : <FiEye />}
                </button>
              </div>
            </div>

            <div className="form-group">
              <label className="form-label">Confirm Password</label>
              <div className="input-field-wrap">
                <FiLock className="input-icon" />
                <input
                  type={showPass ? 'text' : 'password'}
                  className="form-input input-with-icon"
                  placeholder="Repeat your password"
                  value={form.confirm}
                  onChange={e => setForm({ ...form, confirm: e.target.value })}
                  required
                  id="register-confirm"
                />
              </div>
            </div>

            <button
              type="submit"
              className="btn btn-primary"
              style={{ width: '100%', padding: '0.8rem', marginTop: '0.5rem', fontSize: '0.95rem' }}
              disabled={loading}
              id="register-submit"
            >
              {loading
                ? <span className="spinner" style={{ width: '20px', height: '20px', borderWidth: '2px' }} />
                : 'Create Account'
              }
            </button>
          </form>

          <p className="auth-switch">
            Already have an account? <Link to="/login">Sign in</Link>
          </p>
        </motion.div>
      </div>
    </div>
  );
};

export default RegisterPage;
