import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';
import Layout from './components/Layout';
import ProtectedRoute from './components/ProtectedRoute';
import Login from './pages/Login';
import Register from './pages/Register';
import StudentHome from './pages/student/StudentHome';
import StudentCourses from './pages/student/StudentCourses';
import StudentMockTests from './pages/student/StudentMockTests';
import StudentMockInterviews from './pages/student/StudentMockInterviews';
import StudentDashboard from './pages/student/StudentDashboard';
import TutorDashboard from './pages/tutor/TutorDashboard';
import TutorCourses from './pages/tutor/TutorCourses';
import AdminDashboard from './pages/admin/AdminDashboard';

function RootRedirect() {
  const { user, loading } = useAuth();

  if (loading) return <div className="loading">Loading...</div>;

  if (!user) return <Navigate to="/login" replace />;

  if (user.role === 'STUDENT') return <Navigate to="/student/home" replace />;
  if (user.role === 'TUTOR') return <Navigate to="/tutor/dashboard" replace />;
  return <Navigate to="/admin/dashboard" replace />;
}

function AppRoutes() {
  return (
    <Routes>
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />
      <Route path="/" element={<RootRedirect />} />

      <Route
        path="/student/home"
        element={
          <ProtectedRoute allowedRoles={['STUDENT']}>
            <Layout><StudentHome /></Layout>
          </ProtectedRoute>
        }
      />
      <Route
        path="/student/courses"
        element={
          <ProtectedRoute allowedRoles={['STUDENT']}>
            <Layout><StudentCourses /></Layout>
          </ProtectedRoute>
        }
      />
      <Route
        path="/student/mock-tests"
        element={
          <ProtectedRoute allowedRoles={['STUDENT']}>
            <Layout><StudentMockTests /></Layout>
          </ProtectedRoute>
        }
      />
      <Route
        path="/student/mock-interviews"
        element={
          <ProtectedRoute allowedRoles={['STUDENT']}>
            <Layout><StudentMockInterviews /></Layout>
          </ProtectedRoute>
        }
      />
      <Route
        path="/student/dashboard"
        element={
          <ProtectedRoute allowedRoles={['STUDENT']}>
            <Layout><StudentDashboard /></Layout>
          </ProtectedRoute>
        }
      />

      <Route
        path="/tutor/dashboard"
        element={
          <ProtectedRoute allowedRoles={['TUTOR']}>
            <Layout><TutorDashboard /></Layout>
          </ProtectedRoute>
        }
      />
      <Route
        path="/tutor/courses"
        element={
          <ProtectedRoute allowedRoles={['TUTOR']}>
            <Layout><TutorCourses /></Layout>
          </ProtectedRoute>
        }
      />

      <Route
        path="/admin/dashboard"
        element={
          <ProtectedRoute allowedRoles={['ADMIN']}>
            <Layout><AdminDashboard /></Layout>
          </ProtectedRoute>
        }
      />

      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <AppRoutes />
      </AuthProvider>
    </BrowserRouter>
  );
}
