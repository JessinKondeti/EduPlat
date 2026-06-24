import { useState, useEffect } from 'react';
import { enrollmentAPI } from '../../services/api';
import './StudentPages.css';

const statusBadge = {
  COMPLETED: 'badge-success',
  IN_PROGRESS: 'badge-warning',
  NOT_STARTED: 'badge-info',
};

const statusLabel = {
  COMPLETED: 'Completed',
  IN_PROGRESS: 'In Progress',
  NOT_STARTED: 'Not Started',
};

export default function StudentDashboard() {
  const [dashboard, setDashboard] = useState(null);
  const [enrollments, setEnrollments] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      const [dashRes, enrollRes] = await Promise.all([
        enrollmentAPI.getDashboard(),
        enrollmentAPI.getAll(),
      ]);
      setDashboard(dashRes.data);
      setEnrollments(enrollRes.data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleProgressUpdate = async (enrollmentId, progress) => {
    try {
      const res = await enrollmentAPI.updateProgress(enrollmentId, progress);
      setEnrollments((prev) =>
        prev.map((e) => (e.id === enrollmentId ? res.data : e))
      );
      const dashRes = await enrollmentAPI.getDashboard();
      setDashboard(dashRes.data);
    } catch (err) {
      console.error(err);
    }
  };

  if (loading) return <div className="loading">Loading dashboard...</div>;

  const enrolled = enrollments.filter((e) => e.status !== 'COMPLETED');
  const completed = enrollments.filter((e) => e.status === 'COMPLETED');

  return (
    <div>
      <h1 className="page-title">My Dashboard</h1>
      <p className="page-subtitle">Track your learning progress and course status</p>

      <div className="stats-grid">
        <div className="stat-card">
          <div className="stat-value">{dashboard?.enrolledCount || 0}</div>
          <div className="stat-label">Enrolled Courses</div>
        </div>
        <div className="stat-card stat-success">
          <div className="stat-value">{dashboard?.completedCount || 0}</div>
          <div className="stat-label">Completed</div>
        </div>
        <div className="stat-card stat-warning">
          <div className="stat-value">{dashboard?.inProgressCount || 0}</div>
          <div className="stat-label">In Progress</div>
        </div>
        <div className="stat-card stat-info">
          <div className="stat-value">{dashboard?.notStartedCount || 0}</div>
          <div className="stat-label">Not Started</div>
        </div>
      </div>

      <section className="dashboard-section">
        <h2>Enrolled Courses</h2>
        {enrolled.length === 0 ? (
          <p className="empty-state">No active enrollments. Browse courses to get started!</p>
        ) : (
          <div className="enrollment-list">
            {enrolled.map((enrollment) => (
              <div key={enrollment.id} className="enrollment-item">
                <div className="enrollment-info">
                  <h3>{enrollment.courseTitle}</h3>
                  <span className="badge badge-info">{enrollment.courseCategory}</span>
                  <span className={`badge ${statusBadge[enrollment.status]}`}>
                    {statusLabel[enrollment.status]}
                  </span>
                </div>
                <div className="progress-section">
                  <div className="progress-bar">
                    <div
                      className="progress-fill"
                      style={{ width: `${enrollment.progressPercent}%` }}
                    />
                  </div>
                  <span className="progress-text">{enrollment.progressPercent}%</span>
                  <div className="progress-buttons">
                    {[25, 50, 75, 100].map((p) => (
                      <button
                        key={p}
                        className="btn btn-secondary btn-sm"
                        onClick={() => handleProgressUpdate(enrollment.id, p)}
                      >
                        {p}%
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>

      <section className="dashboard-section">
        <h2>Completed Courses</h2>
        {completed.length === 0 ? (
          <p className="empty-state">No completed courses yet. Keep learning!</p>
        ) : (
          <div className="enrollment-list">
            {completed.map((enrollment) => (
              <div key={enrollment.id} className="enrollment-item completed">
                <div className="enrollment-info">
                  <h3>{enrollment.courseTitle}</h3>
                  <span className="badge badge-success">Completed</span>
                </div>
                <span className="completed-date">
                  Completed: {enrollment.completedAt?.split('T')[0]}
                </span>
              </div>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
