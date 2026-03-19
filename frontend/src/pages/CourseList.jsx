import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../api/axios';

export default function CourseList() {
  const navigate = useNavigate();
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [enrollingId, setEnrollingId] = useState(null);
  const [message, setMessage] = useState('');
  const [messageType, setMessageType] = useState('success');

  useEffect(() => {
    fetchCourses();
  }, []);

  const fetchCourses = async () => {
    try {
      const response = await api.get('/courses');
      setCourses(response.data);
    } catch (err) {
      setError('Failed to load courses. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleEnroll = async (courseId) => {
    setEnrollingId(courseId);
    setMessage('');
    try {
      await api.post('/enrollments', { courseId });
      setMessage('Successfully enrolled in the course!');
      setMessageType('success');
    } catch (err) {
      setMessage(err.response?.data || 'Already enrolled or enrollment failed.');
      setMessageType('error');
    } finally {
      setEnrollingId(null);
    }
  };

  if (loading) return <div style={styles.center}><div className="animate-fade-in text-gradient" style={{fontSize: '20px'}}>Loading courses...</div></div>;
  if (error) return <div style={{ ...styles.center, color: '#fb7185' }}>{error}</div>;

  return (
    <div style={styles.container} className="animate-fade-in">
      <div style={styles.header}>
        <h2 style={styles.heading} className="text-gradient">Available Courses</h2>
        <span style={styles.count}>{courses.length} courses</span>
      </div>

      {message && (
        <div className="animate-fade-in" style={{
          ...styles.message,
          background: messageType === 'success' ? 'rgba(52, 211, 153, 0.15)' : 'rgba(244, 63, 94, 0.15)',
          color: messageType === 'success' ? '#34d399' : '#fb7185',
          borderLeft: `4px solid ${messageType === 'success' ? '#10b981' : '#e11d48'}`,
        }}>
          {message}
        </div>
      )}

      {courses.length === 0 ? (
        <div className="glass-panel" style={styles.empty}>
          <p>No courses available at the moment.</p>
        </div>
      ) : (
        <div style={styles.grid}>
          {courses.map((course, i) => (
            <div key={course.id} className={`glass-card stagger-${(i % 5) + 1} animate-fade-in`} style={styles.card}>
              <div style={styles.cardTop}>
                <span style={styles.credits}>{course.credits} Credits</span>
              </div>
              <h3 style={styles.title}>{course.title}</h3>
              <p style={styles.description}>{course.description}</p>
              
              <div style={{marginTop: 'auto'}}>
                <div style={styles.instructorWrapper}>
                  <div>
                    <p style={styles.instructorLabel}>Instructor</p>
                    <p style={styles.instructorName}>{course.instructor}</p>
                  </div>
                </div>
                
                <div style={styles.actions}>
                  <button
                    className="btn btn-primary"
                    style={{flex: 1, padding: '10px'}}
                    onClick={() => handleEnroll(course.id)}
                    disabled={enrollingId === course.id}
                  >
                    {enrollingId === course.id ? 'Enrolling...' : 'Enroll Now'}
                  </button>
                  <button
                    className="btn btn-secondary"
                    style={{padding: '10px', width: 'auto'}}
                    onClick={() => navigate(`/courses/${course.id}/students`)}
                    title="View Students"
                  >
                    <span style={{fontSize: '18px'}}>👥</span>
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

const styles = {
  container: { padding: '32px', maxWidth: '1280px', margin: '0 auto' },
  header: { display: 'flex', alignItems: 'center', gap: '16px', marginBottom: '32px' },
  heading: { fontSize: '32px', fontWeight: '800' },
  count: { background: 'rgba(99, 102, 241, 0.2)', color: '#818cf8', fontSize: '13px', fontWeight: '700', padding: '4px 12px', borderRadius: '20px', border: '1px solid rgba(99, 102, 241, 0.3)' },
  message: { padding: '16px 20px', borderRadius: 'var(--radius-sm)', marginBottom: '24px', fontSize: '15px', fontWeight: '500' },
  grid: { display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))', gap: '24px' },
  card: { padding: '24px', minHeight: '280px' },
  cardTop: { display: 'flex', justifyContent: 'flex-end', marginBottom: '12px' },
  credits: { background: 'rgba(236, 72, 153, 0.15)', color: '#f472b6', fontSize: '12px', fontWeight: '700', padding: '4px 12px', borderRadius: '20px', border: '1px solid rgba(236, 72, 153, 0.3)' },
  title: { fontSize: '20px', fontWeight: '700', color: '#fff', marginBottom: '12px', lineHeight: '1.3' },
  description: { fontSize: '14px', color: 'var(--text-secondary)', lineHeight: '1.6', marginBottom: '24px' },
  instructorWrapper: { display: 'flex', alignItems: 'center', gap: '12px', padding: '12px 0', borderTop: '1px solid var(--border)', marginBottom: '16px' },
  instructorLabel: { fontSize: '12px', color: 'var(--text-secondary)', textTransform: 'uppercase', letterSpacing: '0.5px', marginBottom: '2px' },
  instructorName: { fontSize: '14px', fontWeight: '600', color: '#fff' },
  actions: { display: 'flex', gap: '12px' },
  center: { textAlign: 'center', marginTop: '100px', padding: '40px' },
  empty: { textAlign: 'center', padding: '60px 20px', fontSize: '16px', color: 'var(--text-secondary)' },
};
