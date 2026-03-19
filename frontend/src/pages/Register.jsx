import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import api from '../api/axios';

export default function Register() {
  const navigate = useNavigate();
  const [form, setForm] = useState({ name: '', email: '', password: '' });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    try {
      await api.post('/auth/register', form);
      navigate('/login');
    } catch (err) {
      setError('Registration failed. Email may already be in use.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={styles.container}>
      <div className="glass-card animate-fade-in" style={styles.card}>
        <div style={{ textAlign: 'center', marginBottom: '32px' }}>
          <h2 className="text-gradient" style={styles.title}>Create Account</h2>
          <p style={styles.subtitle}>Join us and start your learning journey</p>
        </div>
        
        <form onSubmit={handleSubmit} style={styles.form}>
          <div className="stagger-1 animate-fade-in" style={styles.field}>
            <label style={styles.label}>Full Name</label>
            <input
              type="text"
              name="name"
              value={form.name}
              onChange={handleChange}
              placeholder="John Doe"
              required
              className="input-glass"
            />
          </div>
          <div className="stagger-2 animate-fade-in" style={styles.field}>
            <label style={styles.label}>Email Address</label>
            <input
              type="email"
              name="email"
              value={form.email}
              onChange={handleChange}
              placeholder="name@example.com"
              required
              className="input-glass"
            />
          </div>
          <div className="stagger-3 animate-fade-in" style={styles.field}>
            <label style={styles.label}>Password</label>
            <input
              type="password"
              name="password"
              value={form.password}
              onChange={handleChange}
              placeholder="••••••••"
              required
              className="input-glass"
            />
          </div>
          
          {error && <div className="stagger-4 animate-fade-in" style={styles.error}>{error}</div>}
          
          <button type="submit" className="btn btn-primary stagger-4 animate-fade-in" disabled={loading} style={{ marginTop: '12px' }}>
            {loading ? 'Creating Account...' : 'Sign Up'}
          </button>
        </form>
        
        <p className="stagger-5 animate-fade-in" style={styles.link}>
          Already have an account?{' '}
          <Link to="/login" style={styles.linkText}>Sign in</Link>
        </p>
      </div>
    </div>
  );
}

const styles = {
  container: {
    minHeight: 'calc(100vh - 100px)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    padding: '24px',
  },
  card: {
    padding: '48px 40px',
    width: '100%',
    maxWidth: '440px',
  },
  title: {
    fontSize: '32px',
    fontWeight: '800',
    marginBottom: '8px',
  },
  subtitle: {
    fontSize: '15px',
    color: 'var(--text-secondary)',
  },
  form: {
    display: 'flex',
    flexDirection: 'column',
    gap: '20px',
  },
  field: {
    display: 'flex',
    flexDirection: 'column',
    gap: '8px',
  },
  label: {
    fontSize: '13px',
    fontWeight: '600',
    color: 'var(--text-secondary)',
    textTransform: 'uppercase',
    letterSpacing: '0.5px',
  },
  error: {
    color: '#fb7185',
    fontSize: '14px',
    background: 'rgba(244, 63, 94, 0.1)',
    border: '1px solid rgba(244, 63, 94, 0.2)',
    padding: '12px 16px',
    borderRadius: 'var(--radius-sm)',
  },
  link: {
    textAlign: 'center',
    marginTop: '32px',
    fontSize: '14px',
    color: 'var(--text-secondary)',
  },
  linkText: {
    color: 'var(--primary)',
    fontWeight: '600',
    textDecoration: 'none',
  },
};
