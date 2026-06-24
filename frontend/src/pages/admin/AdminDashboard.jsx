import { useState, useEffect } from 'react';
import { adminAPI } from '../../services/api';
import './AdminPages.css';

export default function AdminDashboard() {
  const [students, setStudents] = useState([]);
  const [tutors, setTutors] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [error, setError] = useState('');
  const [form, setForm] = useState({
    email: '', password: '', fullName: '', role: 'STUDENT',
  });

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      const [studentsRes, tutorsRes] = await Promise.all([
        adminAPI.getStudents(),
        adminAPI.getTutors(),
      ]);
      setStudents(studentsRes.data);
      setTutors(tutorsRes.data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id, type) => {
    if (!confirm(`Delete this ${type}?`)) return;
    try {
      await adminAPI.deleteUser(id);
      if (type === 'student') {
        setStudents((prev) => prev.filter((s) => s.id !== id));
      } else {
        setTutors((prev) => prev.filter((t) => t.id !== id));
      }
    } catch (err) {
      setError(err.response?.data?.error || 'Delete failed');
    }
  };

  const handleCreate = async (e) => {
    e.preventDefault();
    try {
      const res = await adminAPI.createUser(form);
      if (form.role === 'STUDENT') {
        setStudents((prev) => [...prev, res.data]);
      } else {
        setTutors((prev) => [...prev, res.data]);
      }
      setShowModal(false);
      setForm({ email: '', password: '', fullName: '', role: 'STUDENT' });
    } catch (err) {
      setError(err.response?.data?.error || 'Create failed');
    }
  };

  if (loading) return <div className="loading">Loading...</div>;

  return (
    <div>
      <div className="page-header">
        <div>
          <h1 className="page-title">Admin Dashboard</h1>
          <p className="page-subtitle">Manage students and tutors on the platform</p>
        </div>
        <button className="btn btn-primary" onClick={() => { setShowModal(true); setError(''); }}>
          + Add User
        </button>
      </div>

      {error && <div className="error-message">{error}</div>}

      <div className="admin-stats">
        <div className="stat-card">
          <div className="stat-value">{students.length}</div>
          <div className="stat-label">Students</div>
        </div>
        <div className="stat-card">
          <div className="stat-value">{tutors.length}</div>
          <div className="stat-label">Tutors</div>
        </div>
      </div>

      <section className="admin-section">
        <h2>Students</h2>
        {students.length === 0 ? (
          <p className="empty-state">No students registered.</p>
        ) : (
          <table className="admin-table">
            <thead>
              <tr>
                <th>Name</th>
                <th>Email</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {students.map((student) => (
                <tr key={student.id}>
                  <td>{student.fullName}</td>
                  <td>{student.email}</td>
                  <td>
                    <span className={`badge ${student.active ? 'badge-success' : 'badge-danger'}`}>
                      {student.active ? 'Active' : 'Inactive'}
                    </span>
                  </td>
                  <td>
                    <button className="btn btn-danger btn-sm" onClick={() => handleDelete(student.id, 'student')}>
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </section>

      <section className="admin-section">
        <h2>Tutors</h2>
        {tutors.length === 0 ? (
          <p className="empty-state">No tutors registered.</p>
        ) : (
          <table className="admin-table">
            <thead>
              <tr>
                <th>Name</th>
                <th>Email</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {tutors.map((tutor) => (
                <tr key={tutor.id}>
                  <td>{tutor.fullName}</td>
                  <td>{tutor.email}</td>
                  <td>
                    <span className={`badge ${tutor.active ? 'badge-success' : 'badge-danger'}`}>
                      {tutor.active ? 'Active' : 'Inactive'}
                    </span>
                  </td>
                  <td>
                    <button className="btn btn-danger btn-sm" onClick={() => handleDelete(tutor.id, 'tutor')}>
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </section>

      {showModal && (
        <div className="modal-overlay" onClick={() => setShowModal(false)}>
          <div className="modal" onClick={(e) => e.stopPropagation()}>
            <h2>Add User</h2>
            <form onSubmit={handleCreate}>
              <div className="form-group">
                <label>Full Name</label>
                <input value={form.fullName} onChange={(e) => setForm({ ...form, fullName: e.target.value })} required />
              </div>
              <div className="form-group">
                <label>Email</label>
                <input type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} required />
              </div>
              <div className="form-group">
                <label>Password</label>
                <input type="password" value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} required minLength={6} />
              </div>
              <div className="form-group">
                <label>Role</label>
                <select value={form.role} onChange={(e) => setForm({ ...form, role: e.target.value })}>
                  <option value="STUDENT">Student</option>
                  <option value="TUTOR">Tutor</option>
                </select>
              </div>
              <div className="modal-actions">
                <button type="button" className="btn btn-secondary" onClick={() => setShowModal(false)}>Cancel</button>
                <button type="submit" className="btn btn-primary">Create</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
