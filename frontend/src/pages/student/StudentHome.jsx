import { useAuth } from '../../context/AuthContext';
import { Link } from 'react-router-dom';
import './StudentPages.css';

export default function StudentHome() {
  const { user } = useAuth();

  const features = [
    {
      title: 'Browse Courses',
      description: 'Explore a wide range of courses from expert tutors.',
      link: '/student/courses',
      icon: '📖',
      color: '#4f46e5',
    },
    {
      title: 'Mock Tests',
      description: 'Practice with timed assessments to test your knowledge.',
      link: '/student/mock-tests',
      icon: '📝',
      color: '#0ea5e9',
    },
    {
      title: 'Mock Interviews',
      description: 'Prepare for job interviews with realistic mock sessions.',
      link: '/student/mock-interviews',
      icon: '🎯',
      color: '#10b981',
    },
    {
      title: 'My Dashboard',
      description: 'Track enrolled courses, progress, and completions.',
      link: '/student/dashboard',
      icon: '📊',
      color: '#f59e0b',
    },
  ];

  return (
    <div>
      <div className="hero-section">
        <h1 className="page-title">Welcome, {user?.fullName}!</h1>
        <p className="page-subtitle">
          Your learning journey starts here. Explore courses, take mock tests, and ace your interviews.
        </p>
      </div>

      <div className="feature-grid">
        {features.map((feature) => (
          <Link key={feature.title} to={feature.link} className="feature-card">
            <div className="feature-icon" style={{ background: feature.color }}>
              {feature.icon}
            </div>
            <h3>{feature.title}</h3>
            <p>{feature.description}</p>
          </Link>
        ))}
      </div>
    </div>
  );
}
