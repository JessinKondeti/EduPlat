import { useState, useEffect } from 'react';
import { courseAPI, videoAPI } from '../../services/api';
import './TutorPages.css';

export default function TutorCourses() {
  const [courses, setCourses] = useState([]);
  const [selectedCourse, setSelectedCourse] = useState(null);
  const [videos, setVideos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showCourseModal, setShowCourseModal] = useState(false);
  const [showVideoModal, setShowVideoModal] = useState(false);
  const [editingCourse, setEditingCourse] = useState(null);
  const [editingVideo, setEditingVideo] = useState(null);
  const [error, setError] = useState('');

  const [courseForm, setCourseForm] = useState({ title: '', description: '', category: '' });
  const [videoForm, setVideoForm] = useState({
    title: '', videoUrl: '', description: '', durationMinutes: 30,
  });

  useEffect(() => {
    loadCourses();
  }, []);

  const loadCourses = async () => {
    try {
      const res = await courseAPI.getMy();
      setCourses(res.data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const loadVideos = async (courseId) => {
    try {
      const res = await videoAPI.getByCourse(courseId);
      setVideos(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  const selectCourse = (course) => {
    setSelectedCourse(course);
    loadVideos(course.id);
  };

  const openCourseModal = (course = null) => {
    setEditingCourse(course);
    setCourseForm(
      course
        ? { title: course.title, description: course.description, category: course.category }
        : { title: '', description: '', category: '' }
    );
    setShowCourseModal(true);
    setError('');
  };

  const openVideoModal = (video = null) => {
    setEditingVideo(video);
    setVideoForm(
      video
        ? {
            title: video.title,
            videoUrl: video.videoUrl,
            description: video.description,
            durationMinutes: video.durationMinutes || 30,
          }
        : { title: '', videoUrl: '', description: '', durationMinutes: 30 }
    );
    setShowVideoModal(true);
    setError('');
  };

  const handleCourseSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editingCourse) {
        const res = await courseAPI.update(editingCourse.id, courseForm);
        setCourses((prev) => prev.map((c) => (c.id === editingCourse.id ? res.data : c)));
        if (selectedCourse?.id === editingCourse.id) setSelectedCourse(res.data);
      } else {
        const res = await courseAPI.create(courseForm);
        setCourses((prev) => [...prev, res.data]);
      }
      setShowCourseModal(false);
    } catch (err) {
      setError(err.response?.data?.error || 'Failed to save course');
    }
  };

  const handleDeleteCourse = async (id) => {
    if (!confirm('Delete this course and all its videos?')) return;
    try {
      await courseAPI.delete(id);
      setCourses((prev) => prev.filter((c) => c.id !== id));
      if (selectedCourse?.id === id) {
        setSelectedCourse(null);
        setVideos([]);
      }
    } catch (err) {
      setError(err.response?.data?.error || 'Failed to delete course');
    }
  };

  const handleVideoSubmit = async (e) => {
    e.preventDefault();
    if (!selectedCourse) return;
    try {
      const data = { ...videoForm, courseId: selectedCourse.id };
      if (editingVideo) {
        const res = await videoAPI.update(editingVideo.id, data);
        setVideos((prev) => prev.map((v) => (v.id === editingVideo.id ? res.data : v)));
      } else {
        const res = await videoAPI.create(data);
        setVideos((prev) => [...prev, res.data]);
      }
      setShowVideoModal(false);
    } catch (err) {
      setError(err.response?.data?.error || 'Failed to save video');
    }
  };

  const handleDeleteVideo = async (id) => {
    if (!confirm('Delete this video?')) return;
    try {
      await videoAPI.delete(id);
      setVideos((prev) => prev.filter((v) => v.id !== id));
    } catch (err) {
      setError(err.response?.data?.error || 'Failed to delete video');
    }
  };

  if (loading) return <div className="loading">Loading courses...</div>;

  return (
    <div>
      <div className="page-header">
        <div>
          <h1 className="page-title">My Courses</h1>
          <p className="page-subtitle">Manage your courses and tutoring videos</p>
        </div>
        <button className="btn btn-primary" onClick={() => openCourseModal()}>
          + Add Course
        </button>
      </div>

      {error && <div className="error-message">{error}</div>}

      <div className="tutor-layout">
        <div className="course-sidebar">
          <h3>Your Courses</h3>
          {courses.length === 0 ? (
            <p className="empty-sidebar">No courses yet. Create one!</p>
          ) : (
            courses.map((course) => (
              <div
                key={course.id}
                className={`sidebar-course ${selectedCourse?.id === course.id ? 'active' : ''}`}
                onClick={() => selectCourse(course)}
              >
                <div className="sidebar-course-title">{course.title}</div>
                <div className="sidebar-course-actions">
                  <button className="btn btn-secondary btn-sm" onClick={(e) => {
                    e.stopPropagation();
                    openCourseModal(course);
                  }}>Edit</button>
                  <button className="btn btn-danger btn-sm" onClick={(e) => {
                    e.stopPropagation();
                    handleDeleteCourse(course.id);
                  }}>Delete</button>
                </div>
              </div>
            ))
          )}
        </div>

        <div className="video-panel">
          {selectedCourse ? (
            <>
              <div className="video-panel-header">
                <h2>{selectedCourse.title}</h2>
                <button className="btn btn-primary btn-sm" onClick={() => openVideoModal()}>
                  + Add Video
                </button>
              </div>
              <p className="course-desc">{selectedCourse.description}</p>

              {videos.length === 0 ? (
                <p className="empty-state">No videos yet. Add your first tutoring video!</p>
              ) : (
                <div className="video-list">
                  {videos.map((video) => (
                    <div key={video.id} className="video-item">
                      <div className="video-info">
                        <h4>{video.title}</h4>
                        <p>{video.description}</p>
                        <span className="video-duration">{video.durationMinutes} min</span>
                      </div>
                      {video.videoUrl && (
                        <div className="video-preview">
                          <iframe
                            src={video.videoUrl}
                            title={video.title}
                            allowFullScreen
                          />
                        </div>
                      )}
                      <div className="video-actions">
                        <button className="btn btn-secondary btn-sm" onClick={() => openVideoModal(video)}>
                          Edit
                        </button>
                        <button className="btn btn-danger btn-sm" onClick={() => handleDeleteVideo(video.id)}>
                          Delete
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </>
          ) : (
            <div className="empty-panel">
              <p>Select a course to manage its videos</p>
            </div>
          )}
        </div>
      </div>

      {showCourseModal && (
        <div className="modal-overlay" onClick={() => setShowCourseModal(false)}>
          <div className="modal" onClick={(e) => e.stopPropagation()}>
            <h2>{editingCourse ? 'Edit Course' : 'Add Course'}</h2>
            <form onSubmit={handleCourseSubmit}>
              <div className="form-group">
                <label>Title</label>
                <input value={courseForm.title} onChange={(e) => setCourseForm({ ...courseForm, title: e.target.value })} required />
              </div>
              <div className="form-group">
                <label>Description</label>
                <textarea value={courseForm.description} onChange={(e) => setCourseForm({ ...courseForm, description: e.target.value })} rows={3} required />
              </div>
              <div className="form-group">
                <label>Category</label>
                <input value={courseForm.category} onChange={(e) => setCourseForm({ ...courseForm, category: e.target.value })} required />
              </div>
              <div className="modal-actions">
                <button type="button" className="btn btn-secondary" onClick={() => setShowCourseModal(false)}>Cancel</button>
                <button type="submit" className="btn btn-primary">Save</button>
              </div>
            </form>
          </div>
        </div>
      )}

      {showVideoModal && (
        <div className="modal-overlay" onClick={() => setShowVideoModal(false)}>
          <div className="modal" onClick={(e) => e.stopPropagation()}>
            <h2>{editingVideo ? 'Edit Video' : 'Add Video'}</h2>
            <form onSubmit={handleVideoSubmit}>
              <div className="form-group">
                <label>Title</label>
                <input value={videoForm.title} onChange={(e) => setVideoForm({ ...videoForm, title: e.target.value })} required />
              </div>
              <div className="form-group">
                <label>Video URL (YouTube embed URL)</label>
                <input value={videoForm.videoUrl} onChange={(e) => setVideoForm({ ...videoForm, videoUrl: e.target.value })} placeholder="https://www.youtube.com/embed/..." required />
              </div>
              <div className="form-group">
                <label>Description</label>
                <textarea value={videoForm.description} onChange={(e) => setVideoForm({ ...videoForm, description: e.target.value })} rows={2} />
              </div>
              <div className="form-group">
                <label>Duration (minutes)</label>
                <input type="number" value={videoForm.durationMinutes} onChange={(e) => setVideoForm({ ...videoForm, durationMinutes: parseInt(e.target.value) })} min={1} />
              </div>
              <div className="modal-actions">
                <button type="button" className="btn btn-secondary" onClick={() => setShowVideoModal(false)}>Cancel</button>
                <button type="submit" className="btn btn-primary">Save</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
