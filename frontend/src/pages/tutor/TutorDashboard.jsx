import { useAuth } from '../../context/AuthContext';
import { Link } from 'react-router-dom';
import './TutorPages.css';

export default function TutorDashboard() {
  const { user } = useAuth();

  return (
    <div>
      <h1 className="page-title">Tutor Dashboard</h1>
      <p className="page-subtitle">Welcome back, {user?.fullName}! Manage your courses and videos.</p>

      <div className="tutor-actions">
        <Link to="/tutor/courses" className="tutor-action-card">
          <div className="action-icon">📚</div>
          <h3>Manage Courses</h3>
          <p>Create, update, and delete your tutoring courses</p>
        </Link>
        <div className="tutor-action-card info-card">
          <div className="action-icon">🎬</div>
          <h3>Course Videos</h3>
          <p>Add, update, and remove tutoring videos from your courses</p>
        </div>
      </div>
    </div>
  );
}
