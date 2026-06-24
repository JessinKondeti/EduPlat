import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import './Navbar.css';

export default function Navbar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const studentLinks = [
    { to: '/student/home', label: 'Home' },
    { to: '/student/courses', label: 'Courses' },
    { to: '/student/mock-tests', label: 'Mock Tests' },
    { to: '/student/mock-interviews', label: 'Mock Interviews' },
    { to: '/student/dashboard', label: 'Dashboard' },
  ];

  const tutorLinks = [
    { to: '/tutor/dashboard', label: 'Dashboard' },
    { to: '/tutor/courses', label: 'My Courses' },
  ];

  const adminLinks = [
    { to: '/admin/dashboard', label: 'Dashboard' },
  ];

  const links =
    user?.role === 'STUDENT'
      ? studentLinks
      : user?.role === 'TUTOR'
        ? tutorLinks
        : adminLinks;

  return (
    <nav className="navbar">
      <div className="navbar-container">
        <Link to="/" className="navbar-brand">
          <span className="brand-icon">📚</span>
          EduPlat
        </Link>

        {user && (
          <div className="navbar-links">
            {links.map((link) => (
              <Link key={link.to} to={link.to} className="nav-link">
                {link.label}
              </Link>
            ))}
          </div>
        )}

        <div className="navbar-actions">
          {user ? (
            <>
              <span className="user-info">
                {user.fullName}
                <span className="role-badge">{user.role}</span>
              </span>
              <button className="btn btn-secondary btn-sm" onClick={handleLogout}>
                Logout
              </button>
            </>
          ) : (
            <>
              <Link to="/login" className="btn btn-secondary btn-sm">Login</Link>
              <Link to="/register" className="btn btn-primary btn-sm">Register</Link>
            </>
          )}
        </div>
      </div>
    </nav>
  );
}
