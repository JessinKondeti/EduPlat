import { useState, useEffect } from 'react';
import { courseAPI, enrollmentAPI } from '../../services/api';
import './StudentPages.css';

export default function StudentCourses() {
  const [courses, setCourses] = useState([]);
  const [enrolledIds, setEnrolledIds] = useState(new Set());
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState('');

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      const [coursesRes, enrollmentsRes] = await Promise.all([
        courseAPI.getAll(),
        enrollmentAPI.getAll(),
      ]);
      setCourses(coursesRes.data);
      const ids = new Set(enrollmentsRes.data.map((e) => e.courseId));
      setEnrolledIds(ids);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleEnroll = async (courseId) => {
    try {
      await enrollmentAPI.enroll(courseId);
      setEnrolledIds((prev) => new Set([...prev, courseId]));
      setMessage('Successfully enrolled in course!');
      setTimeout(() => setMessage(''), 3000);
    } catch (err) {
      setMessage(err.response?.data?.error || 'Enrollment failed');
    }
  };

  if (loading) return <div className="loading">Loading courses...</div>;

  return (
    <div>
      <h1 className="page-title">Courses</h1>
      <p className="page-subtitle">Browse and enroll in courses from our expert tutors</p>

      {message && (
        <div className={message.includes('failed') ? 'error-message' : 'success-message'}>
          {message}
        </div>
      )}

      <div className="card-grid">
        {courses.map((course) => (
          <div key={course.id} className="course-card">
            <div className="course-category">{course.category}</div>
            <h3>{course.title}</h3>
            <p className="course-description">{course.description}</p>
            <div className="course-meta">
              <span>Tutor: {course.tutorName}</span>
            </div>
            {enrolledIds.has(course.id) ? (
              <span className="badge badge-success">Enrolled</span>
            ) : (
              <button className="btn btn-primary btn-sm" onClick={() => handleEnroll(course.id)}>
                Enroll Now
              </button>
            )}
          </div>
        ))}
      </div>

      {courses.length === 0 && (
        <p className="empty-state">No courses available yet. Check back soon!</p>
      )}
    </div>
  );
}
