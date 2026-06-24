import { useState, useEffect } from 'react';
import { mockInterviewAPI } from '../../services/api';
import './StudentPages.css';

export default function StudentMockInterviews() {
  const [interviews, setInterviews] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    mockInterviewAPI.getAll()
      .then((res) => setInterviews(res.data))
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <div className="loading">Loading mock interviews...</div>;

  return (
    <div>
      <h1 className="page-title">Mock Interviews</h1>
      <p className="page-subtitle">Prepare for real job interviews with practice sessions</p>

      <div className="card-grid">
        {interviews.map((interview) => (
          <div key={interview.id} className="mock-card">
            <div className="mock-header">
              <span className="badge badge-info">{interview.category}</span>
              <span className={`badge ${interview.difficulty === 'Hard' ? 'badge-danger' : 'badge-warning'}`}>
                {interview.difficulty}
              </span>
            </div>
            <h3>{interview.title}</h3>
            <p>{interview.description}</p>
            <div className="mock-meta">
              <span>⏱ {interview.durationMinutes} min</span>
            </div>
            <button className="btn btn-primary btn-sm">Start Interview</button>
          </div>
        ))}
      </div>

      {interviews.length === 0 && (
        <p className="empty-state">No mock interviews available yet.</p>
      )}
    </div>
  );
}
