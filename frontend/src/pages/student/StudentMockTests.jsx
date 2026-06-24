import { useState, useEffect } from 'react';
import { mockTestAPI } from '../../services/api';
import './StudentPages.css';

export default function StudentMockTests() {
  const [tests, setTests] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    mockTestAPI.getAll()
      .then((res) => setTests(res.data))
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <div className="loading">Loading mock tests...</div>;

  return (
    <div>
      <h1 className="page-title">Mock Tests</h1>
      <p className="page-subtitle">Practice with timed assessments to sharpen your skills</p>

      <div className="card-grid">
        {tests.map((test) => (
          <div key={test.id} className="mock-card">
            <div className="mock-header">
              <span className="badge badge-info">{test.category}</span>
              <span className={`badge ${test.difficulty === 'Hard' ? 'badge-danger' : 'badge-warning'}`}>
                {test.difficulty}
              </span>
            </div>
            <h3>{test.title}</h3>
            <p>{test.description}</p>
            <div className="mock-meta">
              <span>⏱ {test.durationMinutes} min</span>
              <span>📋 {test.totalQuestions} questions</span>
            </div>
            <button className="btn btn-primary btn-sm">Start Test</button>
          </div>
        ))}
      </div>

      {tests.length === 0 && (
        <p className="empty-state">No mock tests available yet.</p>
      )}
    </div>
  );
}
