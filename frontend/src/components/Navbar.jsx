import { Link, useNavigate, useLocation } from 'react-router-dom';

export default function Navbar() {
  const navigate = useNavigate();
  const location = useLocation();
  const token = sessionStorage.getItem('token');

  const logout = () => {
    sessionStorage.removeItem('token');
    navigate('/login');
  };

  return (
    <nav className="glass-panel" style={styles.nav}>
      <span style={styles.brand}>
        <span className="text-gradient" style={{ fontSize: '24px' }}>CourseApp</span>
      </span>
      <div style={styles.links}>
        {token ? (
          <>
            <Link to="/courses" style={{...styles.link, color: location.pathname === '/courses' ? '#fff' : 'var(--text-secondary)'}}>Courses</Link>
            <Link to="/my-courses" style={{...styles.link, color: location.pathname === '/my-courses' ? '#fff' : 'var(--text-secondary)'}}>My Courses</Link>
            <button onClick={logout} className="btn btn-danger" style={{ padding: '8px 16px' }}>Logout</button>
          </>
        ) : (
          <>
            <Link to="/login" style={{...styles.link, color: location.pathname === '/login' ? '#fff' : 'var(--text-secondary)'}}>Login</Link>
            <Link to="/register" className="btn btn-primary" style={{ padding: '8px 16px' }}>Register</Link>
          </>
        )}
      </div>
    </nav>
  );
}

const styles = {
  nav: {
    padding: '16px 36px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    margin: '16px 24px',
    borderRadius: '16px',
    position: 'sticky',
    top: '16px',
    zIndex: 100,
  },
  brand: {
    fontWeight: '800',
    letterSpacing: '0.5px',
  },
  links: {
    display: 'flex',
    gap: '28px',
    alignItems: 'center',
  },
  link: {
    fontSize: '15px',
    fontWeight: '500',
    transition: 'color 0.2s',
  },
};
