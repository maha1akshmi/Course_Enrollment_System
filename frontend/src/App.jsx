import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import Login from './pages/Login';
import Register from './pages/Register';
import CourseList from './pages/CourseList';
import MyCourses from './pages/MyCourses';
import CourseStudents from './pages/CourseStudents';
import Navbar from './components/Navbar';

function PrivateRoute({ children }) {
  const token = sessionStorage.getItem('token');
  return token ? children : <Navigate to="/login" />;
}

export default function App() {
  return (
    <BrowserRouter>
      <Navbar />
      <Routes>
        <Route path="/" element={<Navigate to="/login" />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/courses" element={<PrivateRoute><CourseList /></PrivateRoute>} />
        <Route path="/my-courses" element={<PrivateRoute><MyCourses /></PrivateRoute>} />
        <Route path="/courses/:id/students" element={<PrivateRoute><CourseStudents /></PrivateRoute>} />
      </Routes>
    </BrowserRouter>
  );
}
